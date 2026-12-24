package com.bugwhisperer.nepalpatro.widget

import android.content.res.AssetManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.ColorMatrix
import android.graphics.ColorMatrixColorFilter
import android.graphics.LinearGradient
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffColorFilter
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import android.graphics.text.LineBreaker
import android.text.Layout
import android.text.SpannableString
import android.text.Spanned
import android.text.StaticLayout
import android.text.TextPaint
import android.text.TextUtils
import android.text.style.MetricAffectingSpan
import android.util.LruCache

/** The website's colours, from styles.css. */
class Palette(val dark: Boolean) {
    val paper = if (dark) 0xFF191A2B.toInt() else 0xFFFFFFFF.toInt()
    val band = if (dark) 0xFF222540.toInt() else 0xFFE9EEF7.toInt()
    val ink = if (dark) 0xFFF0EADF.toInt() else 0xFF2A2433.toInt()
    val quiet = if (dark) 0xFFBDB7C8.toInt() else 0xFF5F5868.toInt()
    val faint = if (dark) 0xFFA49EB2.toInt() else 0xFF74697F.toInt()
    val red = if (dark) 0xFFF28C7A.toInt() else 0xFFB8372C.toInt()
    val rule = if (dark) 0xFF3D4061.toInt() else 0xFFC9CFDD.toInt()
    val field = if (dark) 0xFF8A88A8.toInt() else 0xFF857D91.toInt()
    val pen = 0xFFC9472F.toInt()
}

/** Fonts and paintings, shared by all widgets. */
class Art(private val assets: AssetManager) {
    val display: Typeface = Typeface.createFromAsset(assets, "fonts/Gotu-Regular.ttf")
    val body: Typeface = Typeface.createFromAsset(assets, "fonts/Hind-Regular.ttf")
    val bold: Typeface = Typeface.createFromAsset(assets, "fonts/Hind-SemiBold.ttf")

    private val pictures = object : LruCache<String, Bitmap>(12_000_000) {
        override fun sizeOf(key: String, value: Bitmap) = value.byteCount
    }

    fun picture(name: String): Bitmap? = pictures[name] ?: runCatching {
        assets.open("web/art/$name.webp").use(BitmapFactory::decodeStream)
    }.getOrNull()?.also { pictures.put(name, it) }

    companion object {
        @Volatile private var loaded: Art? = null
        fun load(assets: AssetManager): Art = loaded ?: synchronized(this) { loaded ?: Art(assets).also { loaded = it } }
        fun release() { loaded?.pictures?.evictAll() }
    }
}

/** Hind draws Nepali digits as Latin ones, so they come from Gotu, as on the website. */
private class DigitSpan(private val face: Typeface) : MetricAffectingSpan() {
    override fun updateMeasureState(paint: TextPaint) { paint.typeface = face }
    override fun updateDrawState(paint: TextPaint) { paint.typeface = face }
}

enum class Align { LEFT, CENTER, RIGHT }

/** A pen for one widget. Every length is in dp; the canvas is already scaled. */
class Ink(val canvas: Canvas, val w: Float, val h: Float, val colors: Palette, val art: Art) {
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG)

    private fun fill(color: Int) = paint.apply { reset(); isAntiAlias = true; isFilterBitmap = true; this.color = color; style = Paint.Style.FILL }
    private fun pen(color: Int, width: Float) = fill(color).apply { style = Paint.Style.STROKE; strokeWidth = width; strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND }

    /** Corners a little uneven, as if the paper was cut by hand. */
    fun paper(color: Int = colors.paper, draw: Ink.() -> Unit) {
        val r = minOf(24f, minOf(w, h) * 0.26f)
        val cut = Path().apply {
            addRoundRect(RectF(0.5f, 0.5f, w - 0.5f, h - 0.5f), floatArrayOf(r, r * .9f, r * 1.12f, r, r * .92f, r * 1.1f, r * 1.05f, r * .94f), Path.Direction.CW)
        }
        val save = canvas.save()
        canvas.clipPath(cut)
        canvas.drawColor(color)
        draw()
        canvas.restoreToCount(save)
        canvas.drawPath(cut, pen(colors.rule, 1f))
    }

    // Text

    private fun layout(text: String, size: Float, color: Int, face: Typeface, width: Float, lines: Int, align: Align): StaticLayout {
        val pen = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply { textSize = size; this.color = color; typeface = face }
        val shown = SpannableString(text)
        if (face !== art.display) {
            Regex("[०-९]+").findAll(text).forEach { shown.setSpan(DigitSpan(art.display), it.range.first, it.range.last + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE) }
        }
        return StaticLayout.Builder.obtain(shown, 0, shown.length, pen, maxOf(1, Math.ceil(width.toDouble()).toInt()))
            .setIncludePad(false)
            .setMaxLines(lines)
            .setEllipsize(TextUtils.TruncateAt.END)
            .apply { if (lines > 1) setBreakStrategy(LineBreaker.BREAK_STRATEGY_BALANCED) else setBreakStrategy(LineBreaker.BREAK_STRATEGY_SIMPLE) }
            .setHyphenationFrequency(Layout.HYPHENATION_FREQUENCY_NONE)
            .setLineSpacing(0f, if (face === art.display) 0.86f else 0.95f)
            .setAlignment(when (align) { Align.LEFT -> Layout.Alignment.ALIGN_NORMAL; Align.CENTER -> Layout.Alignment.ALIGN_CENTER; Align.RIGHT -> Layout.Alignment.ALIGN_OPPOSITE })
            .build()
    }

    private fun fits(layout: StaticLayout, text: String) =
        layout.getEllipsisCount(layout.lineCount - 1) == 0 && layout.getLineEnd(layout.lineCount - 1) >= text.trimEnd().length

    /** Shrinks the text down to `least` before it cuts it off. */
    private fun fitted(text: String, size: Float, color: Int, face: Typeface, width: Float, lines: Int, least: Float, align: Align): StaticLayout {
        var at = size
        while (true) {
            val made = layout(text, at, color, face, width, lines, align)
            if (at <= least || fits(made, text)) return made
            at = maxOf(least, at - 0.5f)
        }
    }

    fun text(text: String, x: Float, y: Float, size: Float, color: Int = colors.ink, face: Typeface = art.body, width: Float = w - x, lines: Int = 1, least: Float = size * 0.8f, align: Align = Align.LEFT): Float {
        if (text.isEmpty() || width < 4f) return 0f
        val made = fitted(text, size, color, face, width, lines, least, align)
        val left = when (align) { Align.LEFT -> x; Align.CENTER -> x - width / 2; Align.RIGHT -> x - width }
        canvas.save()
        canvas.translate(left, y)
        made.draw(canvas)
        canvas.restore()
        return made.height.toFloat()
    }

    fun height(text: String, size: Float, face: Typeface = art.body, width: Float, lines: Int = 1, least: Float = size * 0.8f): Float =
        if (text.isEmpty()) 0f else fitted(text, size, 0, face, width, lines, least, Align.LEFT).height.toFloat()

    /** Draws a number by the edges of its shape, so it lines up exactly. Returns its box. */
    fun number(text: String, x: Float, y: Float, tall: Float, color: Int, align: Align = Align.LEFT, maxWidth: Float = Float.MAX_VALUE): RectF {
        val pen = fill(color).apply { typeface = art.display; textSize = 100f }
        val box = Rect()
        // Every digit is as tall as the tallest, so the date does not jump from day to day.
        pen.getTextBounds(if (text.any { it > '9' }) "०१२३४५६७८९" else "0123456789", 0, 10, box)
        val scale = minOf(tall / box.height(), maxWidth / maxOf(1f, pen.measureText(text)))
        val top = box.top * scale
        pen.textSize = 100f * scale
        val own = Rect()
        pen.getTextBounds(text, 0, text.length, own)
        val left = when (align) { Align.LEFT -> x; Align.CENTER -> x - own.width() / 2f; Align.RIGHT -> x - own.width() } - own.left
        canvas.drawText(text, left, y - top, pen)
        return RectF(left + own.left, y, left + own.right, y + box.height() * scale)
    }

    // Pen marks, from art/pen-ring.svg and art/pen-line.svg

    private fun mark(path: Path, box: RectF, wide: Float, high: Float, width: Float) {
        path.transform(Matrix().apply { setScale(box.width() / wide, box.height() / high); postTranslate(box.left, box.top) })
        canvas.drawPath(path, pen(colors.pen, width))
    }

    fun ring(box: RectF, width: Float = 2.2f) = mark(Path().apply {
        moveTo(64f, 7f); cubicTo(34f, 3f, 8f, 20f, 7f, 49f); rCubicTo(-1f, 30f, 25f, 45f, 54f, 44f); rCubicTo(31f, -1f, 53f, -19f, 52f, -46f); cubicTo(112f, 19f, 86f, 4f, 50f, 11f)
    }, box, 120f, 100f, width)

    fun line(x: Float, y: Float, long: Float, width: Float = 2f) = mark(Path().apply {
        moveTo(1f, 5f); cubicTo(18f, 2f, 34f, 6f, 52f, 3.6f); cubicTo(70f, 1.2f, 84f, 3f, 99f, 4.6f)
    }, RectF(x, y, x + long, y + 5f), 100f, 8f, width)

    fun rule(x: Float, y: Float, long: Float) = canvas.drawLine(x, y, x + long, y, pen(colors.rule, 1f))

    fun arrow(cx: Float, cy: Float, forward: Boolean, size: Float = 20f) {
        val path = Path().apply { moveTo(9.5f, 5f); rCubicTo(2.5f, 2.5f, 4.8f, 4.6f, 6.5f, 7f); rCubicTo(-2f, 2.2f, -4.3f, 4.4f, -6.7f, 7f) }
        path.transform(Matrix().apply { if (!forward) { setScale(-1f, 1f); postTranslate(24f, 0f) }; postScale(size / 24, size / 24); postTranslate(cx - size / 2, cy - size / 2) })
        canvas.drawPath(path, pen(colors.ink, 1.8f))
    }

    fun refresh(cx: Float, cy: Float, size: Float = 18f) {
        val path = Path().apply {
            moveTo(19.6f, 13.4f); cubicTo(18.6f, 17.6f, 15.4f, 20f, 11.6f, 19.8f); cubicTo(7.2f, 19.4f, 4.2f, 16f, 4.4f, 11.8f); cubicTo(4.8f, 7.4f, 8.2f, 4.4f, 12.4f, 4.5f); cubicTo(15f, 4.7f, 17f, 5.8f, 18.8f, 8f)
            moveTo(19.4f, 3.6f); rLineTo(-.3f, 4.8f); rLineTo(-4.9f, -.2f)
        }
        path.transform(Matrix().apply { setScale(size / 24, size / 24); postTranslate(cx - size / 2, cy - size / 2) })
        canvas.drawPath(path, pen(colors.quiet, 1.7f))
    }

    // Pictures

    /** Fills the box, keeping the given part of the picture when it has to be cut. */
    fun painting(name: String, box: RectF, fx: Float = 0.5f, fy: Float = 1f, alpha: Int = 255) {
        val picture = art.picture(name) ?: return
        val scale = maxOf(box.width() / picture.width, box.height() / picture.height)
        val left = box.left - (picture.width * scale - box.width()) * fx
        val top = box.top - (picture.height * scale - box.height()) * fy
        canvas.save()
        canvas.clipRect(box)
        canvas.drawBitmap(picture, null, RectF(left, top, left + picture.width * scale, top + picture.height * scale), fill(-1).apply { this.alpha = alpha })
        canvas.restore()
    }

    /** A small drawing, whole. In the dark it gets a pale edge, as on the website, so its ink lines still show. */
    fun drawing(name: String, box: RectF, grey: Boolean = false) {
        val picture = art.picture(name) ?: return
        val scale = minOf(box.width() / picture.width, box.height() / picture.height)
        val wide = picture.width * scale
        val high = picture.height * scale
        val spot = RectF(box.centerX() - wide / 2, box.centerY() - high / 2, box.centerX() + wide / 2, box.centerY() + high / 2)
        if (colors.dark) {
            val edge = fill(-1).apply { colorFilter = PorterDuffColorFilter(0xFFF0EADF.toInt(), PorterDuff.Mode.SRC_IN); alpha = 150 }
            for (i in 0 until 8) {
                val angle = Math.PI * i / 4
                canvas.drawBitmap(picture, null, RectF(spot).apply { offset((Math.cos(angle) * 1.1).toFloat(), (Math.sin(angle) * 1.1).toFloat()) }, edge)
            }
        }
        canvas.drawBitmap(picture, null, spot, fill(-1).apply { if (grey) colorFilter = ColorMatrixColorFilter(ColorMatrix().apply { setSaturation(0.08f) }) })
    }

    /** Fades the paper over a painting so that words on top stay readable. */
    fun veil(from: Float, to: Float, vertical: Boolean = false, color: Int = colors.paper) {
        val clear = color and 0x00FFFFFF
        val shade = if (vertical) LinearGradient(0f, from, 0f, to, color, clear, Shader.TileMode.CLAMP) else LinearGradient(from, 0f, to, 0f, color, clear, Shader.TileMode.CLAMP)
        canvas.drawRect(0f, 0f, w, h, fill(color).apply { shader = shade })
    }

    fun shape(path: Path, color: Int, line: Int? = null, width: Float = 1.6f) {
        canvas.drawPath(path, fill(color))
        if (line != null) canvas.drawPath(path, pen(line, width))
    }

    fun stroke(path: Path, color: Int, width: Float, dash: FloatArray? = null) {
        canvas.drawPath(path, pen(color, width).apply { if (dash != null) pathEffect = android.graphics.DashPathEffect(dash, 0f) })
    }

    fun glow(cx: Float, cy: Float, r: Float, color: Int) {
        canvas.drawCircle(cx, cy, r, fill(color).apply { shader = android.graphics.RadialGradient(cx, cy, r, color, color and 0x00FFFFFF, Shader.TileMode.CLAMP) })
    }

    fun dot(cx: Float, cy: Float, r: Float, color: Int) = canvas.drawCircle(cx, cy, r, fill(color))
}
