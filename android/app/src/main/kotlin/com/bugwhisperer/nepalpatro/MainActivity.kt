package com.bugwhisperer.nepalpatro

import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlertDialog
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.ServiceWorkerClient
import android.webkit.ServiceWorkerController
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import android.window.OnBackInvokedDispatcher
import com.bugwhisperer.nepalpatro.widget.Widgets
import java.io.ByteArrayInputStream
import java.io.File
import java.io.IOException

/**
 * The website's own pages, served from inside the app so that they open at once and without a connection.
 * They keep the website's address, so only /api/ goes to the network, for live prices.
 */
class MainActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var frame: FrameLayout
    /** False while a page loads, when its scripts cannot be called yet. */
    private var ready = false
    private var waitingSection: String? = null
    /** On disk, because Android can close the app while the person picks a place for the file. */
    private val waitingFile get() = File(cacheDir, "export.tmp")

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        frame = FrameLayout(this)
        frame.setOnApplyWindowInsetsListener { view, insets ->
            if (Build.VERSION.SDK_INT >= 30) {
                val bars = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout() or WindowInsets.Type.ime())
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
                WindowInsets.CONSUMED
            } else {
                insets
            }
        }
        web = WebView(this)
        frame.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(frame)
        dress(isNight())
        if (Build.VERSION.SDK_INT >= 33) onBackInvokedDispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT) { back() }

        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            setGeolocationEnabled(false)
        }
        // The app replaces the website's own offline copy, and a second one could mix two versions.
        ServiceWorkerController.getInstance().setServiceWorkerClient(object : ServiceWorkerClient() {
            override fun shouldInterceptRequest(request: WebResourceRequest) = missing()
        })
        web.webViewClient = Pages()
        web.addJavascriptInterface(PageBridge(this), "NepalPatroApp")
        if (pagesCannotRun()) {
            askForUpdate()
            return
        }
        if (state == null || web.restoreState(state) == null) web.loadUrl("$SITE/${section(intent)?.let { "#$it" } ?: ""}")
    }

    /** Part of Android draws the pages, and phones that never update it cannot run them. The widgets still work there. */
    private fun pagesCannotRun(): Boolean {
        val version = WebView.getCurrentWebViewPackage()?.versionName?.substringBefore('.')?.toIntOrNull() ?: return false
        return version < OLDEST_WEBVIEW
    }

    private fun askForUpdate() {
        val say = Speech(Settings(this).nepali)
        AlertDialog.Builder(this)
            .setTitle(say("Update Android System WebView", "Android System WebView अद्यावधिक गर्नुहोस्"))
            .setMessage(say("This phone’s version is too old to show Nepal Patro’s pages. Update it in the Play Store, then open Nepal Patro again. The widgets work without it.",
                "यो फोनको संस्करण पुरानो भएकाले नेपाली पात्रोका पृष्ठ खुल्दैनन्। प्ले स्टोरबाट अद्यावधिक गरेर फेरि खोल्नुहोस्। विजेट भने अहिले नै चल्छन्।"))
            .setPositiveButton(say("Open Play Store", "प्ले स्टोर खोल्नुहोस्")) { _, _ -> openLink(Uri.parse("https://play.google.com/store/apps/details?id=com.google.android.webview")); finish() }
            .setNegativeButton(say("See widgets", "विजेट हेर्नुहोस्")) { _, _ -> startActivity(Intent(this, WidgetsActivity::class.java)); finish() }
            .setOnCancelListener { finish() }
            .show()
    }

    private fun isNight() = when (Settings(this).theme) {
        "dark" -> true
        "light" -> false
        else -> resources.configuration.uiMode and android.content.res.Configuration.UI_MODE_NIGHT_MASK == android.content.res.Configuration.UI_MODE_NIGHT_YES
    }

    /** Matches the edges of the screen to the page. */
    @Suppress("DEPRECATION")
    fun dress(night: Boolean) {
        val paper = Color.parseColor(if (night) "#191A2B" else "#FFFFFF")
        frame.setBackgroundColor(paper)
        web.setBackgroundColor(paper)
        window.statusBarColor = paper
        if (Build.VERSION.SDK_INT >= 27) window.navigationBarColor = paper
        if (Build.VERSION.SDK_INT >= 30) {
            val bars = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
            window.insetsController?.setSystemBarsAppearance(if (night) 0 else bars, bars)
        } else {
            var flags = 0
            if (!night) flags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or (if (Build.VERSION.SDK_INT >= 27) View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR else 0)
            window.decorView.systemUiVisibility = flags
        }
    }

    private fun section(intent: Intent?): String? =
        intent?.data?.takeIf { it.scheme == "nepalpatro" && it.host == "open" }?.lastPathSegment?.takeIf { it.matches(Regex("[a-z-]{2,30}")) }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        waitingSection = section(intent) ?: return
        if (ready) openWaitingSection()
    }

    private fun openWaitingSection() {
        val section = waitingSection ?: return
        waitingSection = null
        // An open window would cover the page that was asked for.
        web.evaluateJavascript("$CLOSE_DIALOG; navigateToSection('$section', { instant: true })", null)
    }

    override fun onSaveInstanceState(state: Bundle) {
        super.onSaveInstanceState(state)
        web.saveState(state)
    }

    override fun onResume() {
        super.onResume()
        web.onResume()
        // After a night in the background the page would still show yesterday.
        web.evaluateJavascript("window.nepalPatroCheckDay && nepalPatroCheckDay()", null)
    }

    override fun onPause() {
        web.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        frame.removeView(web)
        web.destroy()
        super.onDestroy()
    }

    /** Android 13 and later call this through the callback set in onCreate, and earlier ones through onBackPressed. */
    private fun back() {
        web.evaluateJavascript(CLOSE_DIALOG) { closed ->
            when {
                closed == "true" -> Unit
                web.canGoBack() -> web.goBack()
                else -> finish()
            }
        }
    }

    @Deprecated("Android 13 and later use the callback")
    @SuppressLint("GestureBackNavigation")
    override fun onBackPressed() = back()

    fun openLink(uri: Uri) {
        if (uri.scheme != "https" && uri.scheme != "http") return
        try {
            startActivity(Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE))
        } catch (_: ActivityNotFoundException) {
        }
    }

    fun saveFile(name: String, text: String, type: String) {
        try {
            waitingFile.writeText(text)
            @Suppress("DEPRECATION")
            startActivityForResult(Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type).putExtra(Intent.EXTRA_TITLE, name), SAVE)
        } catch (_: ActivityNotFoundException) {
            waitingFile.delete()
            sayNotSaved()
        } catch (_: IOException) {
            sayNotSaved()
        }
    }

    @Deprecated("The replacement needs a library")
    override fun onActivityResult(request: Int, result: Int, data: Intent?) {
        if (request != SAVE) return
        val target = data?.data
        if (result == RESULT_OK && target != null) {
            runCatching {
                val text = waitingFile.readBytes()
                contentResolver.openOutputStream(target)!!.use { it.write(text) }
            }.onFailure { sayNotSaved() }
        }
        waitingFile.delete()
    }

    private fun sayNotSaved() {
        val say = Speech(Settings(this).nepali)
        Toast.makeText(this, say("The file could not be saved. Try again.", "फाइल सुरक्षित गर्न सकिएन। फेरि प्रयास गर्नुहोस्।"), Toast.LENGTH_LONG).show()
    }

    private inner class Pages : WebViewClient() {
        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
            val url = request.url
            if (url.scheme != "https" || url.host != HOST) return null
            val path = url.path.orEmpty().trimStart('/').ifEmpty { "index.html" }
            if (path.startsWith("api/")) return null
            return runCatching { WebResourceResponse(TYPES[path.substringAfterLast('.')] ?: "text/plain", "utf-8", assets.open("web/$path")) }.getOrElse { missing() }
        }

        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            val url = request.url
            if (url.host == HOST && url.scheme == "https" && url.path.orEmpty() in listOf("", "/", "/index.html")) return false
            openLink(url)
            return true
        }

        override fun onPageStarted(view: WebView, url: String, icon: Bitmap?) {
            ready = false
        }

        override fun onPageFinished(view: WebView, url: String) {
            view.evaluateJavascript(assets.open("app-extras.js").bufferedReader().use { it.readText() }, null)
            ready = true
            openWaitingSection()
        }

        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
            recreate()
            return true
        }
    }

    companion object {
        const val HOST = "nepal-patro.vercel.app"
        const val SITE = "https://$HOST"
        private const val SAVE = 1
        /** The website uses replaceAll, which came with this version. */
        private const val OLDEST_WEBVIEW = 85
        private const val CLOSE_DIALOG =
            "(() => { const open = ['commandBackdrop', 'modalBackdrop'].find((id) => document.getElementById(id)?.hidden === false); if (!open) return false; (open === 'modalBackdrop' ? closeModal : closeCommandPalette)(); return true; })()"
        private val TYPES = mapOf(
            "html" to "text/html", "css" to "text/css", "js" to "text/javascript", "json" to "application/json", "webmanifest" to "application/manifest+json",
            "svg" to "image/svg+xml", "webp" to "image/webp", "png" to "image/png", "ico" to "image/x-icon", "woff2" to "font/woff2"
        )
        private fun missing() = WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
    }
}

/** What the page may ask of the app. Only the app's own copy of the website is ever loaded, so nothing else can call it. */
class PageBridge(private val activity: MainActivity) {
    @JavascriptInterface
    fun looks(language: String?, theme: String?, dark: Boolean) = activity.runOnUiThread {
        val app = activity.applicationContext
        val changed = Settings(app).save(language, theme)
        activity.dress(dark)
        if (changed) Widgets.worker.execute { runCatching { Widgets.redraw(app) } }
    }

    @JavascriptInterface
    fun widgets() = activity.runOnUiThread { activity.startActivity(Intent(activity, WidgetsActivity::class.java)) }

    @JavascriptInterface
    fun share(text: String, url: String) = activity.runOnUiThread {
        activity.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, "$text\n$url".trim()), null))
    }

    @JavascriptInterface
    fun save(name: String, text: String, type: String) = activity.runOnUiThread { activity.saveFile(name, text, type) }
}
