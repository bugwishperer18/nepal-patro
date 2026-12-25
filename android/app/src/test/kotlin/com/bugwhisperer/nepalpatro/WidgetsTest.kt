package com.bugwhisperer.nepalpatro

import android.app.AlarmManager
import android.app.Application
import android.app.job.JobScheduler
import android.appwidget.AppWidgetManager
import android.content.Intent
import android.content.res.Configuration
import android.graphics.drawable.BitmapDrawable
import android.os.Bundle
import android.view.View
import android.widget.ImageView
import com.bugwhisperer.nepalpatro.widget.Face
import com.bugwhisperer.nepalpatro.widget.MonthWidget
import com.bugwhisperer.nepalpatro.widget.TodayWidget
import com.bugwhisperer.nepalpatro.widget.Updates
import com.bugwhisperer.nepalpatro.widget.WidgetEvents
import com.bugwhisperer.nepalpatro.widget.Widgets
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.util.concurrent.TimeUnit

/** Puts widgets on a pretend home screen and checks what it receives. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [26, 30, 34], qualifiers = "w411dp-h891dp-xxhdpi")
class WidgetsTest {
    private val app: Application = RuntimeEnvironment.getApplication()
    private val manager = AppWidgetManager.getInstance(app)

    private fun place(type: Class<out android.appwidget.AppWidgetProvider>, w: Int, h: Int): Int {
        val id = shadowOf(manager).createWidget(type, R.layout.widget)
        manager.updateAppWidgetOptions(id, Bundle().apply {
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, w)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, h)
        })
        settle()
        Widgets.redraw(app)
        return id
    }

    private fun settle() {
        Widgets.worker.submit {}.get(30, TimeUnit.SECONDS)
        shadowOf(android.os.Looper.getMainLooper()).idle()
    }

    private fun press(id: Int, button: Int) {
        shadowOf(manager).getViewFor(id).findViewById<View>(button).performClick()
        settle()
        settle()
    }

    private fun words(id: Int) = shadowOf(manager).getViewFor(id).let { (it.findViewById<View>(android.R.id.background) ?: it).contentDescription.toString() }

    @Test
    fun monthButtonsTurnThePagesAndComeBack() {
        val id = place(MonthWidget::class.java, 340, 380)
        val now = words(id)
        val scene = Widgets.scene(app)
        assertTrue(now, now.startsWith(scene.monthYear(scene.today.month)))
        press(id, R.id.next)
        assertTrue(words(id), words(id).startsWith(scene.monthYear(Widgets.scene(app, 1).shownMonth)))
        press(id, R.id.previous)
        press(id, R.id.previous)
        assertTrue(words(id), words(id).startsWith(scene.monthYear(Widgets.scene(app, -1).shownMonth)))
        press(id, R.id.middle)
        assertEquals(now, words(id))
    }

    @Test
    fun monthButtonsStopAtTheEndsAndTurnBackAtOnce() {
        val id = place(MonthWidget::class.java, 340, 380)
        val turns = Widgets.scene(app).turns
        repeat(3 - turns.first) { press(id, R.id.previous) }
        assertEquals(turns.first, Settings(app).monthsAhead(id))
        val first = words(id)
        press(id, R.id.next)
        assertFalse(first == words(id))
    }

    @Test
    fun aShorterMonthLosesItsButtons() {
        val id = place(MonthWidget::class.java, 340, 380)
        fun bar() = shadowOf(manager).getViewFor(id).findViewById<View>(R.id.month_bar).visibility
        assertEquals(View.VISIBLE, bar())
        manager.updateAppWidgetOptions(id, Bundle().apply {
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 340)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 200)
        })
        settle()
        Widgets.redraw(app)
        assertEquals(View.GONE, bar())
    }

    @Test
    fun picturesFitTheMemoryLimitAndFollowDarkMode() {
        val id = place(MonthWidget::class.java, 400, 800)
        val view = shadowOf(manager).getViewFor(id)
        val pictures = listOf(R.id.light, R.id.dark).map { (view.findViewById<ImageView>(it).drawable as BitmapDrawable).bitmap }
        val metrics = app.resources.displayMetrics
        assertTrue(pictures.sumOf { it.width.toLong() * it.height * 4 } < metrics.widthPixels.toLong() * metrics.heightPixels * 6)
        fun shown(night: Int): Pair<Int, Int> {
            val context = app.createConfigurationContext(Configuration(app.resources.configuration).apply { uiMode = night or Configuration.UI_MODE_TYPE_NORMAL })
            val layout = View.inflate(context, R.layout.widget, null)
            return layout.findViewById<View>(R.id.light).visibility to layout.findViewById<View>(R.id.dark).visibility
        }
        assertEquals(View.VISIBLE to View.GONE, shown(Configuration.UI_MODE_NIGHT_NO))
        assertEquals(View.GONE to View.VISIBLE, shown(Configuration.UI_MODE_NIGHT_YES))
    }

    private fun shades(id: Int) = listOf(R.id.light, R.id.dark).map {
        val picture = (shadowOf(manager).getViewFor(id).findViewById<ImageView>(it).drawable as BitmapDrawable).bitmap
        android.graphics.Color.luminance(picture.getPixel(picture.width / 2, picture.height / 40)) < 0.2f
    }

    @Test
    fun widgetsMatchThePagesUntilTheyGetTheirOwnLook() {
        val id = place(MonthWidget::class.java, 340, 380)
        fun darkAfter(change: Settings.() -> Unit): List<Boolean> {
            Settings(app).change()
            Widgets.redraw(app)
            return shades(id)
        }
        assertEquals(listOf(false, true), shades(id))
        assertEquals(listOf(true, true), darkAfter { save("en", "dark") })
        assertEquals(listOf(false, false), darkAfter { save("en", "light") })
        assertEquals(listOf(true, true), darkAfter { saveLook(id, "dark") })
        assertEquals(listOf(false, true), darkAfter { saveLook(id, null) })
        assertEquals(listOf(false, true), darkAfter { save("en", "dark") })
    }

    @Test
    fun lightAndDarkWidgetsStandSideBySide() {
        val settings = Settings(app)
        settings.saveNextLook("light", Widgets.all(app))
        val light = place(MonthWidget::class.java, 340, 380)
        settings.saveNextLook("dark", Widgets.all(app))
        val dark = place(MonthWidget::class.java, 340, 380)
        Widgets.redraw(app)
        assertEquals(listOf(false, false), shades(light))
        assertEquals(listOf(true, true), shades(dark))
        // The pages' theme changes neither.
        settings.save("en", "dark")
        Widgets.redraw(app)
        assertEquals(listOf(false, false), shades(light))
        settings.forgetLooks(intArrayOf(light))
        assertEquals("dark", settings.look(light))
    }

    @Test
    fun aWidgetAddedBeforeAnyPickStaysAsItWas() {
        val settings = Settings(app)
        settings.save("en", "light")
        val light = place(MonthWidget::class.java, 340, 380)
        settings.saveNextLook("dark", Widgets.all(app))
        settings.save("en", "dark")
        Widgets.redraw(app)
        assertEquals(listOf(false, false), shades(light))
    }

    @Test
    fun widgetsFromTheVersionWithOneLookKeepIt() {
        val id = place(MonthWidget::class.java, 340, 380)
        Settings(app).forgetLooks(intArrayOf(id))
        app.getSharedPreferences("settings", android.content.Context.MODE_PRIVATE).edit().putString("widgets", "dark").commit()
        Settings(app).saveNextLook("light", Widgets.all(app))
        Widgets.redraw(app)
        assertEquals(listOf(true, true), shades(id))
    }

    private fun choices(view: View): List<android.widget.RadioGroup> = when (view) {
        is android.widget.RadioGroup -> listOf(view)
        is android.view.ViewGroup -> (0 until view.childCount).flatMap { choices(view.getChildAt(it)) }
        else -> emptyList()
    }

    @Test
    fun theWidgetsScreenChangesOneWidgetAtATime() {
        val first = place(MonthWidget::class.java, 340, 380)
        val second = place(MonthWidget::class.java, 340, 380)
        for (language in listOf("en", "ne")) {
            Settings(app).save(language, "light")
            listOf(first, second).forEach { Settings(app).saveLook(it, "light") }
            Settings(app).saveNextLook("light", Widgets.all(app))
            Widgets.redraw(app)
            val screen = org.robolectric.Robolectric.buildActivity(WidgetsActivity::class.java).setup()
            settle()
            val (next, one, two) = choices(screen.get().window.decorView)
            fun picked(group: android.widget.RadioGroup) = (0 until group.childCount).single { (group.getChildAt(it) as android.widget.RadioButton).isChecked }
            assertEquals(listOf(1, 1, 1), listOf(next, one, two).map(::picked))
            // New widgets only.
            next.getChildAt(2).performClick()
            settle()
            Widgets.redraw(app)
            assertEquals("dark", Settings(app).nextLook)
            assertEquals(listOf(false, false), shades(first))
            assertEquals(listOf(false, false), shades(second))
            // One of the placed ones only.
            two.getChildAt(2).performClick()
            settle()
            assertEquals(listOf(1, 2), listOf(one, two).map(::picked))
            assertEquals(listOf(false, false), shades(first))
            assertEquals(listOf(true, true), shades(second))
            listOf(next, one, two).forEach { it.jumpDrawablesToCurrentState() }
            val page = (screen.get().findViewById<android.view.ViewGroup>(android.R.id.content).getChildAt(0) as android.view.ViewGroup)
            save(page, "widgets-screen-$language")
            save(page.getChildAt(0), "widgets-screen-all-$language")
            screen.pause().stop().destroy()
        }
    }

    @Test
    fun tappingTheLookAlreadyShownKeepsIt() {
        Settings(app).save("en", "dark")
        val screen = org.robolectric.Robolectric.buildActivity(WidgetsActivity::class.java).setup()
        settle()
        val shown = arrayListOf<View>()
        screen.get().window.decorView.findViewsWithText(shown, "Dark", View.FIND_VIEWS_WITH_TEXT)
        val dark = shown.single() as android.widget.RadioButton
        assertTrue(dark.isChecked)
        dark.performClick()
        settle()
        Settings(app).save("en", "light")
        assertEquals("dark", Settings(app).nextLook)
        screen.pause().stop().destroy()
    }

    private fun save(view: View, name: String) {
        val picture = android.graphics.Bitmap.createBitmap(view.width, view.height, android.graphics.Bitmap.Config.ARGB_8888)
        view.draw(android.graphics.Canvas(picture))
        java.io.File("build/faces").apply { mkdirs() }.resolve("$name.png").outputStream().use { picture.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
    }

    @Test
    fun hourlyAlarmAndPriceJobRunWhileAWidgetIsPlaced() {
        assertFalse(Widgets.any(app))
        place(TodayWidget::class.java, 340, 160)
        assertTrue(Widgets.any(app))
        Updates.start(app)
        val alarms = shadowOf(app.getSystemService(AlarmManager::class.java)).scheduledAlarms.sortedBy { it.type }
        assertEquals(listOf(AlarmManager.RTC_WAKEUP, AlarmManager.RTC), alarms.map { it.type })
        val midnight = java.time.Instant.ofEpochMilli(alarms[0].triggerAtTime).atZone(java.time.ZoneId.of("Asia/Kathmandu"))
        assertEquals("00:00:01", midnight.toLocalTime().toString())
        val wait = alarms[1].triggerAtTime - System.currentTimeMillis()
        assertTrue("$wait", wait in 0..3_602_000)
        val hourly = app.getSystemService(JobScheduler::class.java).allPendingJobs.single { it.isPeriodic }
        assertEquals(3_600_000L, hourly.intervalMillis)

        // Each alarm sets the next ones.
        shadowOf(app.getSystemService(AlarmManager::class.java)).scheduledAlarms.clear()
        app.sendBroadcast(Intent(app, WidgetEvents::class.java).setAction(WidgetEvents.HOUR))
        shadowOf(android.os.Looper.getMainLooper()).idle()
        settle()
        assertEquals(2, shadowOf(app.getSystemService(AlarmManager::class.java)).scheduledAlarms.size)

        Updates.stop(app)
        assertTrue(shadowOf(app.getSystemService(AlarmManager::class.java)).scheduledAlarms.isEmpty())
        assertTrue(app.getSystemService(JobScheduler::class.java).allPendingJobs.isEmpty())
    }

    @Test
    fun widgetsFollowTheLanguageOfThePages() {
        val id = place(TodayWidget::class.java, 340, 160)
        assertTrue(Settings(app).save("ne", "dark"))
        assertFalse(Settings(app).save("ne", "dark"))
        Widgets.redraw(app)
        assertTrue(words(id), words(id).any { it in 'अ'..'ह' })
    }

    @Test
    fun everyFaceOpensAPageThatTheWebsiteHas() {
        val sections = Regex("const validSections = \\[(.*?)]", RegexOption.DOT_MATCHES_ALL).find(java.io.File("../../app.js").readText())!!.groupValues[1]
        Face.entries.forEach { assertTrue(it.section, "\"${it.section}\"" in sections) }
        assertNotNull(sections)
    }
}
