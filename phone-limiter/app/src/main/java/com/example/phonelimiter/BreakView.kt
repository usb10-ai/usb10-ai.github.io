package com.example.phonelimiter

import android.content.Context
import android.graphics.Color
import android.os.CountDownTimer
import android.view.Gravity
import android.view.View
import android.widget.*

/** The break / night prompt UI, shared by the on-top overlay and BreakActivity. */
object BreakView {
    /** Lists today's unticked habits. */
    private fun addHabits(root: LinearLayout, c: Context) {
        val pending = Habits.pending(c)
        if (pending.isEmpty()) return
        root.addView(Ui.text(c, "Daily habits not done yet:", 14f, Ui.MUTED)
            .apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 6)) })
        pending.take(5).forEach {
            root.addView(Ui.text(c, "○ $it", 17f, Color.parseColor("#FFB347"))
                .apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 4)) })
        }
        if (pending.size > 5) root.addView(Ui.text(c, "+ ${pending.size - 5} more", 14f, Ui.MUTED).apply { gravity = Gravity.CENTER })
        if (canSnooze(c)) root.addView(Ui.text(c, "Only 1 minute at a time until they're done.", 13f, Ui.MUTED)
            .apply { gravity = Gravity.CENTER; setPadding(0, Ui.dp(c, 4), 0, Ui.dp(c, 12)) })
    }

    /** Centered when it fits, scrollable when it doesn't. */
    /** Phone Limiter itself never counts as phone use, so it can always be opened from here. */
    private fun openAppButton(c: Context, onOpenApp: () -> Unit) =
        Ui.button(c, "📋 Open Phone Limiter (habits, priorities, reading)", Color.parseColor("#263449")).apply {
            setOnClickListener { onOpenApp() }
        }

    private fun scrollable(c: Context, content: LinearLayout, night: Boolean): View =
        android.widget.ScrollView(c).apply {
            isFillViewport = true
            setBackgroundColor(if (night) Color.parseColor("#070B14") else Ui.BG)
            addView(content, android.widget.FrameLayout.LayoutParams(
                android.view.ViewGroup.LayoutParams.MATCH_PARENT, android.view.ViewGroup.LayoutParams.WRAP_CONTENT))
        }

    /** No snooze while any of today's priorities is unfinished. */
    private fun canSnooze(c: Context) = Prefs.pendingTasks(c).isEmpty()

    private fun noSnoozeNote(c: Context) = Ui.text(c, "No more time until your priorities are done.", 14f, Ui.MUTED)
        .apply { gravity = Gravity.CENTER; setPadding(0, Ui.dp(c, 14), 0, 0) }

    private fun snoozeLabel(c: Context) = if (Habits.pending(c).isNotEmpty()) "1 more minute" else "5 more minutes"

    /** Lists today's unfinished priorities so the prompt says what to do instead. */
    private fun addPriorities(root: LinearLayout, c: Context) {
        val pending = Prefs.pendingTasks(c)
        if (pending.isEmpty()) return
        root.addView(Ui.text(c, "Instead, do your priorities:", 14f, Ui.MUTED)
            .apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 6)) })
        pending.take(5).forEach {
            root.addView(Ui.text(c, "• $it", 17f).apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 4)) })
        }
        if (pending.size > 5) root.addView(Ui.text(c, "+ ${pending.size - 5} more", 14f, Ui.MUTED).apply { gravity = Gravity.CENTER })
        root.addView(android.view.View(c), LinearLayout.LayoutParams(1, Ui.dp(c, 12)))
    }

    fun build(c: Context, night: Boolean, mins: Int, onStop: () -> Unit, onSnooze: () -> Unit, onOpenApp: (() -> Unit)? = null): View {
        val root = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER
            setBackgroundColor(if (night) Color.parseColor("#070B14") else Ui.BG)
            setPadding(Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32))
            isClickable = true // swallow touches so the app underneath can't be used
        }
        fun centered(s: String, size: Float, color: Int = Color.WHITE, bold: Boolean = false) =
            Ui.text(c, s, size, color, bold).apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 16)) }

        if (night) {
            root.addView(centered("🌙", 72f))
            root.addView(centered("It's night time", 30f, bold = true))
            root.addView(centered("Don't use your phone.\nPut it down and go to sleep.", 18f, Ui.MUTED))
        } else {
            root.addView(centered("⏸", 64f))
            root.addView(centered("$mins minutes non-stop", 28f, bold = true))
            root.addView(centered("Look away. Stretch. Drink some water.", 18f, Ui.MUTED))
        }
        addPriorities(root, c)
        addHabits(root, c)
        val stop = Ui.button(c, "Wait 10s…").apply { isEnabled = false; alpha = 0.5f }
        root.addView(stop)
        if (!night && !canSnooze(c)) root.addView(noSnoozeNote(c))
        if (!night && canSnooze(c)) {
            root.addView(Ui.button(c, snoozeLabel(c), Color.parseColor("#263449")).apply {
                setOnClickListener { onSnooze() }
            })
        }
        val timer = object : CountDownTimer(10_000, 1_000) {
            override fun onTick(ms: Long) { stop.text = "Wait ${ms / 1000 + 1}s…" }
            override fun onFinish() {
                stop.text = if (night) "Good night" else "OK, I'll put it down"
                stop.isEnabled = true; stop.alpha = 1f
            }
        }
        root.addOnAttachStateChangeListener(object : View.OnAttachStateChangeListener {
            override fun onViewAttachedToWindow(v: View) { timer.start() }
            override fun onViewDetachedFromWindow(v: View) { timer.cancel() }
        })
        stop.setOnClickListener { Badges.recordBreak(c, night); onStop() }
        if (onOpenApp != null) root.addView(openAppButton(c, onOpenApp))
        return scrollable(c, root, night)
    }

    /** "Only <app> is allowed right now" prompt. */
    fun buildRestricted(c: Context, appLabel: String, night: Boolean,
                        onOpenAllowed: () -> Unit, onHome: () -> Unit, onSnooze: (() -> Unit)?,
                        onOpenApp: (() -> Unit)? = null): View {
        val root = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER
            setBackgroundColor(if (night) Color.parseColor("#070B14") else Ui.BG)
            setPadding(Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32))
            isClickable = true
        }
        fun centered(s: String, size: Float, color: Int = Color.WHITE, bold: Boolean = false) =
            Ui.text(c, s, size, color, bold).apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 16)) }
        root.addView(centered(if (night) "🌙" else "🔒", 64f))
        root.addView(centered("Only $appLabel is allowed", 26f, bold = true))
        root.addView(centered(if (night) "It's night time. Put the phone down." else "You've had your ${Prefs.limitMin(c)}-minute limit. Take a break.", 17f, Ui.MUTED))
        addPriorities(root, c)
        addHabits(root, c)
        root.addView(Ui.button(c, "Open $appLabel").apply { setOnClickListener { onOpenAllowed() } })
        root.addView(Ui.button(c, "Go to home screen", Color.parseColor("#263449")).apply { setOnClickListener { Badges.recordBreak(c, night); onHome() } })
        if (onSnooze != null && !canSnooze(c)) root.addView(noSnoozeNote(c))
        if (onSnooze != null && canSnooze(c)) root.addView(Ui.button(c, snoozeLabel(c), Color.parseColor("#263449")).apply { setOnClickListener { onSnooze() } })
        if (onOpenApp != null) root.addView(openAppButton(c, onOpenApp))
        return scrollable(c, root, night)
    }

    /** Focus timer is running: "Stay focused" screen over a blocked app. Its tag (a Runnable) refreshes the time. */
    fun buildFocus(c: Context, appLabel: String, onBack: () -> Unit, onHome: () -> Unit): View {
        val root = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER
            setBackgroundColor(Ui.BG)
            setPadding(Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32), Ui.dp(c, 32))
            isClickable = true
        }
        fun centered(s: String, size: Float, color: Int = Color.WHITE, bold: Boolean = false) =
            Ui.text(c, s, size, color, bold).apply { gravity = Gravity.CENTER; setPadding(0, 0, 0, Ui.dp(c, 16)) }
        root.addView(centered("🎯", 64f))
        root.addView(centered("Stay focused", 28f, bold = true))
        val left = centered("", 44f, Ui.ACCENT, bold = true)
        root.addView(left)
        val subject = Focus.runSubject(c)
        root.addView(centered((if (subject.isNotBlank()) "📖 $subject\n" else "") + "$appLabel can wait until your focus time is over.", 17f, Ui.MUTED))
        root.addView(Ui.button(c, "Back to my focus timer").apply { setOnClickListener { onBack() } })
        root.addView(Ui.button(c, "Go to home screen", Color.parseColor("#263449")).apply { setOnClickListener { onHome() } })
        val update = Runnable { Focus.phase(c)?.let { left.text = Focus.clock(it.leftMs) + " left" } }
        update.run(); root.tag = update
        val sv = scrollable(c, root, false); sv.tag = update
        return sv
    }
}
