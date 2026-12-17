package com.example.phonelimiter

import android.content.Context

object Prefs {
    private fun sp(c: Context) = c.getSharedPreferences("limiter", Context.MODE_PRIVATE)
    fun limitMin(c: Context) = sp(c).getInt("limit", 20)
    fun breakMin(c: Context) = sp(c).getInt("break", 5)
    fun enabled(c: Context) = sp(c).getBoolean("enabled", false)
    fun set(c: Context, limit: Int, brk: Int) = sp(c).edit().putInt("limit", limit).putInt("break", brk).apply()
    /** Monitoring can be paused; it turns itself back on at this time (wall clock ms). */
    fun pauseMin(c: Context) = sp(c).getInt("pauseMin", 120)
    fun setPauseMin(c: Context, m: Int) = sp(c).edit().putInt("pauseMin", m).apply()
    fun pauseMs(c: Context) = pauseMin(c) * 60_000L
    /** "2 hours", "90 minutes", "1 hour" … */
    fun pauseLabel(c: Context): String { val m = pauseMin(c)
        return if (m % 60 == 0) "${m / 60} hour${if (m == 60) "" else "s"}" else "$m minutes" }
    fun pausedUntil(c: Context) = sp(c).getLong("pausedUntil", 0L)
    fun setPausedUntil(c: Context, t: Long) = sp(c).edit().putLong("pausedUntil", t).apply()
    fun isPaused(c: Context) = System.currentTimeMillis() < pausedUntil(c)
    fun clock(t: Long): String = java.text.DateFormat.getTimeInstance(java.text.DateFormat.SHORT).format(java.util.Date(t))

    fun setEnabled(c: Context, on: Boolean) = sp(c).edit().putBoolean("enabled", on).apply()
    fun nightOn(c: Context) = sp(c).getBoolean("nightOn", true)
    fun nightStart(c: Context) = sp(c).getInt("nightStart", 23)
    fun nightEnd(c: Context) = sp(c).getInt("nightEnd", 4)
    fun setNight(c: Context, on: Boolean, start: Int, end: Int) =
        sp(c).edit().putBoolean("nightOn", on).putInt("nightStart", start).putInt("nightEnd", end).apply()
    fun allowedPkg(c: Context): String? = sp(c).getString("allowedPkg", null)
    fun setAllowedPkg(c: Context, pkg: String?) = sp(c).edit().putString("allowedPkg", pkg).apply()

    // ---- Today's 3 priorities (reset automatically each new day) ----
    private fun today() = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(java.util.Date())
    const val MAX_TASKS = 10
    /** Pure: what moves to the next day — unfinished priorities; done and empty ones are dropped. */
    fun carryOver(texts: List<String>, done: List<Boolean>): List<String> =
        texts.indices.filter { texts[it].isNotBlank() && !done.getOrElse(it) { false } }.map { texts[it].trim() }

    private fun rollover(c: Context) {
        val p = sp(c)
        if (p.getString("tasksDate", "") == today()) return
        val n = p.getInt("taskCount", 3).coerceIn(1, MAX_TASKS)
        val keep = carryOver((0 until n).map { p.getString("task$it", "") ?: "" },
                             (0 until n).map { p.getBoolean("done$it", false) }).take(MAX_TASKS)
        val e = p.edit().putString("tasksDate", today())
        for (i in 0 until MAX_TASKS) e.remove("task$i").remove("done$i")
        keep.forEachIndexed { i, t -> e.putString("task$i", t) }
        e.putInt("taskCount", maxOf(3, keep.size)).apply()   // at least 3 lines, with blanks after the carried ones
    }
    fun taskCount(c: Context): Int { rollover(c); return sp(c).getInt("taskCount", 3).coerceIn(1, MAX_TASKS) }
    fun setTaskCount(c: Context, n: Int) { rollover(c); sp(c).edit().putInt("taskCount", n.coerceIn(1, MAX_TASKS)).apply() }
    fun taskText(c: Context, i: Int): String { rollover(c); return sp(c).getString("task$i", "") ?: "" }
    fun taskDone(c: Context, i: Int): Boolean { rollover(c); return sp(c).getBoolean("done$i", false) }
    fun setTask(c: Context, i: Int, text: String) { rollover(c); sp(c).edit().putString("task$i", text).apply() }
    fun setDone(c: Context, i: Int, done: Boolean) { rollover(c); sp(c).edit().putBoolean("done$i", done).apply() }

    /** Deletes row [i]; later rows move up. The list never drops below one row. */
    fun removeTask(c: Context, i: Int) {
        val n = taskCount(c)
        val e = sp(c).edit()
        for (j in i until n - 1) {
            e.putString("task$j", taskText(c, j + 1)).putBoolean("done$j", taskDone(c, j + 1))
        }
        e.remove("task${n - 1}").remove("done${n - 1}")
        if (n > 1) e.putInt("taskCount", n - 1)
        e.apply()
    }

    /** Drag-and-drop reorder: moves priority [from] to position [to]. */
    fun moveTask(c: Context, from: Int, to: Int) { rollover(c); moveRows(sp(c), listOf("task", "done"), taskCount(c), from, to) }

    /** Moves row [from] to [to] for every per-row key ("name0", "dates0", ...), keeping their types. */
    fun moveRows(p: android.content.SharedPreferences, prefixes: List<String>, count: Int, from: Int, to: Int) {
        if (from == to || from !in 0 until count || to !in 0 until count) return
        val all = p.all
        val rows = (0 until count).map { i -> prefixes.associateWith { all["$it$i"] } }.toMutableList()
        rows.add(to, rows.removeAt(from))
        val e = p.edit()
        rows.forEachIndexed { i, row ->
            row.forEach { (k, v) ->
                val key = "$k$i"
                when (v) {
                    null -> e.remove(key)
                    is String -> e.putString(key, v)
                    is Boolean -> e.putBoolean(key, v)
                    is Int -> e.putInt(key, v)
                    is Long -> e.putLong(key, v)
                }
            }
        }
        e.commit()
    }

    fun pendingTasks(c: Context): List<String> =
        (0 until taskCount(c)).filter { taskText(c, it).isNotBlank() && !taskDone(c, it) }.map { taskText(c, it).trim() }
}
