package com.example.phonelimiter

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import java.time.LocalDate

/**
 * Today's steps from the phone's built-in step counter. The sensor reports a running total
 * since the phone booted, so we remember where today started (the baseline).
 */
object Steps {
    data class State(val day: String, val baseline: Long, val lastRaw: Long) {
        val steps get() = (lastRaw - baseline).coerceAtLeast(0L)
    }

    /** Pure: fold a new sensor total into the state (handles new days and phone restarts). */
    fun next(s: State?, raw: Long, today: String): State {
        if (s == null) return State(today, raw, raw)
        val base = when {
            s.day != today -> if (raw >= s.lastRaw) s.lastRaw else 0L       // new day starts from the last reading
            raw < s.lastRaw -> -s.steps                                        // phone restarted: counter began again at 0
            else -> s.baseline
        }
        return State(today, base, raw)
    }

    /** "walk 3000 steps" -> 3000; null if the habit has no step goal. */
    fun goalOf(habitName: String): Int? =
        Regex("""(\d[\d,]*)\s*steps""", RegexOption.IGNORE_CASE).find(habitName)
            ?.groupValues?.get(1)?.replace(",", "")?.toIntOrNull()?.takeIf { it > 0 }

    private fun sp(c: Context) = c.getSharedPreferences("steps", Context.MODE_PRIVATE)

    private fun load(c: Context): State? = sp(c).getString("day", null)?.let {
        State(it, sp(c).getLong("baseline", 0L), sp(c).getLong("lastRaw", 0L))
    }

    fun record(c: Context, raw: Long) {
        val s = next(load(c), raw, LocalDate.now().toString())
        sp(c).edit().putString("day", s.day).putLong("baseline", s.baseline).putLong("lastRaw", s.lastRaw).apply()
    }

    /** Steps counted by this phone's sensor since midnight (only while the app has been running). */
    fun sensorToday(c: Context): Long = load(c)?.takeIf { it.day == LocalDate.now().toString() }?.steps ?: 0L

    /** Best figure: the sensor count shifted to match Samsung Health at the last sync. */
    fun today(c: Context): Long = autoToday(c) + extraToday(c)

    /** What Health Connect / the phone sensor count (no watch steps). */
    fun autoToday(c: Context): Long {
        val off = if (sp(c).getString("offDay", "") == LocalDate.now().toString()) sp(c).getLong("offset", 0L) else 0L
        return (sensorToday(c) + off).coerceAtLeast(0L)
    }

    /** Steps only Samsung Health sees (e.g. from the watch), from the number typed in today. */
    private fun extraToday(c: Context): Long =
        if (sp(c).getString("extraDay", "") == LocalDate.now().toString()) sp(c).getLong("extra", 0L) else 0L

    /** User typed Samsung Health's figure: keep the difference and add it on top as the day goes on. */
    fun enterToday(c: Context, samsung: Long) {
        sp(c).edit().putString("extraDay", LocalDate.now().toString())
            .putLong("extra", (samsung - autoToday(c)).coerceAtLeast(0L)).apply()
    }

    /** Remember the difference to Samsung Health's total so later sensor steps add on top of it. */
    fun calibrate(c: Context, healthTotal: Long) {
        sp(c).edit().putString("offDay", LocalDate.now().toString())
            .putLong("offset", healthTotal - sensorToday(c)).putBoolean("fromHealth", true)
            .putLong("syncedAt", System.currentTimeMillis()).apply()
    }

    fun fromHealth(c: Context) = sp(c).getBoolean("fromHealth", false)
    fun syncedAt(c: Context): String = sp(c).getLong("syncedAt", 0L).let { if (it == 0L) "—" else Prefs.clock(it) }

    fun hasStepHabit(c: Context) = (0 until Habits.count(c)).any { goalOf(Habits.name(c, it)) != null }

    fun permitted(c: Context) = Build.VERSION.SDK_INT < 29 ||
        c.checkSelfPermission(Manifest.permission.ACTIVITY_RECOGNITION) == PackageManager.PERMISSION_GRANTED

    /** Ticks every step habit whose goal is reached. Returns true if anything changed. */
    fun autoTick(c: Context): Boolean {
        val steps = today(c); var changed = false
        if (steps > 0 && steps > (history(c)[LocalDate.now().toString()] ?: 0)) putHistory(c, mapOf(LocalDate.now().toString() to steps.toInt()))
        for (i in 0 until Habits.count(c)) {
            val goal = goalOf(Habits.name(c, i)) ?: continue
            if (steps >= goal && !Habits.doneToday(c, i)) { Habits.setDoneToday(c, i, true); changed = true }
        }
        if (changed) Badges.onHabitToggled(c)
        return changed
    }

    fun fmt(n: Long) = "%,d".format(n)

    // ---- daily history, for the 7-day average ----
    fun history(c: Context): Map<String, Int> =
        (sp(c).getString("hist", "") ?: "").split(",").mapNotNull {
            val k = it.substringBefore(':', ""); val v = it.substringAfter(':', "").toIntOrNull()
            if (k.isNotBlank() && v != null) k to v else null
        }.toMap()

    private fun putHistory(c: Context, add: Map<String, Int>) {
        val m = history(c).toMutableMap().apply { putAll(add) }.toSortedMap().entries.toList().takeLast(40)
        sp(c).edit().putString("hist", m.joinToString(",") { "${it.key}:${it.value}" }).apply()
    }

    fun historyFetchedToday(c: Context) = sp(c).getString("histOn", "") == LocalDate.now().toString()
    fun saveHistory(c: Context, days: List<Pair<LocalDate, Long>>) {
        putHistory(c, days.associate { (d, n) -> d.toString() to n.toInt() })
        sp(c).edit().putString("histOn", LocalDate.now().toString()).apply()
    }

    /** Average of the 7 days before today (days with no data count as 0). */
    fun avg7(c: Context): Int = Habits.avg7(history(c), LocalDate.now())

    /** Like the counted habits: each day the step goal becomes max(7-day average, current goal). */
    fun raiseGoalsToAverage(c: Context) {
        val t = LocalDate.now().toString()
        // One-time fix: a goal raised to the average before this update didn't restart its streak.
        if (!sp(c).getBoolean("restartFix", false)) {
            val a = avg7(c)
            for (i in 0 until Habits.count(c)) if (goalOf(Habits.name(c, i)) == a) Habits.restartStreak(c, i)
            sp(c).edit().putBoolean("restartFix", true).apply()
        }
        if (sp(c).getString("raisedOn", "") == t) return
        val avg = avg7(c)
        for (i in 0 until Habits.count(c)) {
            val name = Habits.name(c, i); val g = goalOf(name) ?: continue
            if (avg > g) { Habits.setName(c, i, raiseStepGoal(name, avg)); Habits.restartStreak(c, i) }
        }
        sp(c).edit().putString("raisedOn", t).apply()
    }

    /** "walk 3300 steps", 4000 -> "walk 4000 steps" (never lowers it). */
    fun raiseStepGoal(name: String, avg: Int): String {
        val m = Regex("""(\d[\d,]*)(\s*steps)""", RegexOption.IGNORE_CASE).find(name) ?: return name
        val g = m.groupValues[1].replace(",", "").toIntOrNull() ?: return name
        if (avg <= g) return name
        val num = if (',' in m.groupValues[1]) "%,d".format(java.util.Locale.US, avg) else avg.toString()
        return name.replaceRange(m.groups[1]!!.range, num)
    }
}
