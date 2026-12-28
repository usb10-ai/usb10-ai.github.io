package com.example.phonelimiter

import android.content.Context

/** Hydration habit: a counted habit in ml, e.g. "💧 Drink 2000 ml water". */
object Water {
    const val DEFAULT_NAME = "💧 Drink 2000 ml water"
    fun isWater(name: String): Boolean =
        name.contains("💧") || Regex("""\b(water|hydrat\w*)\b""", RegexOption.IGNORE_CASE).containsMatchIn(name)

    /** Adds the hydration habit once (if none exists). Deleting it later is respected. */
    fun ensureHabit(c: Context) {
        val sp = c.getSharedPreferences("water", Context.MODE_PRIVATE)
        if (sp.getBoolean("added", false)) return
        val n = Habits.count(c)
        if ((0 until n).none { isWater(Habits.name(c, it)) }) {
            if (n >= Habits.MAX) return
            Habits.add(c); Habits.setName(c, n, DEFAULT_NAME)
        }
        sp.edit().putBoolean("added", true).apply()
    }
}
