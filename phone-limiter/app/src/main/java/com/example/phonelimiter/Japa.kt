package com.example.phonelimiter

import android.content.Context
import java.time.LocalDate

/** Mahamantra japa counts: 108 beads = 1 round. Today's count resets each day; lifetime keeps growing. */
object Japa {
    const val BEADS = 108

    /** True while the counter screen is open, so break reminders leave you alone. */
    @Volatile var counting = false

    /** How many Phone Limiter screens are open right now (its own use doesn't count). */
    @Volatile var ownScreensOpen = 0
    val ownAppInUse get() = ownScreensOpen > 0

    /** "16 MM" / "16 mahamantra" / "16 japa" -> 16 rounds; null if the habit isn't a japa habit. */
    fun goalOf(habitName: String): Int? =
        Regex("""(\d+)\s*(mm|mahamantra|japa)\b""", RegexOption.IGNORE_CASE).find(habitName)
            ?.groupValues?.get(1)?.toIntOrNull()?.takeIf { it > 0 }

    /** Pure: (bead within the current round, completed rounds) for a day's count. */
    fun split(count: Int) = (count % BEADS) to (count / BEADS)

    private fun sp(c: Context) = c.getSharedPreferences("japa", Context.MODE_PRIVATE)
    private fun today() = LocalDate.now().toString()

    fun todayCount(c: Context) = if (sp(c).getString("day", "") == today()) sp(c).getInt("today", 0) else 0
    fun lifetime(c: Context) = sp(c).getLong("lifetime", 0L)
    fun roundsToday(c: Context) = todayCount(c) / BEADS

    /** The rounds goal from the habits list (16 if there's no japa habit). */
    fun goal(c: Context) = (0 until Habits.count(c)).firstNotNullOfOrNull { goalOf(Habits.name(c, it)) } ?: 16

    /** Adds [delta] beads (negative to undo). Returns today's new count. */
    fun add(c: Context, delta: Int): Int {
        val before = todayCount(c)
        val after = (before + delta).coerceAtLeast(0)
        sp(c).edit().putString("day", today()).putInt("today", after)
            .putLong("lifetime", (lifetime(c) + (after - before)).coerceAtLeast(0L)).apply()
        return after
    }

    fun setToday(c: Context, n: Int) {
        val before = todayCount(c)
        sp(c).edit().putString("day", today()).putInt("today", n.coerceAtLeast(0))
            .putLong("lifetime", (lifetime(c) + (n - before)).coerceAtLeast(0L)).apply()
    }

    // Counter settings (defaults: no buzz per bead, long buzz + tone at the end of each round)
    fun hapticTap(c: Context) = sp(c).getBoolean("hapticTap", false)
    fun hapticRound(c: Context) = sp(c).getBoolean("hapticRound", true)
    fun soundRound(c: Context) = sp(c).getBoolean("soundRound", true)
    fun setOption(c: Context, key: String, on: Boolean) = sp(c).edit().putBoolean(key, on).apply()

    fun setLifetime(c: Context, n: Long) = sp(c).edit().putLong("lifetime", n.coerceAtLeast(0L)).apply()

    /** Ticks japa habits whose rounds goal is reached. */
    fun autoTick(c: Context): Boolean {
        val rounds = roundsToday(c); var changed = false
        for (i in 0 until Habits.count(c)) {
            val g = goalOf(Habits.name(c, i)) ?: continue
            if (rounds >= g && !Habits.doneToday(c, i)) { Habits.setDoneToday(c, i, true); changed = true }
        }
        if (changed) Badges.onHabitToggled(c)
        return changed
    }
}
