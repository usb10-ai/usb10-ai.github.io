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
    // One shared pool: magic/pages/<page>_<time>.jpg. A practice shows the pages from its first page
    // up to the last page you added for it, so pages you add once appear wherever that practice
    // (or a page it shares with another practice) comes up.
    private fun ends(c: Context) = c.getSharedPreferences("magic_pages", Context.MODE_PRIVATE)

    /** Last page added for this practice (its first page until you add more). */
    fun endPage(c: Context, p: Practice): Int {
        val saved = ends(c).getInt("end${p.page}", -1)
        if (saved >= p.page) return saved
        return contiguousEnd(p.page, allPhotos(c).map { it.page }.toSet())
    }
    fun pagesOf(c: Context, p: Practice) = p.page..endPage(c, p)
    private fun extend(c: Context, p: Practice, page: Int) {
        if (page >= p.page && page > endPage(c, p)) ends(c).edit().putInt("end${p.page}", page).apply()
    }
    /** Older photos have no saved end: use the run of consecutive pages from the first page. */
    fun contiguousEnd(start: Int, pages: Set<Int>): Int { var e = start; while (e + 1 in pages) e++; return e }

    data class Photo(val file: java.io.File, val page: Int)

    private fun poolDir(c: Context) = File(c.filesDir, "magic/pages").apply { mkdirs() }

    fun pageOf(f: File): Int? = f.name.substringBefore('_').toIntOrNull()

    fun allPhotos(c: Context): List<Photo> {
        migrate(c)
        return poolDir(c).listFiles()?.filter { it.length() > 0 }
            ?.mapNotNull { f -> pageOf(f)?.let { Photo(f, it) } }
            ?.sortedWith(compareBy({ it.page }, { it.file.name })) ?: emptyList()
    }
    fun photos(c: Context, p: Practice): List<Photo> { val r = pagesOf(c, p); return allPhotos(c).filter { it.page in r } }

    /** Page number for the next photo: the first page, or the page after the last one added. */
    fun nextMissingPage(c: Context, p: Practice): Int {
        val have = allPhotos(c).map { it.page }.toSet()
        return if (p.page !in have) p.page else endPage(c, p) + 1
    }
    fun newPhotoFile(c: Context, p: Practice, page: Int, n: Int = 0): File {
        extend(c, p, page)
        return File(poolDir(c), "${page}_${System.currentTimeMillis()}_$n.jpg")
    }
    fun setPage(c: Context, p: Practice?, ph: Photo, page: Int): Boolean {
        if (p != null) extend(c, p, page)
        return ph.file.renameTo(File(poolDir(c), "${page}_" + ph.file.name.substringAfter('_')))
    }

    /** Build 40 kept photos per practice (magic/p58/...); move them into the shared pool. */
    private fun migrate(c: Context) {
        val root = File(c.filesDir, "magic")
        root.listFiles()?.filter { it.isDirectory && it.name.startsWith("p") }?.forEach { dir ->
            val start = dir.name.drop(1).toIntOrNull() ?: return@forEach
            dir.listFiles()?.sortedBy { it.name }?.forEachIndexed { k, f ->
                f.renameTo(File(poolDir(c), "${start + k}_${f.name}"))
            }
            dir.delete()
        }
    }
}
