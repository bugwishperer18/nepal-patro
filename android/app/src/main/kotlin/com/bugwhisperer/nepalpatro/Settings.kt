package com.bugwhisperer.nepalpatro

import android.content.Context

/** The language and theme picked on the website's pages, copied here so that the widgets match. */
class Settings(context: Context) {
    private val store = context.getSharedPreferences("settings", Context.MODE_PRIVATE)

    val nepali get() = store.getString("language", "en") == "ne"
    /** "light" or "dark" once someone has picked one, and null to follow the phone. */
    val theme get() = store.getString("theme", null)
    /** The same for the widgets. They match the pages until someone picks a look for them. */
    val widgetTheme get() = when (val look = store.getString("widgets", null)) {
        null -> theme
        PHONE -> null
        else -> look
    }

    /** Takes "light", "dark" or null, like [widgetTheme]. */
    fun saveWidgetTheme(look: String?) = store.edit().putString("widgets", look ?: PHONE).apply()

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
        const val PHONE = "phone"
    }
}
