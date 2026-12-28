package com.example.phonelimiter

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.graphics.Paint
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.view.ViewGroup
import android.widget.*

class MainActivity : Activity() {
    private var refreshAllowedHook: (() -> Unit)? = null
    private var summaryHook: (() -> Unit)? = null
    private val ui = android.os.Handler(android.os.Looper.getMainLooper())
    private val periodic = object : Runnable {
        override fun run() { summaryHook?.invoke(); statusHook?.invoke(); ui.postDelayed(this, 60_000L) }
    }
    private var habitsHook: (() -> Unit)? = null
    private var statusHook: (() -> Unit)? = null
    /** Top layer for the fireworks when everything is done. */
    private var fxLayer: FrameLayout? = null
    override fun onResume() { super.onResume(); Japa.ownScreensOpen++; refreshAllowedHook?.invoke(); statusHook?.invoke(); habitsHook?.invoke(); ui.postDelayed(periodic, 60_000L) }
    /** Pull today's steps from Samsung Health (via Health Connect), then auto-tick step habits. */
    @Suppress("unused") private fun syncSteps() {
        if (!Steps.hasStepHabit(this)) return
        Thread {
            if (HealthSteps.sync(this)) { Steps.autoTick(this); runOnUiThread { habitsHook?.invoke() } }
        }.start()
    }

    /** Ask for Steps permission; if Android doesn't show the request, explain how to allow it by hand. */
    private fun connectHealth() {
        try { startActivityForResult(HealthSteps.connectIntent(this), 8) } catch (e: Exception) { healthHelp() }
    }

    @Deprecated("Activity result API is fine for this simple app")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != 8) return
        Thread {
            val ok = HealthSteps.granted(this)
            if (ok && HealthSteps.sync(this)) Steps.autoTick(this)
            runOnUiThread {
                if (ok) { habitsHook?.invoke(); refreshAllowedHook?.invoke()
                    Toast.makeText(this, "Connected to Samsung Health steps ✅", Toast.LENGTH_SHORT).show() }
                else healthHelp()
            }
        }.start()
    }

    private fun healthHelp() {
        android.app.AlertDialog.Builder(this).setTitle("Allow Steps in Health Connect")
            .setMessage("Turn on Steps for Phone Limiter in Health Connect, then come back.\n\n" +
                "If it isn't listed: Settings → Security and privacy → More privacy settings → Health Connect → App permissions → Phone Limiter.\n\n" +
                "Also check Samsung Health → Settings → Health Connect: Steps should be shared.\n\n(${HealthSteps.status(this)})")
            .setPositiveButton("Open Health Connect") { _, _ ->
                // first entry point this phone can open
                HealthSteps.manageIntents(this).firstOrNull { runCatching { startActivity(it) }.isSuccess }
                    ?: Toast.makeText(this, "Open Samsung Health → Settings → Health Connect", Toast.LENGTH_LONG).show()
            }
            .setNegativeButton("Cancel", null).show()
    }

    /** Hydration: quick +250 ml glass / +500 ml bottle, or a custom amount / fix today's total. */
    private fun addWater(i: Int, goal: Int, done: () -> Unit) {
        val c = this
        val now = Habits.repsToday(c, i)
        fun add(ml: Int) {
            val total = now + ml
            val grown = Habits.setRepsToday(c, i, total)
            if (grown != null) Toast.makeText(c, "🎉 10-day streak! From tomorrow: $grown (streak starts again)", Toast.LENGTH_LONG).show()
            else Toast.makeText(c, "💧 +$ml ml · ${Steps.fmt(total)} / ${Steps.fmt(goal)} ml", Toast.LENGTH_SHORT).show()
            if (total >= goal && now < goal) Celebrate.tick(c, fxLayer, habits = true)
            Badges.onHabitToggled(c); UsageService.refresh(c); done()
        }
        val days = Habits.last7(c, i)
        val box = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL; setPadding(Ui.dp(c, 24), Ui.dp(c, 8), Ui.dp(c, 24), 0)
            addView(TextView(c).apply {
                textSize = 14f
                text = "Last 7 days (ml):\n" +
                    days.joinToString("   ") { (d, n) -> "${d.dayOfWeek.name.take(3).lowercase().replaceFirstChar { it.uppercase() }} $n" } +
                    "\nAverage: ${Math.round(days.sumOf { it.second } / 7.0)} ml"
            })
        }
        val dlg = android.app.AlertDialog.Builder(c)
            .setTitle("💧 Hydration — ${Steps.fmt(now)} / ${Steps.fmt(goal)} ml")
            .setView(box)
            .setNegativeButton("Close", null).create()
        listOf("🥛 Glass  +250 ml" to { add(250) }, "🍶 Bottle  +500 ml" to { add(500) },
               "✏️ Custom amount / edit today" to { enterReps(i, goal, done) }).forEach { (t, f) ->
            box.addView(Button(c).apply { text = t; isAllCaps = false; textSize = 16f; setOnClickListener { dlg.dismiss(); f() } },
                LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = Ui.dp(c, 6) })
        }
        dlg.show()
    }

    /** Dialog to log how many reps were done: "Add" adds to today's total, "Set total" replaces it. */
    private fun enterReps(i: Int, goal: Int, done: () -> Unit) {
        val c = this
        val now = Habits.repsToday(c, i)
        fun numField(value: String, h: String) = EditText(c).apply {
            inputType = android.text.InputType.TYPE_CLASS_NUMBER; hint = h; setText(value); setSelectAllOnFocus(true)
            minEms = 4
        }
        val todayField = numField(now.toString(), "0")
        val addField = numField("", "e.g. 20")
        fun row(label: String, f: EditText) = LinearLayout(c).apply {
            gravity = android.view.Gravity.CENTER_VERTICAL
            addView(TextView(c).apply { text = label; textSize = 16f }, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
            addView(f)
        }
        val form = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(Ui.dp(c, 24), Ui.dp(c, 8), Ui.dp(c, 24), 0)
            addView(row("Today so far (edit to fix)", todayField))
            addView(row("+ Add what you just did", addField))
        }
        fun save(total: Int) {
            val wasDoneByCount = now >= goal && Habits.doneToday(c, i)
            val grown = Habits.setRepsToday(c, i, total)
            // lowered below the target after it had ticked itself -> untick
            if (wasDoneByCount && total < goal) Habits.setDoneToday(c, i, false)
            if (grown != null) Toast.makeText(c, "🎉 10-day streak! From tomorrow: $grown (streak starts again)", Toast.LENGTH_LONG).show()
            else if (total >= goal && now < goal) Toast.makeText(c, "✅ ${Habits.name(c, i)} done!", Toast.LENGTH_SHORT).show()
            Badges.onHabitToggled(c); UsageService.refresh(c); done()
        }
        android.app.AlertDialog.Builder(c)
            .setTitle(Habits.name(c, i).trim())
            .setMessage(buildString {
                val days = Habits.last7(c, i)
                append("Last 7 days:\n")
                append(days.joinToString("   ") { (d, n) -> "${d.dayOfWeek.name.take(3).lowercase().replaceFirstChar { it.uppercase() }} $n" })
                append("\nAverage: ${Math.round(days.sumOf { it.second } / 7.0)}  ·  target: $goal")
                append("\n(Tomorrow's target = the higher of the two)")
            })
            .setView(form)
            .setPositiveButton("Save") { _, _ ->
                val base = todayField.text.toString().toIntOrNull() ?: 0
                val add = addField.text.toString().toIntOrNull() ?: 0
                save(base + add)
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    // ---- auto-scroll while dragging a row near the top/bottom of the screen ----
    private var mainScroll: ScrollView? = null
    private var dragEdge = 0
    private val autoScroll = object : Runnable {
        override fun run() {
            val sv = mainScroll ?: return
            if (dragEdge == 0) return
            sv.scrollBy(0, dragEdge * Ui.dp(this@MainActivity, 14))
            ui.postDelayed(this, 16L)
        }
    }
    /** Finger at screen y [rawY] during a drag: scroll when it is near an edge. */
    private fun dragAt(rawY: Float) {
        val sv = mainScroll ?: return
        val l = IntArray(2); sv.getLocationOnScreen(l)
        val zone = Ui.dp(this, 90)
        val edge = when { rawY < l[1] + zone -> -1; rawY > l[1] + sv.height - zone -> 1; else -> 0 }
        if (edge != dragEdge) { dragEdge = edge; ui.removeCallbacks(autoScroll); if (edge != 0) ui.post(autoScroll) }
    }

    /** The Reminders tab: today's count, the last 7 days, which apps, and each reminder's time. */
    private fun buildReminders(page: LinearLayout) {
        val c = this
        page.removeAllViews()
        val d0 = java.time.LocalDate.now()
        val log = ScreenTime.reminderLog(c, d0)
        val count = ScreenTime.reminders(c, d0)
        page.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Reminders today", 14f, Ui.MUTED))
            addView(Ui.text(c, "$count", 44f, bold = true))
            val y = ScreenTime.reminders(c, d0.minusDays(1))
            addView(Ui.text(c, when { count < y -> "▼ ${y - count} fewer than yesterday ($y)"; count > y -> "▲ ${count - y} more than yesterday ($y)"; else -> "Same as yesterday ($y)" }, 15f, Ui.MUTED))
            val days = (6 downTo 0).map { d0.minusDays(it.toLong()) }
            addView(BarChart(c).apply {
                unit = 1L; fmt = { it.toString() }
                values = days.map { ScreenTime.reminders(c, it).toLong() }
                labels = days.map { if (it == d0) "Today" else it.dayOfWeek.getDisplayName(java.time.format.TextStyle.SHORT, java.util.Locale.getDefault()) }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Ui.dp(c, 140)).apply { topMargin = Ui.dp(c, 12) })
        })
        // Today's reminders by hour
        page.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Today by hour", 18f, bold = true))
            val now = java.time.LocalTime.now().hour
            val perHour = LongArray(24).also { a -> log.forEach { r -> r.time.take(2).toIntOrNull()?.let { h -> if (h in 0..23) a[h]++ } } }
            val hours = (0..now).toList()
            addView(BarChart(c).apply {
                unit = 1L; fmt = { it.toString() }
                values = hours.map { perHour[it] }
                labels = hours.map { h -> if (h % 3 == 0 || h == now) "${h}h" else "" }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Ui.dp(c, 140)).apply { topMargin = Ui.dp(c, 8) })
            if (log.isEmpty() && count > 0) addView(Ui.text(c, "Times are kept from this update on.", 13f, Ui.MUTED))
        })
        val byApp = log.filter { it.app.isNotBlank() }.groupingBy { it.app }.eachCount().entries.sortedByDescending { it.value }
        if (byApp.isNotEmpty()) page.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Reminded while using", 18f, bold = true))
            byApp.take(8).forEach { (app, n) ->
                addView(LinearLayout(c).apply {
                    setPadding(0, Ui.dp(c, 6), 0, 0)
                    addView(Ui.text(c, app, 16f), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    addView(Ui.text(c, "$n×", 16f, Ui.MUTED))
                })
            }
        })
        page.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Today's reminders", 18f, bold = true))
            if (log.isEmpty()) addView(Ui.text(c,
                if (count > 0) "$count reminders today. Times are listed from now on (this build started keeping them)." else "No reminders yet today 👍",
                14f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 6), 0, 0) })
            log.asReversed().forEach { r ->
                addView(LinearLayout(c).apply {
                    setPadding(0, Ui.dp(c, 8), 0, 0)
                    addView(Ui.text(c, r.time, 16f, Ui.ACCENT, true), LinearLayout.LayoutParams(Ui.dp(c, 64), ViewGroup.LayoutParams.WRAP_CONTENT))
                    addView(Ui.text(c, r.kind + if (r.app.isNotBlank()) "  ·  ${r.app}" else "", 15f),
                        LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                })
            }
        })
    }

    /** Long habit/priority names wrap onto more lines instead of being cut off (Enter still just closes the keyboard). */
    private fun wrapText(e: EditText) {
        e.inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_FLAG_CAP_SENTENCES or
            android.text.InputType.TYPE_TEXT_FLAG_MULTI_LINE
        e.isSingleLine = false; e.maxLines = 5; e.setHorizontallyScrolling(false)
        e.imeOptions = android.view.inputmethod.EditorInfo.IME_ACTION_DONE
        e.setRawInputType(android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_FLAG_CAP_SENTENCES)
    }

    /** Green "✅ Done for today" banner shown at the top of a finished list. */
    private fun doneBanner(text: String) = Ui.text(this, "✅ $text", 17f, Color.parseColor("#4CD98A"), true).apply {
        background = Ui.rounded(Color.parseColor("#163A2A"), Ui.dp(this@MainActivity, 12).toFloat(), this@MainActivity)
        setPadding(Ui.dp(this@MainActivity, 14), Ui.dp(this@MainActivity, 12), Ui.dp(this@MainActivity, 14), Ui.dp(this@MainActivity, 12))
        layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
            topMargin = Ui.dp(this@MainActivity, 8); bottomMargin = Ui.dp(this@MainActivity, 4)
        }
    }

    /** The ⠿ grip: press and drag it to move a row. */
    private fun dragHandle() = TextView(this).apply {
        text = "⠿"; textSize = 22f; setTextColor(Ui.MUTED)
        setPadding(0, Ui.dp(this@MainActivity, 8), Ui.dp(this@MainActivity, 4), Ui.dp(this@MainActivity, 8))
    }

    /** Drag [row] by its [handle]; dropping it on another row calls [onMove](from, to). */
    @android.annotation.SuppressLint("ClickableViewAccessibility")
    private fun draggable(row: android.view.View, handle: android.view.View, index: Int, list: String, onMove: (Int, Int) -> Unit) {
        handle.setOnTouchListener { _, e ->
            if (e.action == android.view.MotionEvent.ACTION_DOWN) {
                row.startDragAndDrop(android.content.ClipData.newPlainText("row", index.toString()),
                    android.view.View.DragShadowBuilder(row), list to index, 0)
                row.alpha = 0.3f
            }
            true
        }
        row.setOnDragListener { v, e ->
            when (e.action) {
                android.view.DragEvent.ACTION_DRAG_STARTED -> (e.localState as? Pair<*, *>)?.first == list
                android.view.DragEvent.ACTION_DRAG_ENTERED -> { v.setBackgroundColor(Color.parseColor("#263449")); true }
                android.view.DragEvent.ACTION_DRAG_EXITED -> { v.background = null; true }
                android.view.DragEvent.ACTION_DROP -> {
                    v.background = null
                    ((e.localState as? Pair<*, *>)?.second as? Int)?.let { from -> if (from != index) onMove(from, index) }
                    true
                }
                android.view.DragEvent.ACTION_DRAG_LOCATION -> { val l = IntArray(2); v.getLocationOnScreen(l); dragAt(l[1] + e.y); true }
                android.view.DragEvent.ACTION_DRAG_ENDED -> { v.background = null; v.alpha = 1f; dragEdge = 0; true }
                else -> true
            }
        }
    }

    override fun onPause() { Japa.ownScreensOpen = (Japa.ownScreensOpen - 1).coerceAtLeast(0); ui.removeCallbacks(periodic); UsageService.refresh(this); super.onPause() }

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        requestPermissions(
            if (Steps.hasStepHabit(this) && android.os.Build.VERSION.SDK_INT >= 29)
                arrayOf(Manifest.permission.POST_NOTIFICATIONS, Manifest.permission.ACTIVITY_RECOGNITION)
            else arrayOf(Manifest.permission.POST_NOTIFICATIONS), 0)
        val c = this
        Water.ensureHabit(c)
        val stepLabelUpdaters = ArrayList<() -> Unit>() // live step counts in the habits list
        val root = LinearLayout(c).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Ui.BG)
            setPadding(Ui.dp(c, 20), Ui.dp(c, 48), Ui.dp(c, 20), Ui.dp(c, 32))
        }
        root.addView(Ui.text(c, "Phone Limiter", 30f, bold = true))
        root.addView(Ui.text(c, "Take breaks. Sleep at night.  ·  ${BuildConfig.VERSION_NAME}", 15f, Ui.MUTED))

        // Three tabs: Today (daily things), Reminders, Settings
        val today = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL }
        val remindersPage = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; visibility = android.view.View.GONE }
        val settingsPage = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; visibility = android.view.View.GONE }
        val tabToday = Ui.button(c, "Today"); val tabRem = Ui.button(c, "Reminders"); val tabSettings = Ui.button(c, "Settings")
        val pages = listOf(today, remindersPage, settingsPage); val tabs = listOf(tabToday, tabRem, tabSettings)
        fun showTab(t: Int) {
            pages.forEachIndexed { i, p -> p.visibility = if (i == t) android.view.View.VISIBLE else android.view.View.GONE }
            tabs.forEachIndexed { i, b -> b.background = Ui.rounded(if (i == t) Ui.ACCENT else Ui.CARD, 14f, c) }
            if (t == 1) buildReminders(remindersPage)
        }
        tabs.forEachIndexed { i, b -> b.setOnClickListener { showTab(i) }; b.textSize = 15f }
        root.addView(LinearLayout(c).apply {
            setPadding(0, Ui.dp(c, 8), 0, 0)
            tabs.forEachIndexed { i, b ->
                addView(b, LinearLayout.LayoutParams(0, Ui.dp(c, 46), 1f).apply {
                    if (i > 0) leftMargin = Ui.dp(c, 4); if (i < tabs.lastIndex) rightMargin = Ui.dp(c, 4)
                })
            }
        })
        root.addView(today); root.addView(remindersPage); root.addView(settingsPage)
        showTab(0)
        // Gyaan: scroll-and-learn ideas (merged from the Gyaan app). Time there isn't limited.
        today.addView(Ui.card(c).apply {
            addView(Ui.text(c, "📚 Gyaan", 18f, bold = true))
            addView(Ui.text(c, "Learn one small idea instead of scrolling. Doesn't count as phone time.", 14f, Ui.MUTED))
            addView(Ui.button(c, "Open Gyaan").apply { setOnClickListener { startActivity(Intent(c, GyaanActivity::class.java)) } })
        })

        // Status + start/stop
        val status = Ui.text(c, "", 18f, bold = true)
        val toggle = Ui.button(c, "")
        val hero = Ui.card(c).apply { addView(status); addView(toggle) }
        today.addView(hero)

        // Setup warning (shown on Today only when something needed is missing)
        val setupBanner = Ui.card(c).apply {
            background = Ui.rounded(android.graphics.Color.parseColor("#5A3A12"), 18f, c)
            addView(Ui.text(c, "⚠️ Setup incomplete. Tap to fix it in Settings.", 15f))
            setOnClickListener { showTab(1) }
        }
        today.addView(setupBanner)

        // Screen time summary + 7-day chart
        val stToday = Ui.text(c, "", 30f, bold = true)
        val stCompare = Ui.text(c, "", 14f, Ui.MUTED)
        val topApps = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; setPadding(0, Ui.dp(c, 10), 0, 0) }
        val chart = BarChart(c).apply {
            layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Ui.dp(c, 140)).apply { topMargin = Ui.dp(c, 12) }
        }
        today.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Screen time today", 14f, Ui.MUTED)); addView(stToday); addView(stCompare); addView(chart)
            addView(topApps)
        })
        fun refreshSummary() {
            // Reading a week of usage history can take a moment, so do it off the UI thread.
            Thread {
                val d0 = java.time.LocalDate.now()
                val days = (6 downTo 0).map { d0.minusDays(it.toLong()) }
                val accurate = Restriction.usageAccessGranted(c)
                val values = days.map { runCatching { ScreenTime.msFor(c, it) }.getOrDefault(ScreenTime.msOn(c, it)) }
                val top = runCatching { ScreenTime.systemPerApp(c, d0) }.getOrNull().orEmpty()
                    .entries.sortedByDescending { it.value }.filter { it.value >= 60_000L }.take(6)
                    .map { Restriction.appLabel(c, it.key) to it.value }
                runOnUiThread {
                    topApps.removeAllViews()
                    if (top.isNotEmpty()) topApps.addView(Ui.text(c, "Top apps today", 14f, Ui.MUTED).apply { setPadding(0, 0, 0, Ui.dp(c, 4)) })
                    top.forEach { (name, ms) ->
                        topApps.addView(LinearLayout(c).apply {
                            setPadding(0, Ui.dp(c, 3), 0, Ui.dp(c, 3))
                            addView(Ui.text(c, name, 15f), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                            addView(Ui.text(c, ScreenTime.format(ms), 15f, Ui.MUTED))
                        })
                    }
                    val t = values.last(); val y = values[values.size - 2]
                    stToday.text = ScreenTime.format(t)
                    val diff = t - y
                    val cmp = when {
                        !accurate -> "⚠️ Grant Usage access (Settings tab) for accurate screen time"
                        y == 0L -> "No data for yesterday"
                        diff <= 0 -> "▼ ${ScreenTime.format(-diff)} less than yesterday so far"
                        else -> "▲ ${ScreenTime.format(diff)} more than yesterday"
                    }
                    stCompare.text = cmp
                    chart.values = values
                    chart.labels = days.map { if (it == d0) "Today" else it.dayOfWeek.getDisplayName(java.time.format.TextStyle.SHORT, java.util.Locale.getDefault()) }
                }
            }.start()
        }
        summaryHook = { refreshSummary(); stepLabelUpdaters.forEach { it() } }
        refreshSummary()

        // Badges (card is added below the habits)
        val badgeCard = Ui.card(c)
        val badgeTitle = Ui.text(c, "", 18f, bold = true)
        badgeCard.addView(badgeTitle)
        badgeCard.addView(Ui.text(c, "Earn them with habits, priorities and breaks. Tap one to see its goal.", 14f, Ui.MUTED))
        val badgeGrid = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; setPadding(0, Ui.dp(c, 8), 0, 0) }
        badgeCard.addView(badgeGrid)
        fun refreshBadges() {
            Badges.check(c)
            Celebrate.check(c, fxLayer)
            val earned = Badges.earnedIds(c); val st = Badges.stats(c)
            badgeTitle.text = "Badges  ${earned.size}/${Badges.ALL.size}"
            badgeGrid.removeAllViews()
            Badges.ALL.chunked(3).forEach { rowBadges ->
                val row = LinearLayout(c)
                rowBadges.forEach { b ->
                    val got = b.id in earned
                    row.addView(LinearLayout(c).apply {
                        orientation = LinearLayout.VERTICAL; gravity = android.view.Gravity.CENTER
                        setPadding(Ui.dp(c, 4), Ui.dp(c, 8), Ui.dp(c, 4), Ui.dp(c, 8))
                        alpha = if (got) 1f else 0.3f
                        addView(Ui.text(c, b.emoji, 30f).apply { gravity = android.view.Gravity.CENTER })
                        addView(Ui.text(c, b.name, 12f, if (got) Color.WHITE else Ui.MUTED).apply { gravity = android.view.Gravity.CENTER })
                        setOnClickListener {
                            val (have, need) = b.progress(st)
                            val msg = if (got) "Earned! ${b.goal}." else "${b.goal}.\nProgress: ${minOf(have, need)} / $need"
                            android.app.AlertDialog.Builder(c).setTitle("${b.emoji} ${b.name}").setMessage(msg)
                                .setPositiveButton("OK", null).show()
                        }
                    }, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                }
                repeat(3 - rowBadges.size) { row.addView(android.view.View(c), LinearLayout.LayoutParams(0, 1, 1f)) }
                badgeGrid.addView(row)
            }
        }

        // Today's priorities: add as many as needed; ticked ones are struck out
        val prio = Ui.card(c)
        prio.addView(Ui.text(c, "Today's priorities", 18f, bold = true))
        prio.addView(Ui.text(c, "Shown on the break screen. Unfinished ones carry over to tomorrow; done ones are cleared.", 14f, Ui.MUTED))
        val list = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL }
        prio.addView(list)
        fun strike(field: EditText, done: Boolean) {
            field.paintFlags = if (done) field.paintFlags or Paint.STRIKE_THRU_TEXT_FLAG
                               else field.paintFlags and Paint.STRIKE_THRU_TEXT_FLAG.inv()
            field.setTextColor(if (done) Ui.MUTED else Color.WHITE)
        }
        lateinit var refreshTasks: () -> Unit
        refreshTasks = {
            list.removeAllViews()
            if (Celebrate.allPrioritiesDone(c)) list.addView(doneBanner("Done for today! All priorities complete."))
            for (i in 0 until Prefs.taskCount(c)) {
                val field = EditText(c).apply {
                    hint = "Priority ${i + 1}"; setText(Prefs.taskText(c, i)); textSize = 16f
                    setHintTextColor(Ui.MUTED); wrapText(this); background = null
                    addTextChangedListener(object : android.text.TextWatcher {
                        override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c2: Int) {}
                        override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c2: Int) {}
                        override fun afterTextChanged(s: android.text.Editable?) { Prefs.setTask(c, i, s.toString()) }
                    })
                }
                val box = CheckBox(c).apply {
                    isChecked = Prefs.taskDone(c, i)
                    setOnCheckedChangeListener { _, v ->
                        Prefs.setDone(c, i, v); strike(field, v); Badges.onPriorityToggled(c, v)
                        if (v) Celebrate.tick(c, fxLayer, habits = false)
                        refreshBadges(); UsageService.refresh(c)
                        if (v == Celebrate.allPrioritiesDone(c) || !v) list.post { refreshTasks() } // show/hide "Done for today"
                    }
                }
                strike(field, box.isChecked)
                val del = TextView(c).apply {
                    text = "✕"; textSize = 18f; setTextColor(Ui.MUTED)
                    setPadding(Ui.dp(c, 12), Ui.dp(c, 8), Ui.dp(c, 4), Ui.dp(c, 8))
                    setOnClickListener { Prefs.removeTask(c, i); refreshTasks() }
                }
                val handle = dragHandle()
                list.addView(LinearLayout(c).apply {
                    gravity = android.view.Gravity.CENTER_VERTICAL
                    addView(handle)
                    addView(box)
                    addView(field, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    addView(del)
                    draggable(this, handle, i, "prio") { from, to -> Prefs.moveTask(c, from, to); list.post { refreshTasks() } }
                })
            }
        }
        refreshTasks()
        prio.addView(Ui.button(c, "+ Add priority", Color.parseColor("#263449")).apply {
            setOnClickListener {
                if (Prefs.taskCount(c) < Prefs.MAX_TASKS) { Prefs.setTaskCount(c, Prefs.taskCount(c) + 1); refreshTasks() }
                else Toast.makeText(c, "Maximum ${Prefs.MAX_TASKS} priorities", Toast.LENGTH_SHORT).show()
            }
        })
        today.addView(prio)

        // Daily habits: kept every day, ticks reset daily, streak shown
        val habitCard = Ui.card(c)
        habitCard.addView(Ui.text(c, "Daily habits", 18f, bold = true))
        habitCard.addView(Ui.text(c, "Repeat every day. Ticks reset each morning; 🔥 is your streak. After a 10-day streak the numbers go up 10% from the next day and the streak starts again.", 14f, Ui.MUTED))
        val habitList = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL }
        habitCard.addView(habitList)
        lateinit var refreshHabits: () -> Unit
        refreshHabits = {
            stepLabelUpdaters.clear()
            if (Steps.autoTick(c) or Japa.autoTick(c)) refreshBadges()
            habitList.removeAllViews()
            if (Celebrate.allHabitsDone(c)) habitList.addView(doneBanner("Done for today! All habits complete."))
            if (Habits.count(c) == 0)
                habitList.addView(Ui.text(c, "No habits yet. e.g. Walk 30 min, Read 10 pages, Drink water", 14f, Ui.MUTED)
                    .apply { setPadding(0, Ui.dp(c, 10), 0, 0) })
            // Done habits drop to the bottom (your own order is kept inside each group)
            for (i in (0 until Habits.count(c)).sortedBy { Habits.doneToday(c, it) }) {
                val streak = Ui.text(c, "", 15f, Color.parseColor("#FFB347"))
                fun showStreak() { val n = Habits.streak(c, i); streak.text = if (n > 0) "🔥 $n" else "" }
                val field = EditText(c).apply {
                    hint = "Habit ${i + 1}"; setText(Habits.name(c, i)); textSize = 16f
                    setHintTextColor(Ui.MUTED); wrapText(this); background = null
                    addTextChangedListener(object : android.text.TextWatcher {
                        override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c2: Int) {}
                        override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c2: Int) {}
                        override fun afterTextChanged(s: android.text.Editable?) { Habits.setName(c, i, s.toString()) }
                    })
                }
                val box = CheckBox(c).apply {
                    isChecked = Habits.doneToday(c, i)
                    setOnCheckedChangeListener { _, v ->
                        val before = Habits.name(c, i)
                        val grown = Habits.setDoneToday(c, i, v)
                        if (Magic.isMagicHabit(before) && Magic.startArea(c) != null && Magic.doneToday(c) != v) {
                            Magic.markDone(c, v); habitList.post { refreshHabits() }
                        }
                        strike(field, v); showStreak(); Badges.onHabitToggled(c)
                        if (v) Celebrate.tick(c, fxLayer, habits = true)
                        refreshBadges(); UsageService.refresh(c)
                        habitList.postDelayed({ refreshHabits() }, 350L) // let the tick show, then move it
                        if (grown != null) Toast.makeText(c, "🎉 10-day streak! From tomorrow: $grown (streak starts again)", Toast.LENGTH_LONG).show()
                        if (Habits.name(c, i) != before) habitList.post { refreshHabits() }
                    }
                }
                strike(field, box.isChecked); showStreak()
                val del = TextView(c).apply {
                    text = "✕"; textSize = 18f; setTextColor(Ui.MUTED)
                    setPadding(Ui.dp(c, 12), Ui.dp(c, 8), Ui.dp(c, 4), Ui.dp(c, 8))
                    setOnClickListener {
                        android.app.AlertDialog.Builder(c).setMessage("Delete this habit and its streak?")
                            .setPositiveButton("Delete") { _, _ -> Habits.remove(c, i); refreshHabits() }
                            .setNegativeButton("Cancel", null).show()
                    }
                }
                val nameCol = LinearLayout(c).apply { orientation = LinearLayout.VERTICAL; addView(field) }
                Steps.goalOf(Habits.name(c, i))?.let { goal ->
                    val label = Ui.text(c, "", 13f, Ui.ACCENT).apply { setPadding(Ui.dp(c, 4), 0, 0, Ui.dp(c, 4)) }
                    fun show() {
                        label.text = when {
                            !Steps.permitted(c) && !Steps.fromHealth(c) -> "Allow Physical activity (Settings tab) to count steps automatically"
                            Steps.fromHealth(c) -> "👟 ${Steps.fmt(Steps.today(c))} / ${Steps.fmt(goal.toLong())} steps · 7-day avg ${Steps.fmt(Steps.avg7(c).toLong())} · synced ${Steps.syncedAt(c)} · tap to sync"
                            else -> "👟 ${Steps.fmt(Steps.today(c))} / ${Steps.fmt(goal.toLong())} steps · 7-day avg ${Steps.fmt(Steps.avg7(c).toLong())} · tap to sync with Samsung Health"
                        }
                    }
                    label.setOnClickListener {
                        if (!Steps.fromHealth(c)) { connectHealth(); return@setOnClickListener }
                        val days = Habits.last7(Steps.history(c), java.time.LocalDate.now())
                        android.app.AlertDialog.Builder(c).setTitle("👟 Steps, last 7 days")
                            .setMessage(days.joinToString("\n") { (d, n) ->
                                "${d.dayOfWeek.name.take(3).lowercase().replaceFirstChar { it.uppercase() }} ${d.dayOfMonth}:  ${Steps.fmt(n.toLong())}" } +
                                "\n\nAverage: ${Steps.fmt(Steps.avg7(c).toLong())}  ·  goal: ${Steps.fmt(goal.toLong())}" +
                                "\n(Tomorrow's goal = the higher of the two)" +
                                "\n\nLast synced with Samsung Health: ${Steps.syncedAt(c)}")
                            .setPositiveButton("OK", null)
                            .setNegativeButton("✏️ Enter") { _, _ ->
                                val input = EditText(c).apply { inputType = android.text.InputType.TYPE_CLASS_NUMBER; hint = "e.g. 5132" }
                                android.app.AlertDialog.Builder(c).setTitle("Steps in Samsung Health now")
                                    .setMessage("Type the number Samsung Health shows (it includes your watch). Later steps keep adding on top of it today.")
                                    .setView(input)
                                    .setPositiveButton("Save") { _, _ ->
                                        input.text.toString().replace(",", "").toLongOrNull()?.let {
                                            Steps.enterToday(c, it); Steps.autoTick(c); habitsHook?.invoke()
                                        }
                                    }.setNegativeButton("Cancel", null).show()
                            }
                            .setNeutralButton("🔄 Sync now") { _, _ ->
                                Thread {
                                    val ok = HealthSteps.sync(c)
                                    if (ok) Steps.autoTick(c)
                                    val names = mapOf(HealthSteps.SAMSUNG_HEALTH to "Samsung Health", "com.google.android.apps.fitness" to "Google Fit",
                                        "com.google.android.apps.healthdata" to "Health Connect", packageName to "Phone Limiter")
                                    val detail = HealthSteps.lastBreakdown.entries.sortedByDescending { it.value }
                                        .joinToString("\n") { "  ${names[it.key] ?: it.key}: ${Steps.fmt(it.value)}" }
                                    val msg = if (ok) "Today: ${Steps.fmt(Steps.today(c))} steps\n\nHealth Connect total: ${HealthSteps.lastAggregate?.let { Steps.fmt(it) } ?: "—"}" +
                                        "\nRecords by app:\n" + detail.ifEmpty { "  (none readable)" } +
                                        "\n\nIf Samsung Health still shows more, please send me a screenshot of this."
                                              else "Couldn't read steps: ${HealthSteps.lastError ?: "unknown reason"}"
                                    runOnUiThread {
                                        habitsHook?.invoke()
                                        android.app.AlertDialog.Builder(c).setMessage(msg).setPositiveButton("OK", null).show()
                                    }
                                }.start()
                            }.show()
                    }
                    show(); stepLabelUpdaters.add(::show)
                    nameCol.addView(label)
                }
                if (Water.isWater(Habits.name(c, i))) Habits.goalOf(Habits.name(c, i))?.let { goal ->
                    val ml = Habits.repsToday(c, i)
                    nameCol.addView(Ui.text(c, "💧 ${Steps.fmt(ml)} / ${Steps.fmt(goal)} ml (${ml * 100 / goal}%) · tap to add", 13f, Color.parseColor("#4FC3F7")).apply {
                        setPadding(Ui.dp(c, 4), 0, 0, Ui.dp(c, 4))
                        setOnClickListener { addWater(i, goal) { habitsHook?.invoke() } }
                    })
                } else Habits.goalOf(Habits.name(c, i))?.let { goal ->
                    nameCol.addView(Ui.text(c, "✍️ ${Habits.repsToday(c, i)} / $goal today · 7-day avg ${Math.round(Habits.last7(c, i).sumOf { it.second } / 7.0)} · tap to enter", 13f, Color.parseColor("#7FD1B9")).apply {
                        setPadding(Ui.dp(c, 4), 0, 0, Ui.dp(c, 4))
                        setOnClickListener { enterReps(i, goal) { habitsHook?.invoke() } }
                    })
                }
                if (Magic.isMagicHabit(Habits.name(c, i))) {
                    val t = Magic.today(c)
                    val label = when {
                        t == null -> "🪄 Choose Health / Money / Career · tap"
                        Magic.doneToday(c) -> "🪄 Day ${Magic.dayNumber(c)}: ${t.second.title} ✓ · tap"
                        else -> "🪄 Day ${Magic.dayNumber(c)}: ${t.second.title} — p${t.second.page} · tap to read"
                    }
                    nameCol.addView(Ui.text(c, label, 13f, Color.parseColor("#C9A7FF")).apply {
                        setPadding(Ui.dp(c, 4), 0, 0, Ui.dp(c, 4))
                        setOnClickListener { startActivity(Intent(c, MagicActivity::class.java)) }
                    })
                }
                Japa.goalOf(Habits.name(c, i))?.let { goal ->
                    nameCol.addView(Ui.text(c, "📿 ${Japa.roundsToday(c)} / $goal rounds · tap to count", 13f, Color.parseColor("#E0A458")).apply {
                        setPadding(Ui.dp(c, 4), 0, 0, Ui.dp(c, 4))
                        setOnClickListener { startActivity(Intent(c, CounterActivity::class.java)) }
                    })
                }
                val handle = dragHandle()
                habitList.addView(LinearLayout(c).apply {
                    gravity = android.view.Gravity.CENTER_VERTICAL
                    addView(handle)
                    addView(box)
                    addView(nameCol, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    addView(streak); addView(del)
                    draggable(this, handle, i, "habit") { from, to -> Habits.move(c, from, to); habitList.post { refreshHabits(); UsageService.refresh(c) } }
                })
            }
        }
        refreshHabits()
        habitsHook = { refreshHabits(); refreshBadges() }
        habitCard.addView(Ui.button(c, "+ Add habit", Color.parseColor("#263449")).apply {
            setOnClickListener {
                if (Habits.count(c) < Habits.MAX) { Habits.add(c); refreshHabits() }
                else Toast.makeText(c, "Maximum ${Habits.MAX} habits", Toast.LENGTH_SHORT).show()
            }
        })
        today.addView(habitCard)
        refreshBadges()
        today.addView(badgeCard)

        // Setup checklist: each permission the app needs, with a fix button
        val checklist = Ui.card(c)
        settingsPage.addView(checklist)
        fun refreshChecklist() {
            val pm = getSystemService(POWER_SERVICE) as android.os.PowerManager
            val needsUsage = Prefs.allowedPkg(c) != null
            val items = listOf(
                Triple("Notifications", getSystemService(android.app.NotificationManager::class.java).areNotificationsEnabled(),
                    Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName)),
                Triple("Appear on top (break screen over apps)", Settings.canDrawOverlays(c),
                    Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName"))),
                Triple("Battery: unrestricted", pm.isIgnoringBatteryOptimizations(packageName),
                    Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:$packageName"))),
                Triple("Samsung Health steps (Health Connect)", !Steps.hasStepHabit(c) || Steps.fromHealth(c), HealthSteps.connectIntent(c)),
                Triple("Physical activity (auto-tick step habits)", Steps.permitted(c) || !Steps.hasStepHabit(c),
                    Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName"))),
                Triple("Usage access (screen time" + (if (needsUsage) ", one-app restriction)" else ")"),
                    Restriction.usageAccessGranted(c), Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)))
            checklist.removeAllViews()
            checklist.addView(Ui.text(c, "Setup checklist", 18f, bold = true))
            items.forEach { (name, ok, fix) ->
                checklist.addView(LinearLayout(c).apply {
                    gravity = android.view.Gravity.CENTER_VERTICAL; setPadding(0, Ui.dp(c, 6), 0, Ui.dp(c, 6))
                    addView(Ui.text(c, (if (ok) "✅  " else "⚠️  ") + name, 15f, if (ok) Ui.MUTED else Color.WHITE),
                        LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    if (!ok) addView(Button(c).apply {
                        text = "Fix"; isAllCaps = false; setTextColor(Color.WHITE); background = Ui.rounded(Ui.ACCENT, 10f, c)
                        setOnClickListener { if (name.startsWith("Samsung Health")) connectHealth() else runCatching { startActivityForResult(fix, 7) } }
                    }, LinearLayout.LayoutParams(Ui.dp(c, 64), Ui.dp(c, 38)))
                })
            }
            setupBanner.visibility = if (items.all { it.second }) android.view.View.GONE else android.view.View.VISIBLE
        }
        refreshChecklist()

        // In-app updates
        settingsPage.addView(Ui.card(c).apply {
            addView(Ui.text(c, "App updates", 18f, bold = true))
            addView(Ui.text(c, "Installed: ${BuildConfig.VERSION_NAME}. New versions download straight into the app.", 14f, Ui.MUTED))
            addView(Ui.button(c, "Check for updates").apply { setOnClickListener { Updater.check(c, silent = false) } })
        })

        // Break reminder settings
        val limit = Ui.number(c, Prefs.limitMin(c))
        val brk = Ui.number(c, Prefs.breakMin(c))
        val pauseLen = Ui.number(c, Prefs.pauseMin(c))
        settingsPage.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Break reminder", 18f, bold = true))
            addView(Ui.row(c, "Remind after (minutes of use)", limit))
            addView(Ui.row(c, "Screen-off minutes = real break", brk))
            addView(Ui.row(c, "Pause button length (minutes)", pauseLen))
        })

        // Night mode settings
        val nightOn = Switch(c).apply { isChecked = Prefs.nightOn(c); setTextColor(Color.WHITE) }
        val ns = Ui.number(c, Prefs.nightStart(c)); val ne = Ui.number(c, Prefs.nightEnd(c))
        settingsPage.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Night mode", 18f, bold = true))
            addView(Ui.text(c, "Tells you not to use the phone at night.", 14f, Ui.MUTED))
            addView(LinearLayout(c).apply {
                gravity = android.view.Gravity.CENTER_VERTICAL
                addView(Ui.text(c, "Enabled", 15f).apply { layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f) })
                addView(nightOn)
            })
            addView(Ui.row(c, "Starts at (hour, 0-23)", ns))
            addView(Ui.row(c, "Ends at (hour, 0-23)", ne))
        })

        // One allowed app
        val allowedText = Ui.text(c, "", 15f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 10), 0, 0) }
        val usageBtn = Ui.button(c, "Grant usage access (needed)", Color.parseColor("#7A4B12"))
        val removeBtn = Ui.button(c, "Remove restriction", Color.parseColor("#5A2A36"))
        fun refreshAllowed() {
            val p = Prefs.allowedPkg(c)
            allowedText.text = if (p == null) "No restriction is set." else "Allowed app: ${Restriction.appLabel(c, p)}"
            removeBtn.visibility = if (p == null) android.view.View.GONE else android.view.View.VISIBLE
            usageBtn.visibility = if (p != null && !Restriction.usageAccessGranted(c)) android.view.View.VISIBLE else android.view.View.GONE
        }
        refreshAllowedHook = { refreshAllowed(); refreshTasks(); refreshHabits(); refreshBadges(); refreshSummary(); refreshChecklist() }
        usageBtn.setOnClickListener { startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)) }
        removeBtn.setOnClickListener { Prefs.setAllowedPkg(c, null); refreshAllowed(); refreshChecklist() }
        settingsPage.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Allow only one app", 18f, bold = true))
            addView(Ui.text(c, "When your break reminder is due, or at night, every app except the one you choose is blocked. Only one app can be allowed.", 14f, Ui.MUTED))
            addView(allowedText)
            addView(Ui.button(c, "Choose the allowed app").apply {
                setOnClickListener {
                    val pm = packageManager
                    val apps = pm.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
                        .map { it.activityInfo.packageName }.distinct().filter { it != packageName }
                        .map { it to Restriction.appLabel(c, it) }.sortedBy { it.second.lowercase() }
                    android.app.AlertDialog.Builder(c).setTitle("Choose the one allowed app")
                        .setItems(apps.map { it.second }.toTypedArray()) { _, i ->
                            Prefs.setAllowedPkg(c, apps[i].first); refreshAllowed()
                            if (!Restriction.usageAccessGranted(c)) startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS))
                        }.show()
                }
            })
            addView(usageBtn); addView(removeBtn)
        })
        refreshAllowed()

        fun save() {
            Prefs.set(c, limit.text.toString().toIntOrNull()?.coerceAtLeast(1) ?: 20,
                brk.text.toString().toIntOrNull()?.coerceAtLeast(1) ?: 5)
            Prefs.setPauseMin(c, (pauseLen.text.toString().toIntOrNull() ?: 120).coerceIn(1, 24 * 60))
            statusHook?.invoke()
            Prefs.setNight(c, nightOn.isChecked,
                (ns.text.toString().toIntOrNull() ?: 23).coerceIn(0, 23),
                (ne.text.toString().toIntOrNull() ?: 4).coerceIn(0, 23))
        }
        fun refresh() {
            val on = Prefs.enabled(c); val paused = on && Prefs.isPaused(c)
            status.text = when {
                !on -> "○ Monitoring is OFF"
                paused -> "⏸ Paused — turns back on at ${Prefs.clock(Prefs.pausedUntil(c))}"
                else -> "● Monitoring is ON"
            }
            status.setTextColor(when { !on -> Ui.MUTED; paused -> Color.parseColor("#FFB347"); else -> Color.parseColor("#4CD98A") })
            toggle.text = when { !on -> "Start monitoring"; paused -> "Resume now"; else -> "Pause for ${Prefs.pauseLabel(c)}" }
        }
        statusHook = ::refresh
        toggle.setOnClickListener {
            save()
            when {
                !Prefs.enabled(c) -> { Prefs.setEnabled(c, true); Prefs.setPausedUntil(c, 0L); UsageService.start(c) }
                Prefs.isPaused(c) -> Prefs.setPausedUntil(c, 0L)
                else -> Prefs.setPausedUntil(c, System.currentTimeMillis() + Prefs.pauseMs(c)) // auto-resumes
            }
            UsageService.refresh(c)
            refresh()
        }
        // Restart the service so changed settings take effect while running.
        settingsPage.addView(Ui.button(c, "Save settings", Color.parseColor("#263449")).apply {
            setOnClickListener {
                save()
                if (Prefs.enabled(c)) { UsageService.stop(c); UsageService.start(c) }
                Toast.makeText(c, "Saved", Toast.LENGTH_SHORT).show()
            }
        })
        refresh()
        mainScroll = ScrollView(c).apply {
            setBackgroundColor(Ui.BG); addView(root)
            // also follow the finger over parts of the page that aren't rows
            setOnDragListener { v, e ->
                when (e.action) {
                    android.view.DragEvent.ACTION_DRAG_STARTED -> true
                    android.view.DragEvent.ACTION_DRAG_LOCATION -> { val l = IntArray(2); v.getLocationOnScreen(l); dragAt(l[1] + e.y); true }
                    android.view.DragEvent.ACTION_DRAG_ENDED -> { dragEdge = 0; true }
                    else -> true
                }
            }
        }
        fxLayer = FrameLayout(c).apply { addView(mainScroll) }
        setContentView(fxLayer)
        fxLayer?.post { Celebrate.check(c, fxLayer) }
        if (b == null) Updater.check(this, silent = true) // quietly look for a newer build on launch
    }
}
