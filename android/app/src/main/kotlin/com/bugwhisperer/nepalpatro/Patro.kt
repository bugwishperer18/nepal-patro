package com.bugwhisperer.nepalpatro

import android.content.res.AssetManager
import org.json.JSONObject
import java.time.LocalDate
import java.time.ZoneId
import java.time.ZonedDateTime
import java.time.temporal.ChronoUnit
import java.util.Locale

val NEPAL: ZoneId = ZoneId.of("Asia/Kathmandu")

/** Text in both of the website's languages. */
data class Words(val en: String, val ne: String) {
    fun of(nepali: Boolean) = if (nepali) ne else en
}

class Festival(val day: Int, val name: Words, val art: String, val holiday: Boolean)

class PatroMonth(
    val year: Int,
    val number: Int,
    val start: LocalDate,
    val days: Int,
    /** True while the government's holiday list for the year is not out. */
    val expected: Boolean,
    val festivals: List<Festival>
) {
    val end: LocalDate = start.plusDays(days - 1L)
    /** Blank cells before day 1 in a week that starts on Sunday. */
    val offset = start.dayOfWeek.value % 7
    fun date(day: Int): LocalDate = start.plusDays(day - 1L)
    fun festival(day: Int) = festivals.firstOrNull { it.day == day }
}

class MonthName(val name: Words, val art: String, val scene: Words)

class PatroDay(val month: PatroMonth, val day: Int) {
    val date: LocalDate = month.date(day)
    val festival get() = month.festival(day)
}

class Upcoming(val day: PatroDay, val festival: Festival, val daysAway: Int)

/** Tithi at sunrise, with sunrise and sunset as minutes after midnight in Nepal. */
class Sky(val tithiIndex: Int, val tithi: Words, val sunrise: Int, val sunset: Int)

/** The calendar, read from the file that scripts/generate-android-data.mjs builds from the website. */
class Patro(json: String) {
    val months: List<PatroMonth>
    val monthNames: List<MonthName>
    private val tithis: List<Words>
    private val skyStart: LocalDate
    private val skyTithi: String
    private val sunrise: IntArray
    private val sunset: IntArray

    init {
        val data = JSONObject(json)
        monthNames = data.getJSONArray("monthNames").run {
            List(length()) { i ->
                getJSONObject(i).let { MonthName(Words(it.getString("en"), it.getString("ne")), it.getString("art"), Words(it.getString("altEn"), it.getString("altNe"))) }
            }
        }
        tithis = data.getJSONArray("tithis").run { List(length()) { i -> getJSONObject(i).let { Words(it.getString("en"), it.getString("ne")) } } }
        months = data.getJSONArray("months").run {
            List(length()) { i ->
                val month = getJSONObject(i)
                val events = month.getJSONArray("events")
                PatroMonth(
                    month.getInt("y"), month.getInt("m"), LocalDate.parse(month.getString("start")), month.getInt("days"), month.optBoolean("expected"),
                    List(events.length()) { e ->
                        events.getJSONObject(e).let { Festival(it.getInt("d"), Words(it.getString("en"), it.getString("ne")), it.getString("art"), it.optBoolean("holiday")) }
                    }
                )
            }
        }
        val panchang = data.getJSONObject("panchang")
        skyStart = LocalDate.parse(panchang.getString("start"))
        skyTithi = panchang.getString("tithi")
        fun minutes(name: String) = panchang.getJSONArray(name).let { list -> IntArray(list.length()) { list.getInt(it) } }
        sunrise = minutes("sunrise")
        sunset = minutes("sunset")
    }

    fun name(month: PatroMonth) = monthNames[month.number - 1]

    fun day(date: LocalDate): PatroDay? {
        val month = months.firstOrNull { date >= it.start && date <= it.end } ?: return null
        return PatroDay(month, ChronoUnit.DAYS.between(month.start, date).toInt() + 1)
    }

    /** How far the Month widget can turn from this month: only to months whose festivals are listed. */
    fun turns(from: PatroMonth): IntRange {
        val here = months.indexOf(from)
        val first = months.indexOfFirst { it.festivals.isNotEmpty() }
        val last = months.indexOfLast { it.festivals.isNotEmpty() }
        return minOf(0, first - here)..maxOf(0, last - here)
    }

    /** Null outside the calculated range, as on the website. */
    fun sky(date: LocalDate): Sky? {
        val index = ChronoUnit.DAYS.between(skyStart, date).toInt()
        if (index < 1 || index >= skyTithi.length) return null
        val tithi = Character.digit(skyTithi[index], 36)
        return Sky(tithi, tithis[tithi], sunrise[index], sunset[index])
    }

    fun upcoming(from: LocalDate, limit: Int): List<Upcoming> = months.asSequence()
        .filter { it.end >= from }
        .flatMap { month -> month.festivals.asSequence().map { month to it } }
        .filter { (month, festival) -> month.date(festival.day) >= from }
        .take(limit)
        .map { (month, festival) -> Upcoming(PatroDay(month, festival.day), festival, ChronoUnit.DAYS.between(from, month.date(festival.day)).toInt()) }
        .toList()

    companion object {
        @Volatile private var loaded: Patro? = null
        fun load(assets: AssetManager): Patro = loaded ?: synchronized(this) {
            loaded ?: Patro(assets.open("widget-data.json").bufferedReader().use { it.readText() }).also { loaded = it }
        }
        fun now(): ZonedDateTime = ZonedDateTime.now(NEPAL)
    }
}

/** Words, numbers and dates written the way the website writes them. */
class Speech(val nepali: Boolean) {
    operator fun invoke(en: String, ne: String) = if (nepali) ne else en
    operator fun invoke(words: Words) = words.of(nepali)

    fun digits(value: Any): String = value.toString().let { text ->
        if (nepali) text.map { if (it in '0'..'9') '०' + (it - '0') else it }.joinToString("") else text
    }

    fun weekday(date: LocalDate) = (if (nepali) WEEKDAYS_NE else WEEKDAYS_EN)[date.dayOfWeek.value % 7]
    fun shortWeekday(index: Int) = if (nepali) SHORT_NE[index] else WEEKDAYS_EN[index].take(3)
    fun month(date: LocalDate) = (if (nepali) MONTHS_NE else MONTHS_EN)[date.monthValue - 1]
    fun fullDate(date: LocalDate) = if (nepali) digits("${date.dayOfMonth} ${month(date)} ${date.year}") else "${month(date)} ${date.dayOfMonth}, ${date.year}"
    fun shortDate(date: LocalDate) = if (nepali) digits("${date.dayOfMonth} ${month(date)}") else "${date.dayOfMonth} ${month(date).take(3)}"
    fun clock(minutes: Int): String = digits("%02d:%02d".format(Locale.US, minutes / 60, minutes % 60))
    fun countdown(days: Int) = when (days) {
        0 -> this("Today", "आज")
        1 -> this("Tomorrow", "भोलि")
        else -> this("In $days days", "${digits(days)} दिन बाँकी")
    }

    companion object {
        private val WEEKDAYS_EN = listOf("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")
        private val WEEKDAYS_NE = listOf("आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहीबार", "शुक्रबार", "शनिबार")
        private val SHORT_NE = listOf("आइत", "सोम", "मंगल", "बुध", "बिही", "शुक्र", "शनि")
        val MONTHS_EN = listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
        private val MONTHS_NE = listOf("जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर")
    }
}
