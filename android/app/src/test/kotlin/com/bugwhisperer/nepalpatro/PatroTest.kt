package com.bugwhisperer.nepalpatro

import com.bugwhisperer.nepalpatro.widget.Updates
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
