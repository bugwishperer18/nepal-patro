package com.bugwhisperer.nepalpatro

import android.content.Context
import android.graphics.Bitmap
import com.bugwhisperer.nepalpatro.widget.Art
import com.bugwhisperer.nepalpatro.widget.Face
import com.bugwhisperer.nepalpatro.widget.Scene
import com.bugwhisperer.nepalpatro.widget.render
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File
import java.time.ZonedDateTime

/** Draws every widget at the sizes that phones use, and saves the pictures in build/faces to look at. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34])
class FacesTest {
    private val context: Context = RuntimeEnvironment.getApplication()
    private val out = File("build/faces").apply { mkdirs() }
    private val live = """{"updatedAt":"2026-12-24","forex":{"updatedAt":"2026-12-24","rates":[["USD","U.S. Dollar","1","150.88","151.48"]]},
        "gold":{"updatedAt":"Thursday, December 24,2026 - 10:45 AM","preview":[["Gold Hallmark - tola","Nrs. 299,900.00"],["Silver - tola","Nrs. 5,275.00"]]},
        "fuel":{"updatedAt":"2026-08-17","rows":[["Petrol","NRs 200.0/L","x"],["Diesel","NRs 200.0/L","x"],["LP Gas","NRs 2060.0/cyl","x"]]},
        "sourceHealth":{"forex":{"status":"live"},"gold":{"status":"live"},"fuel":{"status":"fallback","via":"Hamro Patro"}}}"""

    private fun scene(at: String, nepali: Boolean, ahead: Int = 0): Scene {
        val now = ZonedDateTime.parse("$at+05:45[Asia/Kathmandu]")
        return Scene(Patro.load(context.assets), Prices.parse(live, now.toInstant().toEpochMilli() - 600_000), now, nepali, ahead)
    }

    private fun draw(name: String, face: Face, scene: Scene, dark: Boolean, w: Int, h: Int, scale: Float = 2f) {
        val picture = render(face, scene, Art.load(context.assets), dark, w.toFloat(), h.toFloat(), scale)
        val seen = IntArray(picture.width * picture.height).also { picture.getPixels(it, 0, picture.width, 0, 0, picture.width, picture.height) }.toSet().size
        assertTrue("$name is almost empty", seen > 40)
        File(out, "$name.png").outputStream().use { picture.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    @Test
    fun everyWidgetAtEverySize() {
        val sizes = mapOf(
            Face.DATE to listOf(66 to 66, 72 to 92, 155 to 72, 155 to 155),
            Face.TODAY to listOf(155 to 155, 155 to 110, 330 to 110, 330 to 160, 330 to 270),
            Face.MONTH to listOf(190 to 190, 250 to 270, 330 to 360, 380 to 460),
            Face.FESTIVAL to listOf(120 to 120, 155 to 155, 330 to 110, 330 to 160, 330 to 300),
            Face.PRICES to listOf(155 to 155, 330 to 110, 330 to 170, 330 to 270),
            Face.SKY to listOf(155 to 155, 155 to 90, 330 to 110, 330 to 160, 330 to 270)
        )
        for ((face, list) in sizes) for ((w, h) in list) {
            draw("$face-$w-$h-en", face, scene("2026-12-24T13:20:00", false), false, w, h)
            draw("$face-$w-$h-ne", face, scene("2027-01-09T19:20:00", true), true, w, h)
        }
    }

    @Test
    fun longAndUnusualDays() {
        // The longest festival names, expected dates, a year without festivals, and dawn.
        draw("long-today", Face.TODAY, scene("2026-05-01T06:00:00", true), false, 330, 160)
        draw("long-square", Face.TODAY, scene("2026-05-01T06:00:00", false), false, 155, 155)
        draw("long-festival", Face.FESTIVAL, scene("2026-05-01T06:00:00", false), false, 155, 155)
        draw("expected-month", Face.MONTH, scene("2027-10-10T12:00:00", false), false, 330, 360)
        draw("later-month", Face.MONTH, scene("2026-12-24T12:00:00", false, 3), true, 330, 360)
        // Sources that stopped updating.
        val now = ZonedDateTime.parse("2026-12-24T12:00:00+05:45[Asia/Kathmandu]")
        val old = Prices.parse(live.replace("\"live\"", "\"stale\""), now.toInstant().toEpochMilli() - 600_000)
        assertTrue(old.rows.any { it.health == Health.OLD })
        for (nepali in listOf(false, true)) for ((w, h) in listOf(155 to 155, 250 to 170, 330 to 270)) {
            draw("stale-$w-$nepali", Face.PRICES, Scene(Patro.load(context.assets), old, now, nepali), false, w, h)
        }
        draw("last-month", Face.MONTH, scene("2026-12-24T12:00:00", false, 99), false, 330, 360)
        draw("after-list", Face.FESTIVAL, scene("2030-01-01T12:00:00", false), false, 330, 160)
        draw("after-list-sky", Face.SKY, scene("2030-01-01T12:00:00", false), false, 330, 160)
        draw("dawn", Face.SKY, scene("2026-12-24T07:10:00", false), false, 330, 160)
    }

    @Test
    fun picturesForTheWidgetPicker() {
        for ((face, size) in mapOf(Face.DATE to (90 to 90), Face.TODAY to (320 to 160), Face.MONTH to (320 to 340), Face.FESTIVAL to (160 to 160), Face.PRICES to (320 to 170), Face.SKY to (320 to 160))) {
            draw("preview_${face.name.lowercase()}", face, scene("2026-12-24T14:00:00", false), false, size.first, size.second)
            draw("night_preview_${face.name.lowercase()}", face, scene("2026-12-24T14:00:00", false), true, size.first, size.second)
        }
    }
}
