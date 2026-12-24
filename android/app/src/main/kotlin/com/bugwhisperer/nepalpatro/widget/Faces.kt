package com.bugwhisperer.nepalpatro.widget

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Path
import android.graphics.RectF
import com.bugwhisperer.nepalpatro.Health
import com.bugwhisperer.nepalpatro.NEPAL
import com.bugwhisperer.nepalpatro.Patro
import com.bugwhisperer.nepalpatro.PatroDay
import com.bugwhisperer.nepalpatro.PatroMonth
import com.bugwhisperer.nepalpatro.Price
import com.bugwhisperer.nepalpatro.Prices
import com.bugwhisperer.nepalpatro.Sky
import com.bugwhisperer.nepalpatro.Speech
import java.time.Instant
import java.time.ZonedDateTime
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin

enum class Face(val section: String) {
    DATE("calendar"), TODAY("calendar"), MONTH("calendar"), FESTIVAL("events"), PRICES("gold-silver"), SKY("panchang")
}

/** Everything that a widget shows, fixed at one moment. */
class Scene(
    val patro: Patro,
    val prices: Prices,
    val now: ZonedDateTime,
    val nepali: Boolean,
    monthsAhead: Int = 0,
    val checking: Boolean = false
) {
    val say = Speech(nepali)
    val today: PatroDay = patro.day(now.toLocalDate()) ?: PatroDay(patro.months.last(), 1)
    val sky: Sky? = patro.sky(now.toLocalDate())
    val minute = now.hour * 60 + now.minute
    val turns = patro.turns(today.month)
    val monthsAhead = monthsAhead.coerceIn(turns)
    val shownMonth: PatroMonth = patro.months.let { it[it.indexOf(today.month) + this.monthsAhead] }

    fun monthYear(month: PatroMonth) = "${say(patro.name(month).name)} ${say.digits(month.year)}"

    private fun spokenHealth(price: Price) = when (price.health) {
        Health.LIVE -> ""
        Health.OLD -> say(", the source has not updated lately", ", स्रोतले हालै अद्यावधिक गरेको छैन")
        Health.SAVED -> say(", saved price", ", सुरक्षित मूल्य")
    }

    /** Read aloud by TalkBack in place of the picture. */
    fun describe(face: Face): String {
        val date = listOfNotNull(
            say.weekday(today.date), "${say(patro.name(today.month).name)} ${say.digits(today.day)}, ${say.digits(today.month.year)}",
            say.fullDate(today.date), sky?.let { say(it.tithi) }, today.festival?.let { say(it.name) }
        ).joinToString(", ")
        return when (face) {
            Face.DATE, Face.TODAY -> date
            Face.MONTH -> (listOf(monthYear(shownMonth), date) + shownMonth.festivals.map { "${say.digits(it.day)}: ${say(it.name)}" }).joinToString(". ")
            Face.FESTIVAL -> patro.upcoming(today.date, 3).joinToString(". ") { "${say(it.festival.name)}, ${say.countdown(it.daysAway)}, ${say.fullDate(it.day.date)}" }
            Face.PRICES -> prices.rows.joinToString(". ") { "${say(it.name)}, ${say(it.unit)}: ${Prices.format(it.amount, say)}, ${it.date?.let(say::fullDate).orEmpty()}${spokenHealth(it)}" } + ". " + priceNote(this)
            Face.SKY -> sky?.let { "${say("Sunrise", "सूर्योदय")} ${say.clock(it.sunrise)}. ${say("Sunset", "सूर्यास्त")} ${say.clock(it.sunset)}. ${say("Tithi", "तिथि")}: ${say(it.tithi)}" } ?: date
        }
    }
}

fun render(face: Face, scene: Scene, art: Art, dark: Boolean, w: Float, h: Float, scale: Float): Bitmap {
    val bitmap = Bitmap.createBitmap((w * scale).roundToInt().coerceAtLeast(1), (h * scale).roundToInt().coerceAtLeast(1), Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bitmap)
    canvas.scale(bitmap.width / w, bitmap.height / h)
    val ink = Ink(canvas, w, h, Palette(dark), art)
    when (face) {
        Face.DATE -> ink.date(scene)
        Face.TODAY -> ink.today(scene)
        Face.MONTH -> ink.month(scene)
        Face.FESTIVAL -> ink.festival(scene)
        Face.PRICES -> ink.prices(scene)
        Face.SKY -> ink.sky(scene)
    }
    return bitmap
}

private fun pad(w: Float, h: Float) = (min(w, h) * 0.1f).coerceIn(8f, 18f)

// The date: a leaf torn from a wall calendar.

private fun Ink.date(scene: Scene) = paper {
    val say = scene.say
    val day = scene.today
    val color = if (day.festival != null || day.date.dayOfWeek.value == 6) colors.red else colors.ink
    if (w / h > 1.45f) {
        val edge = pad(w, h) + 2
        val tall = (h * 0.5f).coerceAtMost(64f)
        val box = number(say.digits(day.day), edge, (h - tall) / 2 - 2, tall, colors.red, maxWidth = w * 0.42f)
        if (day.festival != null) line(box.left - 2, box.bottom + 5, box.width() + 4)
        val x = box.right + 14
        val lines = listOfNotNull(
            Triple(say.weekday(day.date), 17f, colors.ink),
            Triple(scene.monthYear(day.month), 17f, colors.ink),
            if (h > 84) Triple(say.fullDate(day.date), 12.5f, colors.quiet) else null
        )
        val heights = lines.mapIndexed { i, it -> height(it.first, it.second, if (i < 2) art.display else art.body, w - x - 8, least = 10f) }
        var y = (h - heights.sum()) / 2
        lines.forEachIndexed { i, (words, size, shade) ->
            text(words, x, y, size, shade, if (i < 2) art.display else art.body, w - x - 8, least = 10f)
            y += heights[i]
        }
    } else {
        val small = (min(w, h) * 0.135f).coerceIn(9.5f, 19f)
        val name = say.weekday(day.date)
        val month = if (h > 120) scene.monthYear(day.month) else say(scene.patro.name(day.month).name)
        val top = h * 0.07f
        val first = text(name, w / 2, top, small, colors.quiet, width = w - 10, least = 8f, align = Align.CENTER)
        val below = height(month, small * 1.1f, art.display, w - 10, least = 8f)
        val bottom = h * 0.95f - below
        text(month, w / 2, bottom, small * 1.1f, colors.ink, art.display, w - 10, least = 8f, align = Align.CENTER)
        val room = bottom - top - first
        val tall = room * (if (day.festival != null) 0.8f else 0.92f)
        val box = number(say.digits(day.day), w / 2, top + first + (room - tall) * (if (day.festival != null) 0.1f else 0.5f), tall, color, Align.CENTER, w * 0.8f)
        if (day.festival != null) line(box.centerX() - w * .2f, box.bottom + room * 0.04f, w * .4f, 1.8f)
    }
}

// Today: the month's painting with the date in front of it, like the top of the website.

private fun Ink.today(scene: Scene) = paper {
    val say = scene.say
    val day = scene.today
    val picture = "month-${scene.patro.name(day.month).art}-phone"
    val edge = pad(w, h)
    val dateLine = listOfNotNull(say.fullDate(day.date), scene.sky?.let { say(it.tithi) }).joinToString(", ")
    if (w / h > 1.45f) {
        val wide = min(h * 1.6f, w * 0.86f)
        painting(picture, RectF(w - wide, 0f, w, h), fx = 1f)
        veil(maxOf(w - wide, w * 0.4f), w * 0.78f)
        val column = w * 0.52f - edge
        val roomy = h > 128
        val tall = (h * 0.32f).coerceAtMost(62f)
        val festival = day.festival
        val event = if (festival != null && h > 96) height(say(festival.name), 14f, art.bold, column, 2, 11f) else 0f
        val detail = if (roomy) height(dateLine, 12.5f, width = column, lines = 2, least = 11f) else 0f
        val total = tall + 10 + detail + event
        var y = maxOf(edge, (h - total) / 2)
        val box = number(say.digits(day.day), edge + 2, y, tall, colors.red)
        val x = box.right + 12
        val names = listOf(say.weekday(day.date), scene.monthYear(day.month))
        val heights = names.map { height(it, tall * 0.36f, art.display, w * 0.66f - x, least = 11f) }
        var line = y + (tall - heights.sum()) / 2
        names.forEachIndexed { i, it -> text(it, x, line, tall * 0.36f, face = art.display, width = w * 0.66f - x, least = 11f); line += heights[i] }
        y += tall + 10
        if (roomy) y += text(dateLine, edge + 2, y, 12.5f, colors.ink, width = column, lines = 2, least = 11f)
        if (event > 0) text(say(festival!!.name), edge + 2, y, 14f, colors.red, art.bold, column, 2, 11f)
    } else {
        // The words need a fixed amount of room, and the painting takes the rest.
        val festival = day.festival
        val large = h > 210
        val tall = if (large) 54f else (h * 0.25f).coerceIn(24f, 46f)
        val showDate = h > 170
        val showEvent = festival != null && h > 130
        val size = if (large) 14f else 12f
        val event = if (showEvent) height(say(festival!!.name), size + 1, art.bold, w - edge * 2, if (h > 145) 2 else 1, 10f) else 0f
        val detail = if (showDate) height(dateLine, size, width = w - edge * 2, lines = 1, least = 10f) else 0f
        val words = tall + event + detail + edge * 0.6f + (if (event + detail > 0) 8f else 2f)
        val top = h - words
        painting(picture, RectF(0f, 0f, w, top + tall * 0.06f), fx = 0.72f)
        veilUp(top + tall * 0.06f, tall * 0.35f)
        val box = number(say.digits(day.day), edge, top, tall, colors.red, maxWidth = w * 0.4f)
        val x = box.right + (if (large) 14 else 9)
        val names = listOf(say.weekday(day.date), scene.monthYear(day.month))
        val lineSize = tall * 0.37f
        val heights = names.map { height(it, lineSize, art.display, w - x - edge * .6f, least = 10f) }
        var line = top + tall - heights.sum() + 2
        names.forEachIndexed { i, it -> text(it, x, line, lineSize, face = art.display, width = w - x - edge * .6f, least = 10f); line += heights[i] }
        var y = top + tall + 8
        if (showDate) y += text(dateLine, edge, y, size, width = w - edge * 2, least = 10f)
        if (showEvent) text(say(festival!!.name), edge, y, size + 1, colors.red, art.bold, w - edge * 2, if (h > 145) 2 else 1, 10f)
    }
}

/** Paper rising from below a painting. */
private fun Ink.veilUp(bottom: Float, tall: Float) {
    canvas.save()
    canvas.clipRect(0f, bottom - tall, w, h)
    veil(bottom, bottom - tall, vertical = true)
    canvas.restore()
}

// The month: the website's calendar grid, with buttons for the months around it.

const val MONTH_BAR = 44f
fun monthHasBar(h: Float) = h >= 236f

private fun Ink.month(scene: Scene) = paper {
    val say = scene.say
    val month = scene.shownMonth
    val edge = pad(w, h) * 0.8f
    val bar = if (monthHasBar(h)) MONTH_BAR else 0f
    val head = (h * 0.2f).coerceIn(34f, 92f)
    val wide = min(head * 1.75f, w * 0.62f)
    painting("month-${scene.patro.name(month).art}-phone", RectF(w - wide, 0f, w, head), fx = 0.8f, fy = 0.85f)
    veil(w - wide, w - wide * 0.45f)
    val title = (head * 0.34f).coerceIn(17f, 26f)
    val name = scene.monthYear(month)
    // A low header has one line for this, so English months are cut to three letters there.
    val low = head < 72f
    fun adMonth(date: java.time.LocalDate) = say.month(date).let { if (low && !scene.nepali) it.take(3) else it }
    val range = "${adMonth(month.start)} ${if (month.start.year != month.end.year) say.digits(month.start.year) + " " else ""}${say("to", "देखि")} ${adMonth(month.end)} ${say.digits(month.end.year)}" +
        if (month.expected) say(", expected", ", अनुमानित") else ""
    val column = w - edge * 2 - wide * 0.68f
    val nameHigh = height(name, title, art.display, column, least = 13f)
    val rangeHigh = if (head > 50) height(range, 12f, width = column, lines = if (low) 1 else 2, least = if (low) 9f else 10.5f) else 0f
    var y = (head - nameHigh - rangeHigh) / 2 + 2
    y += text(name, edge + 4, y, title, face = art.display, width = column, least = 13f)
    if (rangeHigh > 0) text(range, edge + 4, y, 12f, colors.quiet, width = column, lines = if (low) 1 else 2, least = if (low) 9f else 10.5f)

    val rows = (month.offset + month.days + 6) / 7
    val cellW = (w - edge * 2) / 7
    val weekHigh = 19f
    val gridTop = head + 4 + weekHigh
    val cellH = (h - gridTop - maxOf(bar, edge * 0.5f)) / rows
    for (i in 0..6) {
        text(say.shortWeekday(i), edge + cellW * (i + 0.5f), head + 4, 11.5f, if (i == 6) colors.red else colors.quiet, width = cellW, least = 9f, align = Align.CENTER)
    }
    val before = scene.patro.months.getOrNull(scene.patro.months.indexOf(month) - 1)
    val tall = min(cellH * 0.44f, min(cellW * 0.4f, 19f))
    for (cell in 0 until rows * 7) {
        val inMonth = cell - month.offset + 1
        val outside = inMonth < 1 || inMonth > month.days
        val number = when { inMonth < 1 -> (before?.days ?: 30) + inMonth; inMonth > month.days -> inMonth - month.days; else -> inMonth }
        val date = month.date(1).plusDays((cell - month.offset).toLong())
        val cx = edge + cellW * (cell % 7 + 0.5f)
        val cy = gridTop + cellH * (cell / 7)
        val festival = if (outside) null else month.festival(inMonth)
        val color = when { outside -> colors.faint; cell % 7 == 6 -> colors.red; else -> colors.ink }
        val showAd = cellW >= 34f
        val at = if (showAd) cx - cellW * 0.12f else cx
        val box = number(say.digits(number), at, cy + cellH * 0.2f, tall, if (outside) (color and 0x00FFFFFF) or (0xA0 shl 24) else color, Align.CENTER, cellW * 0.6f)
        if (showAd) text(date.dayOfMonth.toString(), cx + cellW * 0.46f, box.bottom - 9f, 9.5f, colors.faint, width = 16f, least = 8f, align = Align.RIGHT)
        if (festival != null) line(at - cellW * 0.24f, box.bottom + cellH * 0.09f, cellW * 0.48f, 1.9f)
        if (!outside && month === scene.today.month && inMonth == scene.today.day) {
            val rx = maxOf(box.width() / 2 + 7, tall * 0.95f)
            val ry = tall / 2 + min(6f, cellH * 0.14f)
            ring(RectF(at - rx, box.centerY() - ry, at + rx, box.centerY() + ry))
        }
    }

    if (bar > 0) {
        val mid = h - bar / 2
        if (scene.monthsAhead > scene.turns.first) arrow(edge + 14, mid, false)
        if (scene.monthsAhead < scene.turns.last) arrow(w - edge - 14, mid, true)
        val words = if (month !== scene.today.month) {
            say("Back to today", "आजमा फर्कनुहोस्")
        } else {
            scene.patro.upcoming(scene.today.date, 1).firstOrNull()?.let {
                if (it.daysAway == 0) say(it.festival.name) else "${say(it.festival.name)}, ${say.countdown(it.daysAway).replaceFirstChar(Char::lowercase)}"
            } ?: ""
        }
        val room = w - edge * 2 - 76
        val high = height(words, 14f, art.bold, room, 2, 11f)
        text(words, w / 2, mid - high / 2, 14f, colors.red, art.bold, room, 2, 11f, Align.CENTER)
    }
}

// The next festival: one marigold opens on the string for each of the last seven days.

private fun Ink.festival(scene: Scene) = paper {
    val say = scene.say
    val next = scene.patro.upcoming(scene.today.date, 4)
    val edge = pad(w, h)
    if (next.isEmpty()) {
        drawing("page-empty", RectF(edge, edge, w - edge, h * 0.6f))
        text(say("Festival dates for this year are not out yet", "यस वर्षका चाडपर्वका मिति आएका छैनन्"), w / 2, h * 0.62f, 13f, colors.quiet, width = w - edge * 2, lines = 2, align = Align.CENTER)
        return@paper
    }
    val first = next[0]
    val wide = w / h > 1.45f
    val listed = if (h > 210 && w > 200) min(next.size - 1, ((h - 170) / 44).toInt().coerceIn(0, 3)) else 0
    val main = h - listed * 44f - (if (listed > 0) 6 else 0)
    val garlandHigh = if (main > 120) 20f else 14f
    garland(first.daysAway, RectF(0f, 0f, w, garlandHigh))
    val countdown = say.countdown(first.daysAway)
    val dateLine = "${say(scene.patro.name(first.day.month).name)} ${say.digits(first.day.day)}, ${say.shortDate(first.day.date)}" + if (first.day.month.expected && first.day.day != 1) say(", expected", ", अनुमानित") else ""
    if (wide || listed > 0) {
        val size = min(main - garlandHigh - edge, w * (if (main > 180) 0.42f else 0.34f))
        drawing("fest-${first.festival.art}", RectF(edge, garlandHigh + (main - garlandHigh - size) / 2, edge + size, garlandHigh + (main - garlandHigh + size) / 2))
        val x = edge + size + 14
        val room = w - x - edge
        val big = (main * 0.17f).coerceIn(17f, 26f)
        val nameHigh = height(say(first.festival.name), big * 0.72f, art.bold, room, 2, 12f)
        val countHigh = height(countdown, big, art.display, room, least = 14f)
        val dateHigh = if (main > 90) height(dateLine, 12.5f, width = room, least = 10f) else 0f
        var y = garlandHigh + (main - garlandHigh - nameHigh - countHigh - dateHigh) / 2
        y += text(countdown, x, y, big, colors.red, art.display, room, least = 14f)
        y += text(say(first.festival.name), x, y, big * 0.72f, colors.ink, art.bold, room, 2, 12f)
        if (dateHigh > 0) text(dateLine, x, y, 12.5f, colors.quiet, width = room, least = 10f)
        for (i in 1..listed) {
            val item = next[i]
            val top = main + (i - 1) * 44f
            rule(edge, top, w - edge * 2)
            drawing("fest-${item.festival.art}", RectF(edge, top + 5, edge + 34, top + 39))
            val high = height(say(item.festival.name), 13.5f, art.bold, w - edge * 2 - 44 - 84, 2, 11f)
            text(say(item.festival.name), edge + 44, top + 22 - high / 2, 13.5f, colors.ink, art.bold, w - edge * 2 - 44 - 84, 2, 11f)
            val away = say.countdown(item.daysAway)
            text(away, w - edge, top + 22 - height(away, 13f, width = 80f) / 2, 13f, colors.quiet, width = 80f, align = Align.RIGHT)
        }
    } else {
        val room = w - edge * 1.4f
        val nameSize = (h * 0.088f).coerceIn(11f, 17f)
        val countSize = (h * 0.11f).coerceIn(13f, 24f)
        val nameHigh = height(say(first.festival.name), nameSize, art.bold, room, 2, 10f)
        val countHigh = height(countdown, countSize, art.display, room, least = 12f)
        var y = h - edge * 0.7f - nameHigh - countHigh
        val size = min(y - garlandHigh - 3, w * 0.8f)
        drawing("fest-${first.festival.art}", RectF(w / 2 - size / 2, garlandHigh + 5, w / 2 + size / 2, garlandHigh + 5 + size))
        y += text(countdown, w / 2, y, countSize, colors.red, art.display, room, least = 12f, align = Align.CENTER)
        text(say(first.festival.name), w / 2, y, nameSize, colors.ink, art.bold, room, 2, 10f, Align.CENTER)
    }
}

private fun Ink.garland(daysAway: Int, box: RectF) {
    val open = (7 - daysAway).coerceIn(0, 7)
    val string = Path().apply {
        moveTo(box.left, box.top + box.height() * 0.18f)
        quadTo(box.centerX(), box.bottom + box.height() * 0.35f, box.right, box.top + box.height() * 0.18f)
    }
    stroke(string, colors.field, 1.2f)
    for (i in 0..6) {
        val t = 0.14f + i * 0.12f
        val x = box.left + box.width() * t
        val y0 = box.height() * 0.18f
        val y = box.top + (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * box.height() * 1.35f + t * t * y0
        val r = box.height() * 0.3f
        if (i < open) {
            val flower = Path()
            for (p in 0..72) {
                val a = 2 * PI * p / 72
                val d = r * (0.92 + 0.2 * abs(sin(a * 4)))
                val px = (x + d * cos(a)).toFloat()
                val py = (y + d * sin(a)).toFloat()
                if (p == 0) flower.moveTo(px, py) else flower.lineTo(px, py)
            }
            flower.close()
            shape(flower, if (i % 2 == 0) 0xFFF08A24.toInt() else 0xFFEDB63A.toInt(), 0xFF2A2433.toInt(), 1.1f)
            dot(x, y, r * 0.3f, 0xFFB8552A.toInt())
        } else {
            shape(Path().apply { addOval(x - r * 0.42f, y - r * 0.5f, x + r * 0.42f, y + r * 0.5f, Path.Direction.CW) }, 0xFF9DBB7C.toInt(), if (colors.dark) null else 0xFF2A2433.toInt(), 0.9f)
        }
    }
}

// Prices, each with its own date, because the sources publish on different days.

fun priceNote(scene: Scene, short: Boolean = false): String {
    val say = scene.say
    val rows = scene.prices.rows
    val read = scene.prices.readAt
    val at = if (read > 0) Instant.ofEpochMilli(read).atZone(NEPAL) else null
    val clock = at?.let { (if (it.toLocalDate() == scene.now.toLocalDate()) "" else say.shortDate(it.toLocalDate()) + ", ") + say.clock(it.hour * 60 + it.minute) }
    return when {
        scene.checking -> say("Checking prices", "मूल्य हेर्दै")
        clock == null -> if (short) say("Not checked yet", "हेरिएको छैन") else say("Not checked yet. Tap to check", "अझै हेरिएको छैन। छोएर हेर्नुहोस्")
        !short && rows.any { it.health == Health.SAVED } -> say("Checked $clock. Some are saved prices", "$clock मा हेरिएको। केही सुरक्षित मूल्य हुन्").let(say::digits)
        !short && rows.any { it.health == Health.OLD } -> say("Checked $clock. Some sources have not updated lately", "$clock मा हेरिएको। केही स्रोत हालै अद्यावधिक छैनन्").let(say::digits)
        else -> say("Checked $clock", "$clock मा हेरिएको").let(say::digits)
    }
}

private fun Ink.prices(scene: Scene) = paper {
    val say = scene.say
    val edge = pad(w, h)
    val foot = 26f
    val roomy = w > 230
    val all = scene.prices.rows
    val byRoom = ((h - edge * 0.7f - foot) / (if (roomy) 32.5f else 34f)).toInt().coerceIn(1, 6)
    // The four that people look up most come first when there is no room for all six.
    val shown = listOf(0, 1, 3, 2, 4, 5).filter { it < all.size }.take(byRoom).sorted().map { all[it] }
    val drawings = w > 260
    val left = if (drawings) edge + 40 else edge
    val rowHigh = (h - edge * 0.7f - foot) / maxOf(1, shown.size)
    shown.forEachIndexed { i, row ->
        val top = edge * 0.7f + i * rowHigh
        if (i > 0) rule(left, top, w - left - edge)
        val picture = when (row.name.en) { "US dollar" -> "tool-finance"; "Fine gold", "Silver" -> "tool-gold"; "Petrol" -> "tool-fuel"; else -> null }
        if (drawings && picture != null) drawing(picture, RectF(edge - 2, top + (rowHigh - 30) / 2, edge + 28, top + (rowHigh + 30) / 2), grey = row.name.en == "Silver")
        val value = Prices.format(row.amount, say)
        val valueSize = if (roomy) 18f else 15f
        val valueWide = (w - left - edge) * (if (roomy) 0.42f else 0.52f)
        val valueHigh = height(value, valueSize, art.bold, valueWide, least = 11f)
        text(value, w - edge, top + (rowHigh - valueHigh) / 2, valueSize, colors.ink, art.bold, valueWide, least = 11f, align = Align.RIGHT)
        val room = w - left - edge - valueWide - 6
        val name = if (roomy) "${say(row.name)}, ${say(row.unit)}" else say(row.name)
        val detail = listOfNotNull(
            when (row.health) { Health.SAVED -> say("saved", "सुरक्षित"); Health.OLD -> if (roomy) say("not updated lately", "अद्यावधिक छैन") else say("old", "पुरानो"); Health.LIVE -> null },
            row.date?.let(say::shortDate),
            if (roomy) row.via?.let { if (it == "Hamro Patro") say(it, "हाम्रो पात्रो") else it } else null
        ).joinToString(", ").replaceFirstChar(Char::uppercase)
        // Hind leaves room below its letters, so the date moves up into it.
        val nameHigh = height(name, 13.5f, width = room, least = 10.5f) * 0.8f
        val detailHigh = if (detail.isEmpty()) 0f else height(detail, 11f, width = room, least = 8.5f)
        val y = top + (rowHigh - nameHigh - detailHigh) / 2
        text(name, left, y, 13.5f, colors.ink, width = room, least = 10.5f)
        if (detailHigh > 0) text(detail, left, y + nameHigh, 11f, if (row.health != Health.LIVE) colors.red else colors.quiet, width = room, least = 8.5f)
    }
    val note = priceNote(scene, short = !roomy)
    val noteWide = w - edge * 2 - 26
    text(note, edge, h - foot / 2 - 3 - height(note, 11f, width = noteWide, least = 8.5f) / 2, 11f, colors.quiet, width = noteWide, least = 8.5f)
    refresh(w - edge - 8, h - foot / 2 - 3)
}

// The sky over Nepal: the sun moves along its path every hour, and the moon has tonight's shape.
// The land below walks from Sagarmatha to the Tarai, a step a day through the month.

private fun Ink.sky(scene: Scene) {
    val say = scene.say
    val sky = scene.sky
    val rise = sky?.sunrise ?: 360
    val set = sky?.sunset ?: 1080
    val night = scene.minute < rise - 20 || scene.minute > set + 20
    val glowing = !night && (scene.minute < rise + 60 || scene.minute > set - 60)
    val dark = colors.dark
    // The sky has its own colours, so words on it do too.
    val top = when { night -> 0xFF20244A.toInt(); dark -> 0xFF2B3A63.toInt(); glowing -> 0xFFBFD0EE.toInt(); else -> 0xFFBFDCF3.toInt() }
    val low = when { night -> 0xFF4A4C86.toInt(); glowing && dark -> 0xFF8A5A5E.toInt(); glowing -> 0xFFFBD9AE.toInt(); dark -> 0xFF4B6591.toInt(); else -> 0xFFEFF7FD.toInt() }
    val words = if (night || dark) 0xFFF6F1E6.toInt() else 0xFF2A2433.toInt()
    paper(low) {
        veil(0f, h * 0.8f, vertical = true, color = top)
        val roomy = h > 120
        val foot = if (h > 84) (if (roomy) 44f else 24f) else 0f
        val landHigh = min(h * 0.3f, w * 0.34f)
        val ground = h - foot
        val edge = pad(w, h)
        if (night) {
            // The same stars every night, so they do not jump when the widget redraws.
            for (i in 0 until 26) {
                val x = ((i * 73 + 19) % 101) / 101f * w
                val y = ((i * 37 + 11) % 61) / 61f * (ground - landHigh * 0.6f)
                dot(x, y, 0.6f + (i % 3) * 0.35f, 0xD0FDF3D3.toInt())
            }
        }
        val moonSize = min(ground * 0.17f, 30f)
        val cx = w / 2
        val base = ground - landHigh * 0.35f
        val spanX = w / 2 - edge - 14
        val spanY = base - moonSize * 0.6f - edge - 6
        if (!night) {
            stroke(Path().apply { arcTo(cx - spanX, base - spanY, cx + spanX, base + spanY, 180f, 180f, true) }, (words and 0x00FFFFFF) or (0x90 shl 24), 1.5f, floatArrayOf(1f, 7f))
        }
        if (sky != null) {
            val moonX = if (night) cx else w - edge - moonSize
            val moonY = if (night) edge + moonSize * 1.5f else edge + moonSize * 0.7f
            val r = if (night) moonSize * 1.25f else moonSize * 0.62f
            if (night) glow(cx, moonY, r * 2.3f, 0x55FDF3D3)
            // Beside the sun there is only room for the moon on a wide widget.
            if (night || w > 210) moon(moonX, moonY, r, sky.tithiIndex)
            if (night && moonY + r + 24 < ground - landHigh) text(say(sky.tithi), cx, moonY + r + 3, 14f, words, art.display, w - edge * 2, align = Align.CENTER)
        }
        if (!night) {
            val progress = ((scene.minute - rise).toFloat() / (set - rise)).coerceIn(0f, 1f)
            val angle = PI * (1 - progress)
            sun((cx + spanX * cos(angle)).toFloat(), (base - spanY * sin(angle)).toFloat(), moonSize * 0.62f, words)
        }
        land(scene.today.day, scene.today.month.days, ground, landHigh)
        if (night) canvas.drawRect(0f, ground - landHigh, w, ground, android.graphics.Paint().apply { shader = android.graphics.LinearGradient(0f, ground - landHigh, 0f, ground, 0x00191A2B, 0x66191A2B, android.graphics.Shader.TileMode.CLAMP) })
        if (foot > 0) {
            canvas.drawRect(0f, ground, w, h, android.graphics.Paint().apply { color = colors.paper })
            val size = if (roomy) 11f else 11.5f
            val third = (w - edge * 2) / 3
            fun column(x: Float, align: Align, label: String, value: String, wide: Float) {
                if (roomy) {
                    val a = height(label, size, width = wide, least = 9f)
                    val b = height(value, 14f, art.bold, wide, least = 10f)
                    val y = ground + (foot - a - b) / 2
                    text(label, x, y, size, colors.quiet, width = wide, least = 9f, align = align)
                    text(value, x, y + a, 14f, colors.ink, art.bold, wide, least = 10f, align = align)
                } else {
                    text(value, x, ground + (foot - height(value, 13f, art.bold, wide)) / 2, 13f, colors.ink, art.bold, wide, least = 9f, align = align)
                }
            }
            if (sky != null) {
                val side = if (w > 210) third else (w - edge * 2) * 0.5f
                column(edge, Align.LEFT, say("Sunrise", "सूर्योदय"), say.clock(rise), side)
                if (w > 210) column(cx, Align.CENTER, say("Tithi", "तिथि"), say(sky.tithi), third)
                column(w - edge, Align.RIGHT, say("Sunset", "सूर्यास्त"), say.clock(set), side)
            } else {
                column(cx, Align.CENTER, say.weekday(scene.today.date), say.fullDate(scene.today.date), w - edge * 2)
            }
        }
    }
}

private fun Ink.sun(x: Float, y: Float, r: Float, line: Int) {
    glow(x, y, r * 2.6f, 0x66FBD46A)
    for (i in 0 until 8) {
        val a = PI * i / 4
        stroke(Path().apply { moveTo((x + r * 1.4f * cos(a)).toFloat(), (y + r * 1.4f * sin(a)).toFloat()); lineTo((x + r * 1.75f * cos(a)).toFloat(), (y + r * 1.75f * sin(a)).toFloat()) }, line, 1.6f)
    }
    shape(Path().apply { addOval(x - r, y - r * 0.97f, x + r * 1.02f, y + r, Path.Direction.CW) }, 0xFFEDB63A.toInt(), 0xFF2A2433.toInt(), 1.6f)
}

private fun Ink.moon(x: Float, y: Float, r: Float, tithi: Int) {
    val phase = (tithi + 0.5) * 12 * PI / 180
    val wide = (abs(cos(phase)) * r).toFloat()
    shape(Path().apply { addCircle(0f, 0f, r, Path.Direction.CW); offset(x, y) }, 0xFF8F98BD.toInt(), 0xFF2A2433.toInt(), 1.6f)
    val lit = Path().apply {
        arcTo(-r, -r, r, r, -90f, 180f, true)
        arcTo(-wide, -r, wide, r, 90f, if (cos(phase) > 0) -180f else 180f, false)
        close()
        val turn = android.graphics.Matrix()
        if (tithi >= 15) turn.setScale(-1f, 1f)
        turn.postTranslate(x, y)
        transform(turn)
    }
    shape(lit, 0xFFFDF3D3.toInt())
}

private fun Ink.land(day: Int, days: Int, ground: Float, high: Float) {
    val picture = art.picture("skyline") ?: return
    val scale = high / picture.height
    val part = min(w / scale, picture.width.toFloat())
    val left = (picture.width - part) * (day - 1) / (days - 1).coerceAtLeast(1)
    val paint = android.graphics.Paint(android.graphics.Paint.FILTER_BITMAP_FLAG or android.graphics.Paint.ANTI_ALIAS_FLAG)
    // The picture's own ground line sits a little above its lower edge.
    canvas.drawBitmap(picture, android.graphics.Rect(left.toInt(), 0, (left + part).toInt(), picture.height), RectF(0f, ground - high + high * 0.07f, w, ground + high * 0.07f), paint)
}
