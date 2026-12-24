package com.bugwhisperer.nepalpatro.widget

import android.app.AlarmManager
import android.app.PendingIntent
import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.PersistableBundle
import com.bugwhisperer.nepalpatro.Patro
import com.bugwhisperer.nepalpatro.Prices
import java.time.ZonedDateTime
import java.time.temporal.ChronoUnit
import java.util.concurrent.Executors

/**
 * Hourly updates come three ways, because Android may hold any one of them back to save battery:
 * an alarm at each full hour in Nepal, which also covers midnight; Android's own widget timer (updatePeriodMillis); and an hourly job
 * that waits for a connection and reads the prices.
 */
object Updates {
    private const val HOURLY = 1
    private const val ONCE = 2
    private const val HOUR_MS = 60 * 60 * 1000L

    fun nextHour(now: ZonedDateTime): ZonedDateTime = now.truncatedTo(ChronoUnit.HOURS).plusHours(1)

    fun start(context: Context) {
        val alarms = context.getSystemService(AlarmManager::class.java)
        val now = Patro.now()
        // Midnight wakes the phone so that the date is right by morning. The other hours wait until the phone is next awake.
        val next = nextHour(now)
        val kind = if (next.hour == 0) AlarmManager.RTC_WAKEUP else AlarmManager.RTC
        alarms.setAndAllowWhileIdle(kind, next.toInstant().toEpochMilli() + 1000, tick(context))

        val jobs = context.getSystemService(JobScheduler::class.java)
        if (jobs.getPendingJob(HOURLY) == null) {
            jobs.schedule(
                JobInfo.Builder(HOURLY, ComponentName(context, PriceJob::class.java))
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(HOUR_MS).setPersisted(true).build()
            )
        }
        if (!Prices.isFresh(context)) fetchNow(context, force = false)
    }

    fun stop(context: Context) {
        context.getSystemService(AlarmManager::class.java).cancel(tick(context))
        context.getSystemService(JobScheduler::class.java).run { cancel(HOURLY); cancel(ONCE) }
    }

    fun fetchNow(context: Context, force: Boolean) {
        val jobs = context.getSystemService(JobScheduler::class.java)
        if (!force && jobs.getPendingJob(ONCE) != null) return
        jobs.schedule(
            JobInfo.Builder(ONCE, ComponentName(context, PriceJob::class.java))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setExtras(PersistableBundle().apply { putInt("force", if (force) 1 else 0) }).build()
        )
        // Without a connection the job waits, so put the last prices back instead of "Checking".
        if (force) Widgets.later(4) { if (!PriceJob.running) Widgets.redraw(context, Widgets.ids(context, Face.PRICES)) }
    }

    private fun tick(context: Context) = PendingIntent.getBroadcast(
        context, 1, Intent(context, WidgetEvents::class.java).setAction(WidgetEvents.HOUR), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
}

class PriceJob : JobService() {
    override fun onStartJob(params: JobParameters): Boolean {
        val app = applicationContext
        val force = params.extras.getInt("force") == 1
        running = true
        network.execute {
            var retry = false
            try {
                if (force || !Prices.isFresh(app)) retry = !Prices.fetch(app, force)
            } finally {
                running = false
            }
            Widgets.worker.execute {
                runCatching { Widgets.redraw(app) }
                jobFinished(params, retry && !force)
            }
        }
        return true
    }

    override fun onStopJob(params: JobParameters) = true

    companion object {
        @Volatile var running = false
        private val network = Executors.newSingleThreadExecutor { Thread(it, "prices") }
    }
}
