package com.example.phonelimiter

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.*
import java.time.LocalDate

/** Study / focus timer screen: set up a session, watch the countdown, see your focus stats. */
class FocusActivity : Activity() {
    private val ui = Handler(Looper.getMainLooper())
    private lateinit var root: LinearLayout
    private var ticker: Runnable? = null

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(Ui.dp(this@FocusActivity, 20), Ui.dp(this@FocusActivity, 28), Ui.dp(this@FocusActivity, 20), Ui.dp(this@FocusActivity, 40))
        }
        setContentView(ScrollView(this).apply { setBackgroundColor(Ui.BG); addView(root) })
        window.statusBarColor = Ui.BG
    }

    override fun onResume() { super.onResume(); Japa.ownScreensOpen++; render() }
    override fun onPause() {
        Japa.ownScreensOpen = (Japa.ownScreensOpen - 1).coerceAtLeast(0)
        ticker?.let { ui.removeCallbacks(it) }; super.onPause()
    }

    private fun render() {
        ticker?.let { ui.removeCallbacks(it) }; ticker = null
        root.removeAllViews()
        val c = this
        Focus.blocking(c) // finishes a session that ended while away
        root.addView(Ui.text(c, "🎯 Focus timer", 28f, bold = true))
        root.addView(Ui.text(c, "Study without distractions. Other apps are blocked during focus time.", 14f, Ui.MUTED))
        if (Focus.running(c)) running() else setup()
        stats()
    }

    // ---------- countdown ----------
    private fun running() {
        val c = this
        val ring = Ring(c)
        val clock = Ui.text(c, "", 54f, bold = true).apply { gravity = Gravity.CENTER }
        val phaseText = Ui.text(c, "", 17f, Ui.MUTED).apply { gravity = Gravity.CENTER }
        val box = FrameLayout(c).apply {
            addView(ring, FrameLayout.LayoutParams(Ui.dp(c, 260), Ui.dp(c, 260), Gravity.CENTER))
            addView(LinearLayout(c).apply {
                orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER
                addView(clock); addView(phaseText)
            }, FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER))
        }
        root.addView(box, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Ui.dp(c, 290)).apply { topMargin = Ui.dp(c, 16) })
        if (Focus.runSubject(c).isNotBlank())
            root.addView(Ui.text(c, "📖 ${Focus.runSubject(c)}", 18f).apply { gravity = Gravity.CENTER })

        val apps = Focus.allowed(c).filter { packageManager.getLaunchIntentForPackage(it) != null }
        apps.forEach { pkg ->
            root.addView(Ui.button(c, "Open ${Restriction.appLabel(c, pkg)}", Color.parseColor("#263449")).apply {
                setOnClickListener { packageManager.getLaunchIntentForPackage(pkg)?.let { startActivity(it) } }
            })
        }
        root.addView(Ui.button(c, "Give up", Color.parseColor("#5A2330")).apply {
            setOnClickListener {
                android.app.AlertDialog.Builder(c).setTitle("Give up this session?")
                    .setMessage("Stay with it — you're doing great. If you stop now, only the minutes you've focused are saved.")
                    .setPositiveButton("Keep focusing", null)
                    .setNegativeButton("Give up") { _, _ ->
                        val m = Focus.finish(c, completed = false)
                        Toast.makeText(c, "Saved $m min of focus", Toast.LENGTH_SHORT).show(); render()
                    }.show()
            }
        })

        val total = Focus.totalRounds(c)
        val t = object : Runnable {
            override fun run() {
                val p = Focus.phase(c)
                if (p == null || p.kind == Focus.Kind.DONE) {
                    if (p != null) {
                        val m = Focus.finish(c, completed = true)
                        Celebrate.show(c, window.decorView as FrameLayout, "🎉 Session complete!\n$m minutes focused")
                    }
                    ui.postDelayed({ render() }, 300); return
                }
                clock.text = Focus.clock(p.leftMs)
                val len = (if (p.kind == Focus.Kind.FOCUS) Focus.focusMin(c) else Focus.breakMin(c)) * 60_000f
                ring.progress = 1f - p.leftMs / len
                ring.color = if (p.kind == Focus.Kind.FOCUS) Ui.ACCENT else Color.parseColor("#7FD1B9")
                phaseText.text = (if (p.kind == Focus.Kind.FOCUS) "Focus" else "☕ Break") + if (total > 1) " · round ${p.round} of $total" else ""
                ui.postDelayed(this, 500)
            }
        }
        ticker = t; t.run()
    }

    // ---------- set up a session ----------
    private fun setup() {
        val c = this
        val card = Ui.card(c)
        val subject = EditText(c).apply {
            hint = "What will you study? (optional)"; setText(Focus.subject(c)); textSize = 17f
            setTextColor(Color.WHITE); setHintTextColor(Ui.MUTED)
            background = Ui.rounded(Color.parseColor("#263449"), 10f, c)
            setPadding(Ui.dp(c, 12), Ui.dp(c, 10), Ui.dp(c, 12), Ui.dp(c, 10))
        }
        card.addView(subject)
        val focusF = Ui.number(c, Focus.focusMin(c)); val breakF = Ui.number(c, Focus.breakMin(c)); val roundsF = Ui.number(c, Focus.rounds(c))
        card.addView(Ui.text(c, "Quick pick", 14f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 12), 0, 0) })
        card.addView(LinearLayout(c).apply {
            listOf(Triple("25 min", 25, 1), Triple("45 min", 45, 1), Triple("60 min", 60, 1), Triple("25×4", 25, 4)).forEachIndexed { i, (label, m, r) ->
                addView(Button(c).apply {
                    text = label; isAllCaps = false; textSize = 14f; setTextColor(Color.WHITE)
                    background = Ui.rounded(Color.parseColor("#263449"), 12f, c)
                    setOnClickListener { focusF.setText("$m"); roundsF.setText("$r"); if (r > 1) breakF.setText("5") }
                }, LinearLayout.LayoutParams(0, Ui.dp(c, 44), 1f).apply { if (i > 0) leftMargin = Ui.dp(c, 6) })
            }
        })
        card.addView(Ui.row(c, "Focus minutes", focusF))
        card.addView(Ui.row(c, "Rounds (Pomodoro)", roundsF))
        card.addView(Ui.row(c, "Break between rounds (min)", breakF))

        val appsText = Ui.text(c, "", 14f, Ui.MUTED)
        fun showApps() {
            val a = Focus.allowed(c)
            appsText.text = "Allowed while focusing: Phone Limiter, phone calls" +
                if (a.isEmpty()) "" else ", " + a.joinToString(", ") { Restriction.appLabel(c, it) }
        }
        showApps()
        card.addView(appsText.apply { setPadding(0, Ui.dp(c, 8), 0, 0) })
        card.addView(Ui.button(c, "Choose study apps (e.g. PDF reader)", Color.parseColor("#263449")).apply {
            setOnClickListener {
                val apps = packageManager.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
                    .map { it.activityInfo.packageName }.distinct().filter { it != packageName }
                    .map { it to Restriction.appLabel(c, it) }.sortedBy { it.second.lowercase() }
                val sel = Focus.allowed(c).toMutableSet()
                android.app.AlertDialog.Builder(c).setTitle("Apps allowed during focus")
                    .setMultiChoiceItems(apps.map { it.second }.toTypedArray(), apps.map { it.first in sel }.toBooleanArray()) { _, i, on ->
                        if (on) sel += apps[i].first else sel -= apps[i].first
                    }
                    .setPositiveButton("Save") { _, _ -> Focus.setAllowed(c, sel); showApps() }
                    .setNegativeButton("Cancel", null).show()
            }
        })
        val warn = when {
            !android.provider.Settings.canDrawOverlays(c) || !Restriction.usageAccessGranted(c) ->
                "⚠️ To block other apps, allow \"Display over other apps\" and \"Usage access\" in the Settings tab."
            !Prefs.enabled(c) -> "⚠️ Monitoring is off — turn it on (Today tab) so other apps get blocked."
            else -> null
        }
        warn?.let { card.addView(Ui.text(c, it, 13f, Color.parseColor("#F0B35A")).apply { setPadding(0, Ui.dp(c, 8), 0, 0) }) }
        card.addView(Ui.button(c, "▶  Start focus").apply {
            textSize = 18f
            setOnClickListener {
                val f = focusF.text.toString().toIntOrNull()?.coerceIn(1, 240) ?: 25
                val r = roundsF.text.toString().toIntOrNull()?.coerceIn(1, 12) ?: 1
                val br = breakF.text.toString().toIntOrNull()?.coerceIn(0, 60) ?: 5
                Focus.start(c, f, br, r, subject.text.toString().trim())
                render()
            }
        })
        root.addView(card)
    }

    // ---------- stats ----------
    private fun stats() {
        val c = this
        val card = Ui.card(c)
        card.addView(Ui.text(c, "📊 Your focus", 18f, bold = true))
        val today = Focus.minutesToday(c)
        card.addView(Ui.text(c, "Today: ${ScreenTime.format(today * 60_000L)}  ·  🔥 ${Focus.streak(c)}-day streak  ·  ${Focus.sessionsTotal(c)} sessions completed", 15f).apply { setPadding(0, Ui.dp(c, 6), 0, 0) })
        val days = (6 downTo 0).map { LocalDate.now().minusDays(it.toLong()) }
        card.addView(BarChart(c).apply {
            unit = 1L; fmt = { "${it}m" }
            values = days.map { Focus.minutesOn(c, it).toLong() }
            labels = days.map { it.dayOfWeek.name.take(2).lowercase().replaceFirstChar { ch -> ch.uppercase() } }
        }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Ui.dp(c, 140)).apply { topMargin = Ui.dp(c, 8) })
        val avg = Math.round(days.dropLast(1).sumOf { Focus.minutesOn(c, it) } / 6.0)
        card.addView(Ui.text(c, "Average over the previous 6 days: $avg min", 13f, Ui.MUTED))
        val log = Focus.logToday(c)
        if (log.isNotEmpty()) {
            card.addView(Ui.text(c, "Today's sessions", 15f, bold = true).apply { setPadding(0, Ui.dp(c, 12), 0, 0) })
            log.reversed().forEach { e ->
                card.addView(Ui.text(c, "${e.time}   ${if (e.completed) "✅" else "✋"} ${e.mins} min" + if (e.subject.isNotBlank()) "  ·  ${e.subject}" else "", 14f))
            }
        }
        card.addView(Ui.text(c, "Tip: add a daily habit like \"📖 Study 60 min\" — focus minutes are added to it automatically.", 13f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 12), 0, 0) })
        root.addView(card)
    }

    /** Progress ring around the countdown. */
    private class Ring(c: Context) : View(c) {
        var progress = 0f; set(v) { field = v.coerceIn(0f, 1f); invalidate() }
        var color = Ui.ACCENT; set(v) { field = v; invalidate() }
        private val d = c.resources.displayMetrics.density
        private val track = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = 12 * d; color = Color.parseColor("#263449") }
        private val arc = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = 12 * d; strokeCap = Paint.Cap.ROUND }
        override fun onDraw(cv: Canvas) {
            val pad = 10 * d; val r = RectF(pad, pad, width - pad, height - pad)
            cv.drawOval(r, track)
            arc.color = color
            cv.drawArc(r, -90f, 360f * progress, false, arc)
        }
    }
}
