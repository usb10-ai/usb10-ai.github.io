package com.example.phonelimiter

import android.content.Context
import java.time.LocalDate

/**
 * Daily habits: names persist every day; only the tick resets daily.
 * Each habit keeps the dates it was done, which gives its streak.
 */
object Habits {
    const val MAX = 15
    private fun sp(c: Context) = c.getSharedPreferences("habits", Context.MODE_PRIVATE)
    private fun today() = LocalDate.now()

    fun count(c: Context): Int { applyLevelUps(c); return sp(c).getInt("count", 0) }
    fun name(c: Context, i: Int) = sp(c).getString("name$i", "") ?: ""
    fun setName(c: Context, i: Int, n: String) = sp(c).edit().putString("name$i", n).apply()
    private fun dates(c: Context, i: Int): Set<String> =
        (sp(c).getString("dates$i", "") ?: "").split(",").filter { it.isNotBlank() }.toSet()
    /** The streak counts only days after this date (set when the habit levels up). */
    private fun since(c: Context, i: Int) = sp(c).getString("since$i", "") ?: ""

    fun doneToday(c: Context, i: Int) = today().toString() in dates(c, i)
    /** Streak since the last level-up (back to 0 after each 10% increase). */
    fun streak(c: Context, i: Int) = streak(dates(c, i).filter { it > since(c, i) }.toSet(), today())
    /** Unbroken streak ignoring level-ups (for badges). */
    fun fullStreak(c: Context, i: Int) = streak(dates(c, i), today())

    /**
     * Ticks/unticks today. When the streak reaches 10, the habit levels up: from TOMORROW its
     * numbers are 10% higher and its streak starts again from 0. Today stays as it was.
     * Returns tomorrow's name when this tick earned a level-up, else null.
     */
    fun setDoneToday(c: Context, i: Int, done: Boolean): String? {
        val t = today().toString()
        val d = dates(c, i).toMutableSet()
        if (done) d.add(t) else d.remove(t)
        // keep about a year of history
        val kept = d.sorted().takeLast(400)
        val e = sp(c).edit().putString("dates$i", kept.joinToString(","))
        var next: String? = null
        val sinceDay = since(c, i)
        if (done && levelUp(streak(kept.filter { it > sinceDay }.toSet(), today()))) {
            val nu = growName(name(c, i))
            if (nu != name(c, i)) { e.putString("levelOn$i", t); next = nu }
        } else if (!done) e.remove("levelOn$i")
        e.apply()
        return next
    }

    private var checkedDay = ""
    /** Applies yesterday's (or older) earned level-ups: raise the numbers, restart the streak. */
    private fun applyLevelUps(c: Context) {
        val t = today().toString()
        if (checkedDay == t) return
        val p = sp(c); val e = p.edit(); val n = p.getInt("count", 0)
        for (i in 0 until n) {
            // build 33 grew the name straight away; turn that into a pending level-up
            p.getString("grew$i", null)?.let { g ->
                e.putString("name$i", p.getString("prev$i", name(c, i))).putString("levelOn$i", g).remove("grew$i").remove("prev$i")
            }
        }
        e.commit()
        for (i in 0 until n) {
            val lv = p.getString("levelOn$i", null) ?: continue
            if (lv < t) p.edit().putString("name$i", growName(name(c, i))).putString("since$i", lv).remove("levelOn$i").commit()
        }
        // Each new day the target becomes max(average of the last 7 days, current target)
        for (i in 0 until n) {
            val nm = name(c, i)
            val up = raiseToAverage(nm, avg7(repsLog(c, i), today()))
            if (up != nm) p.edit().putString("name$i", up).putString("since$i", today().minusDays(1).toString()).remove("levelOn$i").commit()
        }
        checkedDay = t
    }

    /** Target for a counted habit ("55 bench press" -> 55); null for steps/japa or no number. */
    fun goalOf(name: String): Int? {
        if (Steps.goalOf(name) != null || Japa.goalOf(name) != null) return null
        return Regex("""\d[\d,]*""").find(name)?.value?.replace(",", "")?.toIntOrNull()?.takeIf { it > 0 }
    }
    /** Logged counts per day ("2026-12-08" -> 50), about the last month. */
    fun repsLog(c: Context, i: Int): Map<String, Int> =
        (sp(c).getString("reps$i", "") ?: "").split(",").mapNotNull {
            val k = it.substringBefore(':', ""); val v = it.substringAfter(':', "").toIntOrNull()
            if (k.isNotBlank() && v != null) k to v else null
        }.toMap()

    /** How many reps/pages/etc. were logged today for habit [i]. */
    fun repsToday(c: Context, i: Int): Int = repsLog(c, i)[today().toString()] ?: 0

    /** The 7 days before today, oldest first, with counts (0 when nothing was entered). */
    fun last7(c: Context, i: Int): List<Pair<LocalDate, Int>> = last7(repsLog(c, i), today())
    fun last7(log: Map<String, Int>, today: LocalDate): List<Pair<LocalDate, Int>> =
        (7 downTo 1).map { today.minusDays(it.toLong()) }.map { it to (log[it.toString()] ?: 0) }
    fun avg7(log: Map<String, Int>, today: LocalDate): Int =
        Math.round(last7(log, today).sumOf { it.second } / 7.0).toInt()

    /** New target = max(7-day average, current target): replaces the habit's first number if the average is higher. */
    fun raiseToAverage(name: String, avg: Int): String {
        val g = goalOf(name) ?: return name
        if (avg <= g) return name
        return Regex("""\d[\d,]*""").replaceFirst(name, avg.toString())
    }

    /** Logs today's total; ticks the habit when the target is reached. Returns setDoneToday's level-up name. */
    fun setRepsToday(c: Context, i: Int, total: Int): String? {
        val keep = repsLog(c, i).toMutableMap().apply { put(today().toString(), total.coerceAtLeast(0)) }
            .toSortedMap().entries.toList().takeLast(40)
        sp(c).edit().putString("reps$i", keep.joinToString(",") { "${it.key}:${it.value}" }).apply()
        val g = goalOf(name(c, i)) ?: return null
        return if (total >= g && !doneToday(c, i)) setDoneToday(c, i, true) else null
    }

    /** A level-up happens on every 10th day of a streak. */
    fun levelUp(streak: Int) = streak > 0 && streak % 10 == 0

    /** Raises every number in [name] by 10% (at least +1), keeping thousands separators. */
    fun growName(name: String): String =
        Regex("""\d[\d,]*""").replace(name) { m ->
            val raw = m.value.trimEnd(',')
            val n = raw.replace(",", "").toLongOrNull() ?: return@replace m.value
            val up = maxOf(n + 1, Math.round(n * 1.1))
            val out = if (',' in raw) "%,d".format(java.util.Locale.US, up) else up.toString()
            out + m.value.substring(raw.length)
        }

    /** Habit names not yet ticked today. */
    fun pending(c: Context): List<String> =
        (0 until count(c)).filter { name(c, it).isNotBlank() && !doneToday(c, it) }.map { name(c, it).trim() }

    /** Snooze/re-prompt length: only 1 minute while any habit is still undone, else 5. */
    fun snoozeMs(c: Context): Long = if (pending(c).isNotEmpty()) 60_000L else 5 * 60_000L

    fun add(c: Context) { val n = count(c); if (n < MAX) sp(c).edit().putInt("count", n + 1).putString("name$n", "").remove("dates$n").remove("since$n").remove("levelOn$n").remove("reps$n").apply() }

    /** The target went up (7-day average): the streak starts again from today. */
    fun restartStreak(c: Context, i: Int) =
        sp(c).edit().putString("since$i", today().minusDays(1).toString()).remove("levelOn$i").apply()

    /** Drag-and-drop reorder: moves habit [from] to position [to] with its streak and history. */
    fun move(c: Context, from: Int, to: Int) =
        Prefs.moveRows(sp(c), listOf("name", "dates", "since", "levelOn", "reps"), count(c), from, to)

    fun remove(c: Context, i: Int) {
        val n = count(c); val e = sp(c).edit()
        for (j in i until n - 1) {
            e.putString("name$j", name(c, j + 1)).putString("dates$j", sp(c).getString("dates${j + 1}", ""))
                .putString("since$j", sp(c).getString("since${j + 1}", null)).putString("levelOn$j", sp(c).getString("levelOn${j + 1}", null))
                .putString("reps$j", sp(c).getString("reps${j + 1}", null))
        }
        e.remove("name${n - 1}").remove("dates${n - 1}").remove("since${n - 1}").remove("levelOn${n - 1}").remove("reps${n - 1}").putInt("count", (n - 1).coerceAtLeast(0)).apply()
    }

    /** Consecutive days done, ending today (or yesterday if today isn't ticked yet). */
    fun streak(doneDates: Set<String>, today: LocalDate): Int {
        var day = if (today.toString() in doneDates) today else today.minusDays(1)
        var n = 0
        while (day.toString() in doneDates) { n++; day = day.minusDays(1) }
        return n
    }
}
