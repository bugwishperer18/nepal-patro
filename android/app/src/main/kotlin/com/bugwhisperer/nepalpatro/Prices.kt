package com.bugwhisperer.nepalpatro

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.time.LocalDate
import java.util.Locale

/** OLD is a live read of a source that has not changed for a while. SAVED is an earlier copy. */
enum class Health { LIVE, OLD, SAVED }

class Price(val name: Words, val unit: Words, val amount: Double, val date: LocalDate?, val health: Health, val via: String?)

class Prices(val rows: List<Price>, /** When this phone last read them, or 0 for the copy that came with the app. */ val readAt: Long) {
    companion object {
        private const val FEED = "https://nepal-patro.vercel.app/api/daily-data"
        private const val SIZE_LIMIT = 1_000_000
        const val FRESH_MS = 50 * 60 * 1000L

        private fun file(context: Context) = File(context.filesDir, "daily-data.json")

        fun load(context: Context): Prices {
            val saved = file(context)
            if (saved.exists()) {
                runCatching { return parse(saved.readText(), saved.lastModified()) }
            }
            return runCatching { parse(context.assets.open("web/data/daily-data.json").bufferedReader().use { it.readText() }, 0) }
                .getOrDefault(Prices(emptyList(), 0))
        }

        fun isFresh(context: Context): Boolean = System.currentTimeMillis() - file(context).lastModified() in 0 until FRESH_MS

        /** Reads the website's own feed. A reply that lacks prices is thrown away, so the last good one stays. */
        fun fetch(context: Context, force: Boolean): Boolean = runCatching {
            val link = URL(if (force) "$FEED?refresh=${System.currentTimeMillis()}" else FEED).openConnection() as HttpURLConnection
            try {
                link.connectTimeout = 15_000
                link.readTimeout = 45_000
                link.instanceFollowRedirects = false
                link.setRequestProperty("Accept", "application/json")
                link.setRequestProperty("User-Agent", "NepalPatroAndroid")
                if (link.responseCode != 200) return false
                val text = link.inputStream.use { stream ->
                    val bytes = java.io.ByteArrayOutputStream()
                    val buffer = ByteArray(16 * 1024)
                    while (true) {
                        val count = stream.read(buffer)
                        if (count < 0) break
                        bytes.write(buffer, 0, count)
                        if (bytes.size() > SIZE_LIMIT) return false
                    }
                    bytes.toString("UTF-8")
                }
                if (parse(text, 1).rows.size < 3) return false
                val next = File(context.filesDir, "daily-data.json.new")
                next.writeText(keepNewer(text, file(context).takeIf(File::exists)?.readText()))
                next.renameTo(file(context))
            } finally {
                link.disconnect()
            }
        }.getOrDefault(false)

        /** When the server falls back to an older copy of a source, what this phone already has can be newer. */
        fun keepNewer(text: String, saved: String?): String {
            val next = JSONObject(text)
            val old = saved?.let { runCatching { JSONObject(it) }.getOrNull() } ?: return text
            val health = next.optJSONObject("sourceHealth") ?: return text
            for (source in listOf("forex", "gold", "fuel")) {
                if (health.optJSONObject(source)?.optString("status") != "fallback") continue
                val before = old.optJSONObject(source) ?: continue
                val oldDate = date(before.optString("updatedAt")) ?: continue
                val nextDate = next.optJSONObject(source)?.optString("updatedAt")?.let(::date)
                if (nextDate != null && nextDate >= oldDate) continue
                next.put(source, before)
                health.put(source, (old.optJSONObject("sourceHealth")?.optJSONObject(source) ?: JSONObject()).put("status", "fallback"))
            }
            return next.toString()
        }

        fun parse(text: String, readAt: Long): Prices {
            val data = JSONObject(text)
            val health = data.optJSONObject("sourceHealth")
            val rows = mutableListOf<Price>()
            fun add(source: String, name: Words, unit: Words, value: String?, date: String?) {
                val amount = value?.let(::amount) ?: return
                val state = health?.optJSONObject(source)
                val status = when {
                    readAt <= 0 -> Health.SAVED
                    state?.optString("status") == "live" -> Health.LIVE
                    state?.optString("status") == "stale" -> Health.OLD
                    else -> Health.SAVED
                }
                rows += Price(name, unit, amount, date?.let(::date), status, state?.optString("via")?.takeIf { it.isNotBlank() })
            }

            val forex = data.optJSONObject("forex")
            val dollar = forex?.optJSONArray("rates")?.rows()?.firstOrNull { it.optString(0) == "USD" }
            add("forex", Words("US dollar", "अमेरिकी डलर"), Words("buying", "खरिद दर"), dollar?.optString(3), forex?.optString("updatedAt"))

            val gold = data.optJSONObject("gold")
            val metals = gold?.optJSONArray("preview")?.rows().orEmpty()
            fun metal(label: String) = metals.firstOrNull { it.optString(0) == label }?.optString(1)
            val goldDate = gold?.optString("updatedAt")
            add("gold", Words("Fine gold", "छापावाल सुन"), Words("1 tola", "१ तोला"), metal("Gold Hallmark - tola"), goldDate)
            add("gold", Words("Silver", "चाँदी"), Words("1 tola", "१ तोला"), metal("Silver - tola"), goldDate)

            val fuel = data.optJSONObject("fuel")
            val fuels = (fuel?.optJSONArray("rows") ?: fuel?.optJSONArray("preview"))?.rows().orEmpty()
            val fuelDate = fuel?.optString("updatedAt")
            fun fuel(label: String) = fuels.firstOrNull { it.optString(0) == label }?.optString(1)
            add("fuel", Words("Petrol", "पेट्रोल"), Words("1 litre", "१ लिटर"), fuel("Petrol"), fuelDate)
            add("fuel", Words("Diesel", "डिजेल"), Words("1 litre", "१ लिटर"), fuel("Diesel"), fuelDate)
            add("fuel", Words("LP gas", "एलपी ग्यास"), Words("1 cylinder", "१ सिलिन्डर"), fuel("LP Gas"), fuelDate)
            return Prices(rows, readAt)
        }

        private fun JSONArray.rows() = (0 until length()).mapNotNull { optJSONArray(it) }

        /** "Nrs. 299,900.00" is 299900. Zero means that the source lists no price. */
        fun amount(value: String): Double? =
            Regex("\\d+(\\.\\d+)?").find(value.replace(",", ""))?.value?.toDoubleOrNull()?.takeIf { it > 0 }

        /** Sources write "2026-05-09" or "Friday, May 08,2026 - 10:45 AM". */
        fun date(value: String): LocalDate? = runCatching {
            Regex("\\d{4}-\\d{2}-\\d{2}").find(value)?.let { return LocalDate.parse(it.value) }
            val (month, day, year) = Regex("([A-Z][a-z]+)\\s+(\\d{1,2}),\\s*(\\d{4})").find(value)?.destructured ?: return null
            val number = Speech.MONTHS_EN.indexOfFirst { it.startsWith(month.take(3)) } + 1
            LocalDate.of(year.toInt(), number, day.toInt())
        }.getOrNull()

        fun format(amount: Double, say: Speech): String {
            val number = String.format(Locale.US, if (amount % 1.0 == 0.0) "%,.0f" else "%,.2f", amount)
            return "${say("Rs", "रु")} ${say.digits(number)}"
        }
    }
}
