package com.example.phonelimiter

import android.app.Activity
import android.app.AlertDialog
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.os.VibrationEffect
import android.os.VibratorManager
import android.text.InputType
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.*
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/** Mahamantra counter: tap the big circle (or a volume key) for each bead. */
class CounterActivity : Activity() {
    private lateinit var bead: TextView
    private lateinit var todayText: TextView
    private lateinit var todayRounds: TextView
    private lateinit var lifeText: TextView
    private lateinit var lifeRounds: TextView
    private lateinit var progress: ProgressBar
    private val brown = Color.parseColor("#8A4B08")

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        val c = this
        val dp = { v: Int -> Ui.dp(c, v) }
        fun t(size: Float, color: Int = Color.WHITE, bold: Boolean = false) =
            Ui.text(c, "", size, color, bold).apply { gravity = Gravity.CENTER }

        val root = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL
            setBackgroundColor(Color.parseColor("#0A0A0A")); setPadding(dp(16), dp(40), dp(16), dp(16))
        }
        // Title with a settings (gear) button on the right
        root.addView(FrameLayout(c).apply {
            addView(t(22f, bold = true).apply { text = "📿 Mahamantra" },
                FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER))
            addView(TextView(c).apply {
                text = "⚙"; textSize = 24f; setTextColor(Color.parseColor("#E0A458")); setPadding(dp(12), 0, dp(4), 0)
                setOnClickListener { showSettings() }
            }, FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.END or Gravity.CENTER_VERTICAL))
        }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        root.addView(t(15f, Ui.MUTED).apply {
            text = "Session date: " + LocalDate.now().format(DateTimeFormatter.ofPattern("d MMM yyyy"))
            setPadding(0, dp(4), 0, dp(8))
        })
        bead = t(88f, bold = true); root.addView(bead)
        todayText = t(22f, Color.parseColor("#CFCFCF"), true); root.addView(todayText)
        todayRounds = t(20f, Color.parseColor("#A0A0A0")); root.addView(todayRounds)
        progress = ProgressBar(c, null, android.R.attr.progressBarStyleHorizontal).apply {
            progressTintList = android.content.res.ColorStateList.valueOf(Color.parseColor("#D9D9D9"))
        }
        root.addView(progress, LinearLayout.LayoutParams(dp(220), dp(10)).apply { topMargin = dp(10); bottomMargin = dp(10) })
        lifeText = t(20f, Color.parseColor("#CFCFCF"), true); root.addView(lifeText)
        lifeRounds = t(18f, Color.parseColor("#A0A0A0")); root.addView(lifeRounds)

        // Long-press to type a number (e.g. carry over counts from another app).
        todayText.setOnLongClickListener { ask("Set today's count", Japa.todayCount(c).toLong()) { Japa.setToday(c, it.toInt()); render() }; true }
        lifeText.setOnLongClickListener { ask("Set lifetime count", Japa.lifetime(c)) { Japa.setLifetime(c, it); render() }; true }

        // Small circle: undo one bead.
        root.addView(TextView(c).apply {
            text = "−1"; gravity = Gravity.CENTER; textSize = 13f; setTextColor(Color.parseColor("#E8C9A0"))
            background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(brown) }
            setOnClickListener { Japa.add(c, -1); render() }
        }, LinearLayout.LayoutParams(dp(44), dp(44)).apply { topMargin = dp(8) })

        // Big circle: the whole lower area counts a bead when tapped.
        val size = (resources.displayMetrics.widthPixels * 0.78).toInt()
        val area = FrameLayout(c).apply { setOnClickListener { tap() } }
        area.addView(View(c).apply {
            background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(brown) }
            isClickable = false
        }, FrameLayout.LayoutParams(size, size, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = dp(10) })
        root.addView(area, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))

        setContentView(root)
        render()
    }

    private fun tap() {
        val before = Japa.todayCount(this)
        val now = Japa.add(this, 1)
        val roundDone = now / Japa.BEADS > before / Japa.BEADS
        if (roundDone) {
            if (Japa.hapticRound(this)) vibrate(450L)
            if (Japa.soundRound(this)) runCatching {
                android.media.ToneGenerator(android.media.AudioManager.STREAM_NOTIFICATION, 90)
                    .startTone(android.media.ToneGenerator.TONE_PROP_ACK, 400)
            }
        } else if (Japa.hapticTap(this)) vibrate(18L)
        if (roundDone) {
            val r = now / Japa.BEADS
            Toast.makeText(this, if (r == Japa.goal(this)) "🎉 $r rounds complete! Hare Krishna 🙏" else "Round $r complete 🙏", Toast.LENGTH_SHORT).show()
            Japa.autoTick(this)
        }
        render()
    }

    private fun render() {
        val count = Japa.todayCount(this); val (inRound, rounds) = Japa.split(count)
        val goal = Japa.goal(this); val life = Japa.lifetime(this)
        bead.text = "$inRound"
        todayText.text = "Today  ${"%,d".format(count)}"
        todayRounds.text = "108 × $rounds  of  $goal rounds"
        progress.max = goal * Japa.BEADS; progress.progress = count.coerceAtMost(goal * Japa.BEADS)
        lifeText.text = "Lifetime  ${"%,d".format(life)}"
        lifeRounds.text = "108 × ${life / Japa.BEADS}"
    }

    /** Counter settings, like Just Counter's: haptics and the end-of-round tone. */
    private fun showSettings() {
        val c = this
        val box = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; setPadding(Ui.dp(c, 20), Ui.dp(c, 8), Ui.dp(c, 20), 0) }
        fun option(title: String, sub: String, key: String, on: Boolean) {
            box.addView(Switch(c).apply {
                text = "$title\n$sub"; isChecked = on; textSize = 15f
                setPadding(0, Ui.dp(c, 12), 0, Ui.dp(c, 12))
                setOnCheckedChangeListener { _, v -> Japa.setOption(c, key, v) }
            })
        }
        option("Regular haptic feedback", "Vibrate on every tap", "hapticTap", Japa.hapticTap(c))
        option("Long haptic feedback", "Long vibration at the end of each round", "hapticRound", Japa.hapticRound(c))
        option("Sound alert", "A tone at the end of each round", "soundRound", Japa.soundRound(c))
        AlertDialog.Builder(c).setTitle("Counter settings").setView(box).setPositiveButton("Done", null).show()
    }

    private fun vibrate(ms: Long) = runCatching {
        (getSystemService(VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            .vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE))
    }

    private fun ask(title: String, current: Long, onSet: (Long) -> Unit) {
        val input = EditText(this).apply { inputType = InputType.TYPE_CLASS_NUMBER; setText(current.toString()); selectAll() }
        AlertDialog.Builder(this).setTitle(title).setView(input)
            .setPositiveButton("Save") { _, _ -> input.text.toString().toLongOrNull()?.let(onSet) }
            .setNegativeButton("Cancel", null).show()
    }

    // Volume keys count too, so you can chant without looking at the screen.
    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        if (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN) { tap(); return true }
        return super.onKeyDown(keyCode, event)
    }

    override fun onResume() { super.onResume(); Japa.counting = true; Japa.ownScreensOpen++ }
    override fun onPause() { Japa.counting = false; Japa.ownScreensOpen = (Japa.ownScreensOpen - 1).coerceAtLeast(0); UsageService.refresh(this); super.onPause() }
}
