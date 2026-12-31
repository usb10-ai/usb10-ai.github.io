package com.example.phonelimiter

import android.app.AlarmManager
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import java.time.LocalDate

/**
 * Study / focus timer. A session is [rounds] focus blocks of [focusMin] with [breakMin] breaks between.
 * During a focus block every app except Phone Limiter, the phone/home screen and the chosen study apps
 * is covered. The phase is worked out from the start time, so it stays right even with the screen off.
 */
object Focus {
    private fun sp(c: Context) = c.getSharedPreferences("focus", Context.MODE_PRIVATE)

    enum class Kind { FOCUS, BREAK, DONE }
    data class Phase(val kind: Kind, val round: Int, val leftMs: Long, val focusedMs: Long)

    /** Pure: where a session that started [elapsed] ms ago is now. round is 1-based. */
    fun phaseAt(elapsed: Long, focusMin: Int, breakMin: Int, rounds: Int): Phase {
        val f = focusMin * 60_000L; val b = breakMin * 60_000L; val cycle = f + b
        val total = rounds * f + (rounds - 1) * b
        if (elapsed >= total) return Phase(Kind.DONE, rounds, 0, rounds * f)
        val idx = (elapsed / cycle).toInt(); val within = elapsed % cycle
        val focused = idx * f + minOf(within, f)
        return if (within < f) Phase(Kind.FOCUS, idx + 1, f - within, focused)
               else Phase(Kind.BREAK, idx + 1, cycle - within, focused)
    }

    // ---- settings (remembered between sessions) ----
    fun focusMin(c: Context) = sp(c).getInt("focusMin", 25)
    fun breakMin(c: Context) = sp(c).getInt("breakMin", 5)
    fun rounds(c: Context) = sp(c).getInt("rounds", 1)
    fun subject(c: Context) = sp(c).getString("subject", "") ?: ""
    fun allowed(c: Context): Set<String> = sp(c).getStringSet("allowed", emptySet()) ?: emptySet()
    fun setAllowed(c: Context, s: Set<String>) = sp(c).edit().putStringSet("allowed", s).apply()

    // ---- running session ----
    fun startedAt(c: Context) = sp(c).getLong("startAt", 0L)
    fun running(c: Context) = startedAt(c) > 0L
    private fun runFocus(c: Context) = sp(c).getInt("runFocus", 25)
    private fun runBreak(c: Context) = sp(c).getInt("runBreak", 5)
    private fun runRounds(c: Context) = sp(c).getInt("runRounds", 1)
    fun runSubject(c: Context) = sp(c).getString("runSubject", "") ?: ""
    fun totalRounds(c: Context) = runRounds(c)

    fun phase(c: Context, now: Long = System.currentTimeMillis()): Phase? =
        if (!running(c)) null else phaseAt(now - startedAt(c), runFocus(c), runBreak(c), runRounds(c))

    /** True while a focus block (not a break) is running. Also finishes a session that has ended. */
    fun blocking(c: Context): Boolean {
        val p = phase(c) ?: return false
        // ended (alarm may be late): let the alarm receiver finish it and notify
        if (p.kind == Kind.DONE) { c.sendBroadcast(Intent(c, FocusAlarm::class.java)); return false }
        return p.kind == Kind.FOCUS
    }

    fun start(c: Context, focusMin: Int, breakMin: Int, rounds: Int, subject: String) {
        val now = System.currentTimeMillis()
        sp(c).edit().putInt("focusMin", focusMin).putInt("breakMin", breakMin).putInt("rounds", rounds).putString("subject", subject)
            .putLong("startAt", now).putInt("runFocus", focusMin).putInt("runBreak", breakMin)
            .putInt("runRounds", rounds).putString("runSubject", subject).apply()
        scheduleNext(c)
        UsageService.refresh(c)
    }

    /** Ends the session, logging the minutes focused. Returns them. */
    fun finish(c: Context, completed: Boolean): Int {
        val p = phase(c) ?: return 0
        val mins = (p.focusedMs / 60_000L).toInt()
        sp(c).edit().putLong("startAt", 0L).apply()
        cancelAlarm(c)
        if (mins > 0) {
            addMinutes(c, mins)
            val t = java.time.LocalTime.now().toString().take(5)
            val line = "$t|$mins|${if (completed) 1 else 0}|${runSubject(c).replace("|", " ").replace("\n", " ")}"
            val key = "log_" + LocalDate.now()
            sp(c).edit().putString(key, listOf(sp(c).getString(key, "") ?: "", line).filter { it.isNotBlank() }.joinToString("\n")).apply()
            logToStudyHabits(c, mins)
        }
        if (completed) sp(c).edit().putInt("sessions", sessionsTotal(c) + 1).apply()
        UsageService.refresh(c)
        return mins
    }

    // ---- stats ----
    fun minutesOn(c: Context, d: LocalDate) = sp(c).getInt("min_$d", 0)
    fun minutesToday(c: Context) = minutesOn(c, LocalDate.now())
    private fun addMinutes(c: Context, m: Int) { val d = LocalDate.now(); sp(c).edit().putInt("min_$d", minutesOn(c, d) + m).apply() }
    fun sessionsTotal(c: Context) = sp(c).getInt("sessions", 0)
    data class Entry(val time: String, val mins: Int, val completed: Boolean, val subject: String)
    fun logToday(c: Context): List<Entry> = (sp(c).getString("log_" + LocalDate.now(), "") ?: "").lines().mapNotNull {
        val p = it.split("|"); if (p.size < 4) null else Entry(p[0], p[1].toIntOrNull() ?: 0, p[2] == "1", p.drop(3).joinToString("|"))
    }
    /** Days in a row (ending today or yesterday) with at least one focus minute. */
    fun streak(c: Context): Int {
        var d = LocalDate.now(); if (minutesOn(c, d) == 0) d = d.minusDays(1)
        var n = 0; while (minutesOn(c, d) > 0) { n++; d = d.minusDays(1) }
        return n
    }

    /** "📖 Study 60 min" / "Focus 90 minutes" style habits: focus minutes count towards them. */
    fun isStudyHabit(name: String) = Regex("""\b(study|focus|studies|studied)\b""", RegexOption.IGNORE_CASE).containsMatchIn(name)
    private fun logToStudyHabits(c: Context, mins: Int) {
        for (i in 0 until Habits.count(c)) {
            val n = Habits.name(c, i)
            if (isStudyHabit(n) && Habits.goalOf(n) != null) Habits.setRepsToday(c, i, Habits.repsToday(c, i) + mins)
        }
    }

    fun clock(ms: Long): String { val s = (ms + 999) / 1000; return "%d:%02d".format(s / 60, s % 60) }

    // ---- alarm at each phase change, so you hear it even with the screen off ----
    private fun alarmIntent(c: Context) = PendingIntent.getBroadcast(c, 7, Intent(c, FocusAlarm::class.java),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    fun scheduleNext(c: Context) {
        val p = phase(c) ?: return
        if (p.kind == Kind.DONE) return
        val at = System.currentTimeMillis() + p.leftMs + 500
        val am = c.getSystemService(AlarmManager::class.java)
        runCatching {
            if (android.os.Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms())
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarmIntent(c))
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarmIntent(c))
        }
    }
    private fun cancelAlarm(c: Context) { runCatching { c.getSystemService(AlarmManager::class.java).cancel(alarmIntent(c)) } }
}

/** Fires at the end of each focus block / break: notify, buzz, finish or schedule the next change. */
class FocusAlarm : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        val p = Focus.phase(c) ?: return
        val nm = c.getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(android.app.NotificationChannel("focus", "Focus timer", NotificationManager.IMPORTANCE_HIGH))
        val (title, text) = when (p.kind) {
            Focus.Kind.DONE -> { val m = Focus.finish(c, completed = true); "🎉 Focus session complete" to "$m minutes focused. Great work!" }
            Focus.Kind.BREAK -> { Focus.scheduleNext(c); "☕ Round ${p.round} done — break time" to "Break for ${Focus.clock(p.leftMs)}. Apps are open." }
            Focus.Kind.FOCUS -> { Focus.scheduleNext(c); "🎯 Break over — round ${p.round} of ${Focus.totalRounds(c)}" to "Back to focus. ${Focus.clock(p.leftMs)} to go." }
        }
        val open = PendingIntent.getActivity(c, 8, Intent(c, FocusActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        nm.notify(5, android.app.Notification.Builder(c, "focus").setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title).setContentText(text).setContentIntent(open).setAutoCancel(true).build())
        runCatching {
            (c.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as android.os.VibratorManager).defaultVibrator
                .vibrate(android.os.VibrationEffect.createWaveform(longArrayOf(0, 400, 200, 400, 200, 400), -1))
        }
        UsageService.refresh(c)
    }
}
