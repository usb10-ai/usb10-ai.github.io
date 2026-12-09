package com.example.phonelimiter

import android.content.Context
import java.io.File
import java.time.LocalDate

/**
 * Reading plan for "The Magic": one practice a day, in order — all of the chosen area,
 * then the next area (Health -> Money -> Career -> Health ...).
 * Only practice names and page numbers are stored here; the reader adds their own page photos.
 */
object Magic {
    data class Practice(val title: String, val page: Int) {
        /** Photos are keyed by page, so a practice repeated in several areas shares its photos. */
        val key get() = "p$page"
    }
    data class Area(val name: String, val emoji: String, val practices: List<Practice>)

    val AREAS = listOf(
        Area("Health", "💚", listOf(
            Practice("Magical Health", 58), Practice("Magic Dust Everyone", 109),
            Practice("Magic And Miracles In Health", 155), Practice("The Magical Air That You Breathe", 205),
            Practice("The Magic Wand", 211), Practice("Remember The Magic", 238))),
        Area("Money", "💰", listOf(
            Practice("Magic Money", 66), Practice("The Money Magnet", 99), Practice("The Magic Check", 163),
            Practice("The Magic Wand", 211), Practice("The Magic Mirror", 233), Practice("Remember The Magic", 238))),
        Area("Career", "💼", listOf(
            Practice("Works Like Magic", 74), Practice("Magic Dust Everyone", 109), Practice("The Magic Wand", 211),
            Practice("The Magic Mirror", 233), Practice("Remember The Magic", 238))),
    )

    /** The full plan starting from [startArea]: that area's practices, then the next areas in order. */
    fun plan(startArea: Int): List<Pair<Area, Practice>> =
        AREAS.indices.map { AREAS[(startArea + it) % AREAS.size] }.flatMap { a -> a.practices.map { a to it } }

    /** Step [pos] (0-based, counts every practice done so far) -> which practice, cycling forever. */
    fun at(startArea: Int, pos: Int): Pair<Area, Practice> = plan(startArea).let { it[pos.mod(it.size)] }

    /** The habit this plan belongs to: anything with 🪄 or the word "magic". */
    fun isMagicHabit(name: String) = name.contains("🪄") || name.contains("magic", ignoreCase = true)

    // ---- stored progress ----
    private fun sp(c: Context) = c.getSharedPreferences("magic", Context.MODE_PRIVATE)
    fun startArea(c: Context): Int? = sp(c).getInt("start", -1).takeIf { it >= 0 }
    fun pos(c: Context) = sp(c).getInt("pos", 0)
    fun doneToday(c: Context) = sp(c).getString("doneOn", "") == LocalDate.now().toString()

    fun choose(c: Context, area: Int) = sp(c).edit().putInt("start", area).putInt("pos", 0).remove("doneOn").apply()

    /** Today's practice (stays on the same one until it's marked done; a missed day doesn't skip ahead). */
    fun today(c: Context): Pair<Area, Practice>? {
        val s = startArea(c) ?: return null
        return at(s, if (doneToday(c)) pos(c) - 1 else pos(c))
    }
    /** 1-based day number of today's practice. */
    fun dayNumber(c: Context) = if (doneToday(c)) pos(c) else pos(c) + 1

    fun markDone(c: Context, done: Boolean) {
        if (done == doneToday(c)) return
        if (done) sp(c).edit().putInt("pos", pos(c) + 1).putString("doneOn", LocalDate.now().toString()).apply()
        else sp(c).edit().putInt("pos", (pos(c) - 1).coerceAtLeast(0)).remove("doneOn").apply()
        for (i in 0 until Habits.count(c)) if (isMagicHabit(Habits.name(c, i)) && Habits.doneToday(c, i) != done) Habits.setDoneToday(c, i, done)
    }

    // ---- page photos, kept only on the phone ----
    fun photoDir(c: Context, p: Practice) = File(c.filesDir, "magic/${p.key}").apply { mkdirs() }
    fun photos(c: Context, p: Practice): List<File> =
        photoDir(c, p).listFiles()?.filter { it.length() > 0 }?.sortedBy { it.name } ?: emptyList()
}
