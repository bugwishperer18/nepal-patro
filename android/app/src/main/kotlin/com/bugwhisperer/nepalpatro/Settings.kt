package com.bugwhisperer.nepalpatro

import android.content.Context

/** The language and theme picked on the website's pages, copied here so that the widgets match. */
class Settings(context: Context) {
    private val store = context.getSharedPreferences("settings", Context.MODE_PRIVATE)

    val nepali get() = store.getString("language", "en") == "ne"
    /** "light" or "dark" once someone has picked one, and null to follow the phone. */
    val theme get() = store.getString("theme", null)
    /** The look that the next widget gets. It matches the pages until someone picks one. */
    val nextLook get() = resolve(store.getString("widgets", null))
    /** The look of one placed widget, like [theme]. */
    fun look(widget: Int) = resolve(store.getString("look$widget", null))

    private fun resolve(look: String?) = when (look) {
        null, PAGES -> theme
        PHONE -> null
        else -> look
    }

    /** Gives each widget that has no look yet the one picked for new widgets, so that a later pick leaves it alone. */
    fun keepLooks(widgets: IntArray) = synchronized(LOOKS) {
        val fresh = widgets.filter { !store.contains("look$it") }
        if (fresh.isNotEmpty()) {
            val look = store.getString("widgets", null) ?: PAGES
            store.edit().apply { fresh.forEach { putString("look$it", look) } }.apply()
        }
    }

    /**
     * Takes "light", "dark" or null, like [theme]. [placed] are the widgets that must stay as they are:
     * from the first pick on, the ones that matched the pages keep the look they have now.
     */
    fun saveNextLook(look: String?, placed: IntArray) = synchronized(LOOKS) {
        keepLooks(placed)
        store.edit().apply {
            placed.filter { store.getString("look$it", null) == PAGES }.forEach { putString("look$it", theme ?: PHONE) }
            putString("widgets", look ?: PHONE)
        }.apply()
    }

    fun saveLook(widget: Int, look: String?) = synchronized(LOOKS) { store.edit().putString("look$widget", look ?: PHONE).apply() }
    fun forgetLooks(widgets: IntArray) = synchronized(LOOKS) { store.edit().apply { widgets.forEach { remove("look$it") } }.apply() }

    /** Returns true when something changed. */
    fun save(language: String?, theme: String?): Boolean {
        val lang = if (language == "ne") "ne" else "en"
        val look = theme?.takeIf { it == "light" || it == "dark" }
        if (store.getString("language", "en") == lang && store.getString("theme", null) == look) return false
        store.edit().putString("language", lang).putString("theme", look).apply()
        return true
    }

    fun monthsAhead(widget: Int) = store.getInt("month$widget", 0)
    fun setMonthsAhead(widget: Int, value: Int) = store.edit().putInt("month$widget", value).apply()
    fun forgetMonths(widgets: IntArray? = null) = store.edit().apply {
        val names = widgets?.map { "month$it" } ?: store.all.keys.filter { it.startsWith("month") }
        names.forEach(::remove)
    }.apply()

    private companion object {
        /** The widgets' own thread and the screen both write looks. */
        val LOOKS = Any()
        const val PHONE = "phone"
        const val PAGES = "pages"
    }
}
