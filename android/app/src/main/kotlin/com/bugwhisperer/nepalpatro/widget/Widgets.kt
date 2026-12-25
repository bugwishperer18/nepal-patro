package com.bugwhisperer.nepalpatro.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.net.Uri
import android.os.Bundle
import android.util.Log
import android.view.View
import android.widget.RemoteViews
import com.bugwhisperer.nepalpatro.MainActivity
import com.bugwhisperer.nepalpatro.Patro
import com.bugwhisperer.nepalpatro.Prices
import com.bugwhisperer.nepalpatro.R
import com.bugwhisperer.nepalpatro.Settings
import java.util.concurrent.Executors
import java.util.concurrent.ScheduledExecutorService
import java.util.concurrent.TimeUnit
import kotlin.math.min
import kotlin.math.sqrt

class DateWidget : PatroWidget()
class TodayWidget : PatroWidget()
class MonthWidget : PatroWidget()
class FestivalWidget : PatroWidget()
class PricesWidget : PatroWidget()
class SkyWidget : PatroWidget()

/** Runs work off the main thread, and keeps the receiver alive until it is done. */
fun BroadcastReceiver.work(task: () -> Unit) {
    val pending = goAsync()
    Widgets.worker.execute {
        try {
            task()
        } catch (error: Exception) {
            Log.w("NepalPatro", "Widget update failed", error)
        } finally {
            pending.finish()
        }
    }
}

abstract class PatroWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        val app = context.applicationContext
        work {
            Settings(app).forgetMonths(ids)
            Widgets.redraw(app, ids)
            Updates.start(app)
        }
    }

    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, options: Bundle) {
        val app = context.applicationContext
        work { Widgets.redraw(app, intArrayOf(id)) }
    }

    override fun onDeleted(context: Context, ids: IntArray) = Settings(context).run {
        forgetMonths(ids)
        forgetLooks(ids)
    }

    override fun onDisabled(context: Context) {
        if (!Widgets.any(context)) Updates.stop(context)
    }
}

/** Buttons on the widgets, the hourly alarm, and the moments when the phone's clock changes. */
class WidgetEvents : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val app = context.applicationContext
        val id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID)
        when (intent.action) {
            TURN -> work {
                val settings = Settings(app)
                val step = intent.getIntExtra("step", 0)
                val turns = Widgets.scene(app).turns
                settings.setMonthsAhead(id, if (step == 0) 0 else (settings.monthsAhead(id) + step).coerceIn(turns))
                Widgets.redraw(app, intArrayOf(id))
            }
            REFRESH -> work {
                Widgets.redraw(app, Widgets.ids(app, Face.PRICES), checking = true)
                Updates.fetchNow(app, force = true)
            }
            HOUR, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED, Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED -> work {
                if (Widgets.any(app)) {
                    if (intent.action == HOUR) Settings(app).forgetMonths()
                    Widgets.redraw(app)
                    Updates.start(app)
                }
            }
        }
    }

    companion object {
        const val TURN = "com.bugwhisperer.nepalpatro.TURN"
        const val REFRESH = "com.bugwhisperer.nepalpatro.REFRESH"
        const val HOUR = "com.bugwhisperer.nepalpatro.HOUR"
    }
}

object Widgets {
    /** One thread, so that two updates never draw over each other. */
    val worker: ScheduledExecutorService = Executors.newSingleThreadScheduledExecutor { Thread(it, "widgets") }

    fun later(seconds: Long, task: () -> Unit) {
        worker.schedule({ runCatching(task) }, seconds, TimeUnit.SECONDS)
    }

    val classes = mapOf(
        Face.DATE to DateWidget::class.java, Face.TODAY to TodayWidget::class.java, Face.MONTH to MonthWidget::class.java,
        Face.FESTIVAL to FestivalWidget::class.java, Face.PRICES to PricesWidget::class.java, Face.SKY to SkyWidget::class.java
    )

    fun ids(context: Context, face: Face): IntArray =
        AppWidgetManager.getInstance(context)?.getAppWidgetIds(ComponentName(context, classes.getValue(face))) ?: IntArray(0)

    fun all(context: Context): IntArray = Face.entries.flatMap { ids(context, it).asList() }.toIntArray()

    fun any(context: Context) = Face.entries.any { ids(context, it).isNotEmpty() }

    fun scene(context: Context, monthsAhead: Int = 0, checking: Boolean = false) =
        Scene(Patro.load(context.assets), Prices.load(context), Patro.now(), Settings(context).nepali, monthsAhead, checking)

    fun redraw(context: Context, only: IntArray? = null, checking: Boolean = false) {
        val manager = AppWidgetManager.getInstance(context) ?: return
        Settings(context).keepLooks(all(context))
        for (face in Face.entries) {
            for (id in ids(context, face)) {
                if (only != null && id !in only) continue
                // One widget that fails must not stop the others.
                runCatching { manager.updateAppWidget(id, views(context, manager, id, face, checking)) }
                    .onFailure { Log.w("NepalPatro", "Could not draw $face", it) }
            }
        }
        Art.release()
    }

    /** A widget for the system's "Add to Home screen" window, in the look that it will have. */
    fun preview(context: Context, face: Face, w: Int, h: Int): RemoteViews =
        view(context, AppWidgetManager.INVALID_APPWIDGET_ID, face, scene(context), w, h, 1, Settings(context).nextLook).also { Art.release() }

    private fun views(context: Context, manager: AppWidgetManager, id: Int, face: Face, checking: Boolean): RemoteViews {
        val options = manager.getAppWidgetOptions(id)
        val info = manager.getAppWidgetInfo(id)
        val density = context.resources.displayMetrics.density
        fun size(key: String, fallback: Int?) = options.getInt(key).takeIf { it > 0 } ?: ((fallback ?: 0) / density).toInt().coerceAtLeast(60)
        val narrow = size(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, info?.minWidth)
        val wide = size(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, info?.minWidth)
        val short = size(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, info?.minHeight)
        val tall = size(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, info?.minHeight)
        val scene = scene(context, if (face == Face.MONTH) Settings(context).monthsAhead(id) else 0, checking)

        // Upright, a widget is as narrow and as tall as it gets. Phones keep their home screen upright; tablets turn it.
        val turns = context.resources.configuration.smallestScreenWidthDp >= 600 ||
            context.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
        val upright = Pair(narrow, tall)
        val sideways = Pair(wide, short)
        val share = if (turns && upright != sideways) 2 else 1
        val look = Settings(context).look(id)
        val first = view(context, id, face, scene, upright.first, upright.second, share, look)
        return if (share == 2) RemoteViews(view(context, id, face, scene, sideways.first, sideways.second, share, look), first) else first
    }

    private fun view(context: Context, id: Int, face: Face, scene: Scene, w: Int, h: Int, share: Int, theme: String?): RemoteViews {
        val metrics = context.resources.displayMetrics
        val looks = if (theme == null) 2 else 1
        // Android refuses a widget whose pictures take more than one and a half screens of memory.
        val room = metrics.widthPixels.toFloat() * metrics.heightPixels * 1.1f / (looks * share)
        val scale = min(metrics.density, sqrt(room / (w * h)))
        val art = Art.load(context.assets)
        val views = RemoteViews(context.packageName, R.layout.widget)
        // The layout shows one picture by day and the other in dark mode, so the look changes at once with the phone.
        val light = if (theme != "dark") render(face, scene, art, false, w.toFloat(), h.toFloat(), scale) else null
        val dark = if (theme != "light") render(face, scene, art, true, w.toFloat(), h.toFloat(), scale) else null
        views.setImageViewBitmap(R.id.light, light ?: dark)
        views.setImageViewBitmap(R.id.dark, dark ?: light)
        views.setContentDescription(android.R.id.background, scene.describe(face))
        views.setOnClickPendingIntent(android.R.id.background, open(context, face.section))

        val say = scene.say
        val monthBar = face == Face.MONTH && monthHasBar(h.toFloat())
        // Home screens reuse the old view, so a bar that is no longer drawn has to be hidden again.
        views.setViewVisibility(R.id.month_bar, if (monthBar) View.VISIBLE else View.GONE)
        if (monthBar) {
            views.setOnClickPendingIntent(R.id.previous, send(context, id, WidgetEvents.TURN, -1))
            views.setOnClickPendingIntent(R.id.next, send(context, id, WidgetEvents.TURN, 1))
            views.setContentDescription(R.id.previous, say("Previous month", "अघिल्लो महिना"))
            views.setContentDescription(R.id.next, say("Next month", "अर्को महिना"))
            if (scene.shownMonth !== scene.today.month) {
                views.setOnClickPendingIntent(R.id.middle, send(context, id, WidgetEvents.TURN, 0))
                views.setContentDescription(R.id.middle, say("Back to today", "आजमा फर्कनुहोस्"))
            } else {
                views.setOnClickPendingIntent(R.id.middle, open(context, "events"))
                views.setContentDescription(R.id.middle, say("Festivals", "चाडपर्व"))
            }
        }
        if (face == Face.PRICES) {
            views.setViewVisibility(R.id.refresh, View.VISIBLE)
            views.setOnClickPendingIntent(R.id.refresh, send(context, id, WidgetEvents.REFRESH, 0))
            views.setContentDescription(R.id.refresh, say("Check prices now", "अहिले मूल्य हेर्नुहोस्"))
        }
        return views
    }

    private const val FLAGS = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE

    private fun open(context: Context, section: String): PendingIntent = PendingIntent.getActivity(
        context, 0,
        Intent(context, MainActivity::class.java).setData(Uri.parse("nepalpatro://open/$section")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP),
        FLAGS
    )

    private fun send(context: Context, id: Int, action: String, step: Int): PendingIntent = PendingIntent.getBroadcast(
        context, 0,
        // The address keeps each widget's buttons apart.
        Intent(context, WidgetEvents::class.java).setAction(action).setData(Uri.parse("nepalpatro://widget/$id/$step"))
            .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id).putExtra("step", step),
        FLAGS
    )
}
