package com.bugwhisperer.nepalpatro

import com.bugwhisperer.nepalpatro.widget.Face
import com.bugwhisperer.nepalpatro.widget.Scene
import com.bugwhisperer.nepalpatro.widget.Updates
import com.bugwhisperer.nepalpatro.widget.priceNote
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import java.io.File
import java.time.LocalDate
import java.time.ZonedDateTime
import java.util.Locale

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class PatroTest {
    private val patro = Patro(File("src/main/assets/widget-data.json").readText())

    private fun check(ad: String, year: Int, month: Int, day: Int) = patro.day(LocalDate.parse(ad))!!.let {
        assertEquals(ad, listOf(year, month, day), listOf(it.month.year, it.month.number, it.day))
    }

    @Test fun knownDates() {
        check("2026-04-14", 2083, 1, 1)
        check("2026-12-24", 2083, 9, 9)
        check("2027-04-13", 2083, 12, 30)
        check("2027-04-14", 2084, 1, 1)
    }

    @Test fun monthsFollowEachOther() {
        patro.months.zipWithNext { a, b -> assertEquals(b.start, a.end.plusDays(1)) }
        patro.months.zipWithNext { a, b -> assertEquals(if (a.number == 12) a.year + 1 to 1 else a.year to a.number + 1, b.year to b.number) }
    }

    @Test fun skyOnYomariPunhi() {
        val sky = patro.sky(LocalDate.parse("2026-12-24"))!!
        assertEquals("Purnima", sky.tithi.en)
        assertTrue(sky.sunrise in 380..430 && sky.sunset in 1020..1050)
        assertNull(patro.sky(LocalDate.parse("2035-01-01")))
    }

    @Test fun nextFestivals() {
        val next = patro.upcoming(LocalDate.parse("2026-12-25"), 2)
        assertEquals(listOf("Christmas Day" to 0, "Tamu Lhosar" to 5), next.map { it.festival.name.en to it.daysAway })
        assertTrue(patro.upcoming(LocalDate.parse("2030-01-01"), 2).isEmpty())
    }

    @Test fun hoursFollowNepalAndIncludeMidnight() {
        val late = ZonedDateTime.parse("2026-12-24T23:59:59+05:45[Asia/Kathmandu]")
        assertEquals("2026-12-25T00:00+05:45[Asia/Kathmandu]", Updates.nextHour(late).toString())
        assertEquals(15, Updates.nextHour(late).toInstant().atZone(java.time.ZoneOffset.UTC).minute)
    }

    @Test fun monthsTurnOnlyWhereFestivalsAreListed() {
        val now = patro.day(LocalDate.parse("2026-12-24"))!!.month
        val at = patro.months.indexOf(now)
        val turns = patro.turns(now)
        assertEquals(listOf(2083, 1), patro.months[at + turns.first].let { listOf(it.year, it.number) })
        assertEquals(listOf(2084, 12), patro.months[at + turns.last].let { listOf(it.year, it.number) })
        assertEquals(0, patro.turns(patro.months.last()).last)
        assertTrue(patro.months.filter { it.year > 2083 }.all { it.expected })
    }

    @Test fun clockUsesTheDigitsOfTheAppNotThePhone() {
        val phone = Locale.getDefault()
        try {
            for (tag in listOf("ne-NP-u-nu-deva", "ar-EG-u-nu-arab")) {
                Locale.setDefault(Locale.forLanguageTag(tag))
                assertEquals("06:51", Speech(false).clock(411))
                assertEquals("०६:५१", Speech(true).clock(411))
            }
        } finally {
            Locale.setDefault(phone)
        }
    }

    private fun feed(status: String, date: String, dollar: String) =
        """{"sourceHealth":{"forex":{"status":"$status"}},"forex":{"updatedAt":"$date","rates":[["USD","","1","$dollar"]]}}"""

    @Test fun anOlderFallbackDoesNotReplaceNewerPrices() {
        val saved = feed("live", "2026-12-24", "148.26")
        fun kept(text: String, old: String? = saved) = Prices.parse(Prices.keepNewer(text, old), 1).rows.single()
        kept(feed("fallback", "2026-05-09", "150.88")).let { assertEquals(148.26 to Health.SAVED, it.amount to it.health) }
        assertEquals(149.0, kept(feed("live", "2026-12-23", "149")).amount, 0.0)
        assertEquals(149.0, kept(feed("fallback", "2026-12-25", "149")).amount, 0.0)
        assertEquals(150.88, kept(feed("fallback", "2026-05-09", "150.88"), null).amount, 0.0)
        assertEquals(150.88, kept(feed("fallback", "2026-05-09", "150.88"), "broken").amount, 0.0)
    }

    @Test fun aSourceThatStoppedUpdatingSaysSo() {
        val prices = Prices.parse(feed("stale", "2026-11-01", "148"), 1_798_000_000_000)
        val scene = Scene(patro, prices, ZonedDateTime.parse("2026-12-24T12:00:00+05:45[Asia/Kathmandu]"), false)
        assertTrue("not updated lately" in priceNote(scene))
        assertTrue("not updated lately" in scene.describe(Face.PRICES))
    }

    @Test fun prices() {
        assertEquals(299900.0, Prices.amount("Nrs. 299,900.00")!!, 0.0)
        assertNull(Prices.amount("Nrs. 0.00"))
        assertEquals(LocalDate.of(2026, 5, 8), Prices.date("Friday, May 08,2026 - 10:45 AM"))
        assertEquals("Rs 299,900", Prices.format(299900.0, Speech(false)))
        assertEquals("रु १५०.८८", Prices.format(150.88, Speech(true)))
        val bundled = Prices.parse(File("../../data/daily-data.json").readText(), 0)
        assertEquals(6, bundled.rows.size)
        assertTrue(bundled.rows.all { it.health == Health.SAVED })
    }
}
