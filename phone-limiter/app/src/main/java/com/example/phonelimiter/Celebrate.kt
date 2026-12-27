package com.example.phonelimiter

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.TextView
import java.time.LocalDate
import kotlin.math.cos
import kotlin.math.sin
import kotlin.random.Random

/** Fireworks ("crackers") once a day when all habits, or all priorities, are done. */
object Celebrate {
    private fun sp(c: Context) = c.getSharedPreferences("celebrate", Context.MODE_PRIVATE)

    fun allHabitsDone(c: Context): Boolean {
        val names = (0 until Habits.count(c)).filter { Habits.name(c, it).isNotBlank() }
        return names.isNotEmpty() && names.all { Habits.doneToday(c, it) }
    }
    fun allPrioritiesDone(c: Context): Boolean =
        (0 until Prefs.taskCount(c)).any { Prefs.taskText(c, it).isNotBlank() } && Prefs.pendingTasks(c).isEmpty()

    /** Shows fireworks on [layer] if something was just completed for the first time today. */
    fun check(c: Context, layer: FrameLayout?): Boolean {
        layer ?: return false
        val t = LocalDate.now().toString()
        val msgs = mutableListOf<String>()
        if (allHabitsDone(c) && sp(c).getString("habits", "") != t) { sp(c).edit().putString("habits", t).apply(); msgs += "All habits done!" }
        if (allPrioritiesDone(c) && sp(c).getString("prios", "") != t) { sp(c).edit().putString("prios", t).apply(); msgs += "All priorities done!" }
        if (msgs.isNotEmpty()) show(c, layer, "🎉 " + msgs.joinToString("\n🎉 "))
        return msgs.isNotEmpty()
    }

    fun habitProgress(c: Context): Pair<Int, Int> {
        val idx = (0 until Habits.count(c)).filter { Habits.name(c, it).isNotBlank() }
        return idx.count { Habits.doneToday(c, it) } to idx.size
    }
    fun priorityProgress(c: Context): Pair<Int, Int> {
        val idx = (0 until Prefs.taskCount(c)).filter { Prefs.taskText(c, it).isNotBlank() }
        return idx.count { Prefs.taskDone(c, it) } to idx.size
    }

    /** One item ticked: a small burst and "3/17 habits done". The big show takes over when everything is done. */
    fun tick(c: Context, layer: FrameLayout?, habits: Boolean) {
        layer ?: return
        if (check(c, layer)) return
        val (done, total) = if (habits) habitProgress(c) else priorityProgress(c)
        if (total == 0) return
        val what = if (habits) "daily habit" else "priorit"
        val noun = if (habits) (if (total == 1) what else "${what}s") else (if (total == 1) "${what}y" else "${what}ies")
        layer.findViewWithTag<View>("smallFx")?.let { layer.removeView(it) }
        layer.findViewWithTag<View>("smallLabel")?.let { layer.removeView(it) }
        val fw = Fireworks(c, bursts = 2).apply { tag = "smallFx" }
        val d = c.resources.displayMetrics.density
        val label = TextView(c).apply {
            tag = "smallLabel"
            text = "✨ $done/$total $noun done"; textSize = 18f; setTextColor(Color.WHITE); gravity = Gravity.CENTER
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setPadding((18 * d).toInt(), (10 * d).toInt(), (18 * d).toInt(), (10 * d).toInt())
            background = android.graphics.drawable.GradientDrawable().apply { setColor(0xCC222233.toInt()); cornerRadius = 40 * d }
        }
        val full = ViewGroup.LayoutParams.MATCH_PARENT; val wrap = ViewGroup.LayoutParams.WRAP_CONTENT
        layer.addView(fw, FrameLayout.LayoutParams(full, full))
        layer.addView(label, FrameLayout.LayoutParams(wrap, wrap, Gravity.CENTER_HORIZONTAL or Gravity.TOP).apply { topMargin = (90 * d).toInt() })
        runCatching {
            (c.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as android.os.VibratorManager).defaultVibrator
                .vibrate(android.os.VibrationEffect.createOneShot(30, android.os.VibrationEffect.DEFAULT_AMPLITUDE))
        }
        layer.postDelayed({ layer.removeView(fw); layer.removeView(label) }, 2_000L)
    }

    fun show(c: Context, layer: FrameLayout, message: String) {
        val fw = Fireworks(c)
        val label = TextView(c).apply {
            text = message; textSize = 26f; setTextColor(Color.WHITE); gravity = Gravity.CENTER
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setShadowLayer(12f, 0f, 0f, Color.BLACK)
        }
        val full = ViewGroup.LayoutParams.MATCH_PARENT
        layer.addView(fw, FrameLayout.LayoutParams(full, full))
        layer.addView(label, FrameLayout.LayoutParams(full, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER))
        runCatching {
            (c.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as android.os.VibratorManager).defaultVibrator
                .vibrate(android.os.VibrationEffect.createWaveform(longArrayOf(0, 40, 120, 40, 200, 60), -1))
        }
        layer.postDelayed({ layer.removeView(fw); layer.removeView(label) }, 4_000L)
    }

    /** Simple particle fireworks: bursts of coloured sparks that fall and fade. */
    private class Fireworks(c: Context, private val bursts: Int = 11) : View(c) {
        private class Spark(var x: Float, var y: Float, var vx: Float, var vy: Float, val color: Int, var life: Float)
        private val sparks = mutableListOf<Spark>()
        private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        private val colors = intArrayOf(0xFFFFD54F.toInt(), 0xFFFF7043.toInt(), 0xFF4FC3F7.toInt(),
            0xFF81C784.toInt(), 0xFFBA68C8.toInt(), 0xFFFF5C8A.toInt(), Color.WHITE)
        private var frame = 0
        private val r = resources.displayMetrics.density * 3f

        init { isClickable = false }

        private fun burst() {
            if (width == 0) return
            val cx = width * (0.15f + Random.nextFloat() * 0.7f)
            val cy = height * (0.15f + Random.nextFloat() * 0.45f)
            val col = colors.random()
            repeat(if (bursts <= 3) 32 else 48) {
                val a = Random.nextFloat() * 6.283f
                val sp = (4f + Random.nextFloat() * 9f) * resources.displayMetrics.density
                sparks += Spark(cx, cy, cos(a) * sp, sin(a) * sp, if (Random.nextInt(4) == 0) Color.WHITE else col, 1f)
            }
        }

        override fun onDraw(canvas: Canvas) {
            if (frame % 14 == 0 && frame < 14 * bursts) burst()
            frame++
            val g = 0.25f * resources.displayMetrics.density
            val it = sparks.iterator()
            while (it.hasNext()) {
                val s = it.next()
                s.x += s.vx; s.y += s.vy; s.vy += g; s.vx *= 0.97f; s.vy *= 0.97f; s.life -= 0.012f
                if (s.life <= 0f) { it.remove(); continue }
                paint.color = s.color; paint.alpha = (s.life * 255).toInt()
                canvas.drawCircle(s.x, s.y, r * (0.5f + s.life / 2), paint)
            }
            if (frame < 14 * bursts + 90) postInvalidateOnAnimation()
        }
    }
}
