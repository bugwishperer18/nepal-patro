package com.bugwhisperer.nepalpatro

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.content.res.ColorStateList
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.view.WindowInsets
import android.widget.Button
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.RadioButton
import android.widget.RadioGroup
import android.widget.ScrollView
import android.widget.TextView
import com.bugwhisperer.nepalpatro.widget.Art
import com.bugwhisperer.nepalpatro.widget.Face
import com.bugwhisperer.nepalpatro.widget.Palette
import com.bugwhisperer.nepalpatro.widget.Widgets
import com.bugwhisperer.nepalpatro.widget.render

/** Shows every widget as it looks right now, with a button to put it on the home screen. */
class WidgetsActivity : Activity() {
    private var showPlaced: () -> Unit = {}

    private class Item(val face: Face, val name: Words, val about: Words, val w: Int, val h: Int)

    private val items = listOf(
        Item(Face.TODAY, Words("Today", "आज"), Words("The month's painting with today's date, tithi and festival.", "महिनाको चित्रसँग आजको मिति, तिथि र चाडपर्व।"), 320, 160),
        Item(Face.MONTH, Words("Month", "महिना"), Words("The whole month. Turn the pages without opening the app.", "पूरा महिना। एप नखोली महिना पल्टाउनुहोस्।"), 320, 340),
        Item(Face.FESTIVAL, Words("Next festival", "आउँदो चाडपर्व"), Words("In the last week, one more marigold opens each day.", "अन्तिम साता हरेक दिन एउटा सयपत्री फुल्छ।"), 160, 160),
        Item(Face.SKY, Words("Sun and moon", "घाम र जून"), Words("The sun moves every hour, and the land below changes every day.", "घाम हरेक घण्टा सर्छ, र तलको दृश्य हरेक दिन फेरिन्छ।"), 320, 160),
        Item(Face.PRICES, Words("Prices", "मूल्य"), Words("Dollar, gold, silver and fuel, each with its own date.", "डलर, सुन, चाँदी र इन्धन, आ-आफ्नो मितिसहित।"), 320, 190),
        Item(Face.DATE, Words("Date", "मिति"), Words("Just the date. It fits in a single square.", "मिति मात्र। एउटै कोठामा अट्छ।"), 96, 96)
    )

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        val density = resources.displayMetrics.density
        fun dp(value: Int) = (value * density).toInt()
        val settings = Settings(this)
        val say = Speech(settings.nepali)
        val night = resources.configuration.uiMode and android.content.res.Configuration.UI_MODE_NIGHT_MASK == android.content.res.Configuration.UI_MODE_NIGHT_YES
        val dark = settings.theme?.let { it == "dark" } ?: night
        val colors = Palette(dark)
        val art = Art.load(assets)

        val list = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(24), dp(20), dp(40))
        }
        fun words(text: String, size: Float, color: Int, face: android.graphics.Typeface, top: Int = 0) = TextView(this).apply {
            this.text = text
            textSize = size
            setTextColor(color)
            typeface = face
            includeFontPadding = false
            // Both fonts leave a lot of room around their lines.
            setLineSpacing(0f, if (face === art.display) 0.8f else 0.92f)
            list.addView(this, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(top) })
        }

        val title = words(say("Widgets for your home screen", "होम स्क्रिनका विजेट"), 28f, colors.ink, art.display)
        if (Build.VERSION.SDK_INT >= 28) title.isAccessibilityHeading = true
        words(say("Stretch any of them after you add it, and it fills the space. They update every hour. To save battery, your phone may do it a little later.",
            "राखेपछि तन्काएर ठूलो वा सानो बनाउनुहोस्। विजेट हरेक घण्टा अद्यावधिक हुन्छ। ब्याट्री जोगाउन फोनले केही ढिलो गर्न सक्छ।"), 16f, colors.quiet, art.body, 8)

        val looks = listOf(null to say("Same as phone", "फोनजस्तै"), "light" to say("Light", "लाइट"), "dark" to say("Dark", "डार्क"))
        // A tap on the button that is already picked counts too: it keeps that look when the pages change theirs.
        fun chooser(now: String?, about: String?, pick: (String?) -> Unit) = RadioGroup(this).apply {
            orientation = LinearLayout.HORIZONTAL
            for ((look, name) in looks) {
                val button = RadioButton(context).apply {
                    id = View.generateViewId()
                    text = name
                    if (about != null) contentDescription = "$about, $name"
                    textSize = 16f
                    typeface = art.body
                    setTextColor(colors.ink)
                    buttonTintList = ColorStateList.valueOf(colors.ink)
                    minHeight = dp(48)
                    isSaveEnabled = false
                    setOnClickListener { pick(look) }
                }
                addView(button, RadioGroup.LayoutParams(0, WRAP_CONTENT, if (look == null) 1.6f else 1f))
                if (look == now) check(button.id)
            }
        }
        val lookTitle = words(say("Colour of the next widget", "अर्को विजेटको रङ"), 22f, colors.ink, art.display, 28)
        if (Build.VERSION.SDK_INT >= 28) lookTitle.isAccessibilityHeading = true
        words(say("Pick one before you add a widget. The ones you already have keep theirs, and you can change them at the end of this page.",
            "विजेट राख्नुअघि छान्नुहोस्। राखिसकेका विजेटको रङ फेरिँदैन। तिनको रङ यही पृष्ठको अन्त्यमा फेर्न सकिन्छ।"), 16f, colors.quiet, art.body, 2)
        var redrawPictures = {}
        list.addView(chooser(settings.nextLook, null) { look ->
            settings.saveNextLook(look, Widgets.all(this))
            redrawPictures()
        }, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(6) })

        val manager = getSystemService(AppWidgetManager::class.java)
        val canPin = manager?.isRequestPinAppWidgetSupported == true
        val pictures = mutableListOf<Pair<Item, ImageView>>()
        for (item in items) {
            val name = words(say(item.name), 22f, colors.ink, art.display, 36)
            if (Build.VERSION.SDK_INT >= 28) name.isAccessibilityHeading = true
            words(say(item.about), 16f, colors.quiet, art.body, 2)
            val screen = resources.configuration.screenWidthDp - 40
            val shrink = minOf(1f, screen / item.w.toFloat())
            val picture = ImageView(this).apply { importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO }
            list.addView(picture, LinearLayout.LayoutParams(dp((item.w * shrink).toInt()), dp((item.h * shrink).toInt())).apply { topMargin = dp(14) })
            pictures += item to picture
            if (canPin) {
                list.addView(Button(this).apply {
                    text = say("Add", "राख्नुहोस्")
                    contentDescription = "$text, ${say(item.name)}"
                    isAllCaps = false
                    textSize = 16f
                    typeface = art.bold
                    setTextColor(colors.paper)
                    stateListAnimator = null
                    minWidth = dp(120)
                    minHeight = dp(48)
                    val shape = GradientDrawable().apply {
                        setColor(colors.ink)
                        cornerRadii = floatArrayOf(9f, 12f, 13f, 8f, 8f, 13f, 12f, 9f).map { it * density }.toFloatArray()
                    }
                    background = RippleDrawable(ColorStateList.valueOf(0x40C9472F), shape, null)
                    setOnClickListener {
                        // Without this the system's window shows the light picture even when a dark widget is on its way.
                        val shown = runCatching { Widgets.preview(applicationContext, item.face, item.w, item.h) }.getOrNull()
                        val extras = shown?.let { Bundle().apply { putParcelable(AppWidgetManager.EXTRA_APPWIDGET_PREVIEW, it) } }
                        manager!!.requestPinAppWidget(ComponentName(this@WidgetsActivity, Widgets.classes.getValue(item.face)), extras, null)
                    }
                }, LinearLayout.LayoutParams(WRAP_CONTENT, dp(48)).apply { topMargin = dp(14); gravity = Gravity.START })
            }
        }
        if (!canPin) words(say("To add one, press and hold an empty part of your home screen, choose Widgets, then find Nepal Patro.", "राख्न होम स्क्रिनको खाली ठाउँ थिचिराख्नुहोस्, विजेट छान्नुहोस् र नेपाली पात्रो खोज्नुहोस्।"), 16f, colors.ink, art.body, 32)

        val placed = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        list.addView(placed, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
        val app = applicationContext
        showPlaced = {
            placed.removeAllViews()
            settings.keepLooks(Widgets.all(this))
            fun line(text: String, size: Float, face: android.graphics.Typeface, top: Int) = TextView(this).apply {
                this.text = text
                textSize = size
                setTextColor(colors.ink)
                typeface = face
                includeFontPadding = false
                if (Build.VERSION.SDK_INT >= 28) isAccessibilityHeading = true
                placed.addView(this, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(top) })
            }
            for (item in items) {
                val ids = Widgets.ids(this, item.face).sorted()
                ids.forEachIndexed { index, id ->
                    if (placed.childCount == 0) line(say("On your home screen", "होम स्क्रिनमा राखिएका"), 22f, art.display, 44)
                    val name = say(item.name) + if (ids.size > 1) " ${say.digits(index + 1)}" else ""
                    // Hind draws Nepali digits as Latin ones, and Gotu does not.
                    line(name, 18f, art.display, 16)
                    placed.addView(chooser(settings.look(id), name) { look ->
                        settings.saveLook(id, look)
                        Widgets.worker.execute { runCatching { Widgets.redraw(app, intArrayOf(id)) } }
                    }, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
                }
            }
        }

        val scroll = ScrollView(this).apply {
            setBackgroundColor(colors.paper)
            clipToPadding = false
            addView(list)
            setOnApplyWindowInsetsListener { view, insets ->
                if (Build.VERSION.SDK_INT >= 30) {
                    val bars = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
                    view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
                }
                insets
            }
        }
        setContentView(scroll)
        window.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(colors.paper))
        @Suppress("DEPRECATION")
        window.statusBarColor = colors.paper
        if (Build.VERSION.SDK_INT >= 30) {
            val light = android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
            window.insetsController?.setSystemBarsAppearance(if (dark) 0 else light, light)
        }

        fun draw() = Widgets.worker.execute {
            val scene = Widgets.scene(app)
            val darkWidgets = Settings(app).nextLook?.let { it == "dark" } ?: night
            for ((item, view) in pictures) {
                val made = runCatching { render(item.face, scene, art, darkWidgets, item.w.toFloat(), item.h.toFloat(), density) }.getOrNull() ?: continue
                runOnUiThread { view.setImageBitmap(made) }
            }
            Art.release()
        }
        draw()
        redrawPictures = { draw() }
    }

    /** Runs again after the system's window closes, when a new widget may have come. */
    override fun onResume() {
        super.onResume()
        showPlaced()
    }
}
