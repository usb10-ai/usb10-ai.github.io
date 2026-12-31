package com.example.phonelimiter

import android.app.*
import android.content.*
import android.os.*
import android.provider.Settings
import android.os.PowerManager
import android.graphics.PixelFormat
import android.view.View
import android.view.WindowManager
import java.util.Calendar

class UsageService : Service() {
    private lateinit var tracker: SessionTracker
    private val handler = Handler(Looper.getMainLooper())
    private var ticks = 0
    private val detector by lazy { ForegroundDetector(this) }
    private var overlayIsRestriction = false
    private var overlayIsFocus = false
    private var lastAccrue = 0L
    private var lastTick = 0L

    /** Adds screen-on time since the last call to today's total. */
    private fun accrue() {
        val t = now()
        if (lastAccrue > 0) (t - lastAccrue).takeIf { it in 0..120_000L }?.let { ScreenTime.add(this, it) }
        lastAccrue = t
    }
    private val tick = object : Runnable {
        override fun run() {
            accrue()
            val t = now(); val dt = if (lastTick > 0) (t - lastTick).coerceIn(0L, 10_000L) else 0L; lastTick = t
            when {
                // Chanting on the counter screen is a break from the phone: fresh session after.
                Japa.counting -> tracker.restart(t)
                // Time in Phone Limiter itself doesn't count, and it never prompts or blocks itself.
                Japa.ownAppInUse -> tracker.exclude(dt)
                // Focus timer: block distracting apps, and no break prompts while studying.
                enforceFocus() -> {}
                else -> { check(); enforce() }
            }
            if (++ticks % 10 == 0) updateStatus()
            // every ~5 minutes of screen-on time, line steps up with Samsung Health
            // No background Health Connect sync (saves battery): it syncs when Phone Limiter is opened.
            handler.postDelayed(this, 3_000L)
        }
    }

    private val screenReceiver = object : BroadcastReceiver() {
        override fun onReceive(c: Context, i: Intent) {
            when (i.action) {
                Intent.ACTION_SCREEN_ON -> { lastAccrue = now(); lastTick = now(); tracker.onScreenOn(now()); updateStatus(); startTicking(); handler.postDelayed({ check() }, 1_500L) }
                Intent.ACTION_SCREEN_OFF -> { accrue(); lastAccrue = 0L; tracker.onScreenOff(now()); handler.removeCallbacks(tick) }
            }
        }
    }

    private fun now() = SystemClock.elapsedRealtime()

    // ---- step counter: auto-ticks "walk N steps" habits ----
    private var stepListening = false
    private val stepListener = object : android.hardware.SensorEventListener {
        override fun onSensorChanged(e: android.hardware.SensorEvent) {
            Steps.record(this@UsageService, e.values[0].toLong())
            if (Steps.autoTick(this@UsageService)) updateStatus()
        }
        override fun onAccuracyChanged(s: android.hardware.Sensor?, a: Int) {}
    }

    /** Not used: steps are only read when you tap Sync now (saves battery). */
    @Suppress("unused") private fun ensureStepListener() {
        if (stepListening || !Steps.permitted(this)) return
        val sm = getSystemService(SENSOR_SERVICE) as android.hardware.SensorManager
        val sensor = sm.getDefaultSensor(android.hardware.Sensor.TYPE_STEP_COUNTER) ?: return
        // Batched delivery (up to 1 min) keeps battery use low.
        stepListening = sm.registerListener(stepListener, sensor, android.hardware.SensorManager.SENSOR_DELAY_NORMAL, 60_000_000)
    }

    override fun onCreate() {
        super.onCreate()
        tracker = SessionTracker(Prefs.limitMin(this) * 60_000L, Prefs.breakMin(this) * 60_000L)
        val pm = getSystemService(POWER_SERVICE) as PowerManager
        if (pm.isInteractive) { lastAccrue = now(); tracker.onScreenOn(now()); startTicking() }
        registerReceiver(screenReceiver, IntentFilter().apply {
            addAction(Intent.ACTION_SCREEN_ON); addAction(Intent.ACTION_SCREEN_OFF)
        })
        val nm = getSystemService(NotificationManager::class.java)
        // Low (silent) importance so it shows on the lock screen; the old "min" channel is hidden there.
        nm.deleteNotificationChannel("status")
        nm.createNotificationChannel(NotificationChannel("today", "Today's habits (lock screen)", NotificationManager.IMPORTANCE_LOW).apply {
            lockscreenVisibility = Notification.VISIBILITY_PUBLIC; setShowBadge(false)
        })
        nm.createNotificationChannel(NotificationChannel("nudge", "Break reminders", NotificationManager.IMPORTANCE_HIGH))
        startForeground(1, statusNotification())
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_REFRESH -> updateStatus()
            ACTION_SNOOZE -> {
                tracker.snooze(now(), Habits.snoozeMs(this))
                getSystemService(NotificationManager::class.java).cancel(2)
            }
        }
        return START_STICKY
    }

    /** The always-on notification: today's open habits and priorities, readable on the lock screen. */
    private fun statusNotification(): Notification {
        val habits = Habits.pending(this); val prios = Prefs.pendingTasks(this)
        val lines = mutableListOf<String>()
        if (prios.isNotEmpty()) lines += "Priorities: " + prios.joinToString(", ")
        when {
            habits.isNotEmpty() -> lines += "Habits left: " + habits.joinToString(", ")
            Habits.count(this) > 0 -> lines += "✅ All habits done today"
        }
        Focus.phase(this)?.takeIf { it.kind != Focus.Kind.DONE }?.let {
            lines.add(0, if (it.kind == Focus.Kind.FOCUS) "🎯 Focusing — ${Focus.clock(it.leftMs)} left" else "☕ Focus break — ${Focus.clock(it.leftMs)} left")
        }
        if (Steps.hasStepHabit(this)) lines += "Steps today: ${Steps.fmt(Steps.today(this))}"
        val mins = if (::tracker.isInitialized) tracker.elapsedMs(now()) / 60_000L else 0L
        lines += if (Prefs.isPaused(this)) "⏸ Paused — back on at ${Prefs.clock(Prefs.pausedUntil(this))}"
                 else "On screen now: $mins min (break at ${Prefs.limitMin(this)})"
        val parts = mutableListOf<String>()
        if (prios.isNotEmpty()) parts += "${prios.size} priorit${if (prios.size == 1) "y" else "ies"}"
        if (habits.isNotEmpty()) parts += "${habits.size} habit${if (habits.size == 1) "" else "s"}"
        val title = if (parts.isNotEmpty()) parts.joinToString(" · ") + " left today" else "Phone Limiter"
        val open = PendingIntent.getActivity(this, 1, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        return Notification.Builder(this, "today")
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title).setContentText(lines.first())
            .setStyle(Notification.BigTextStyle().bigText(lines.joinToString("\n")))
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setOngoing(true).setOnlyAlertOnce(true).setContentIntent(open).build()
    }

    private fun updateStatus() {
        getSystemService(NotificationManager::class.java).notify(1, statusNotification())
    }

    private fun startTicking() { handler.removeCallbacks(tick); handler.postDelayed(tick, 3_000L) }

    private fun check() {
        if (Japa.ownAppInUse || Japa.counting || Prefs.isPaused(this)) return
        // With "allow only one app" set, the restriction screen takes over: it leaves the
        // allowed app usable and offers an "Open <app>" button, so no general break prompt.
        if (restrictionActive()) return
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        if (Prefs.nightOn(this) &&
            tracker.shouldNightNudge(now(), hour, Prefs.nightStart(this), Prefs.nightEnd(this))) {
            nudge("It's night time", "Don't use your phone. Go to sleep.", 0, true)
        } else if (tracker.also { it.nagIntervalMs = Habits.snoozeMs(this) }.shouldNudge(now())) {
            val mins = (tracker.elapsedMs(now()) / 60_000L).toInt()
            nudge("$mins minutes on your phone", "Put it down and take a break.", mins, false)
        }
    }

    /** Name of the app on screen now (for the reminder log). */
    private fun fgLabel(): String = runCatching {
        if (!Restriction.usageAccessGranted(this)) "" else detector.foreground()?.let { Restriction.appLabel(this, it) } ?: ""
    }.getOrDefault("")

    private fun nudge(title: String, text: String, mins: Int, night: Boolean) {
        ScreenTime.addReminder(this, if (night) "🌙 Night" else "⏸ Break · $mins min", fgLabel())
        val breakIntent = Intent(this, BreakActivity::class.java)
            .putExtra("minutes", mins).putExtra("night", night).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        val pi = PendingIntent.getActivity(this, 0, breakIntent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val n = Notification.Builder(this, "nudge")
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title).setContentText(text)
            .setContentIntent(pi).setFullScreenIntent(pi, true).setAutoCancel(true).build()
        getSystemService(NotificationManager::class.java).notify(2, n)
        (getSystemService(VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            .vibrate(VibrationEffect.createWaveform(longArrayOf(0, 300, 150, 300), -1))
        if (Settings.canDrawOverlays(this)) showOverlay(night, mins)
    }

    private var overlay: View? = null

    private fun dismissOverlay() {
        overlay?.let { v -> runCatching { (getSystemService(WINDOW_SERVICE) as WindowManager).removeView(v) } }
        overlay = null; overlayIsRestriction = false; overlayIsFocus = false
    }

    /** During a focus block, cover every app except Phone Limiter, calls, home and the chosen study apps. */
    private fun enforceFocus(): Boolean {
        if (!Focus.blocking(this)) { if (overlayIsFocus) dismissOverlay(); return false }
        tracker.restart(now()) // studying isn't "phone time"
        if (!Settings.canDrawOverlays(this) || !Restriction.usageAccessGranted(this)) return true
        val fg = detector.foreground() ?: return true
        val ok = fg in Focus.allowed(this) || !Restriction.shouldBlock(fg, packageName, Restriction.homePackage(this), packageName)
        if (ok) { if (overlayIsFocus) dismissOverlay(); return true }
        if (overlay != null) { if (overlayIsFocus) (overlay?.tag as? Runnable)?.run(); return true }
        val wm = getSystemService(WINDOW_SERVICE) as WindowManager
        val v = BreakView.buildFocus(this, Restriction.appLabel(this, fg),
            onBack = { dismissOverlay(); startActivity(Intent(this, FocusActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) },
            onHome = { dismissOverlay(); BreakActivity.goHome(this) })
        val lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.OPAQUE)
        runCatching { wm.addView(v, lp); overlay = v; overlayIsFocus = true }
        (getSystemService(VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            .vibrate(VibrationEffect.createOneShot(120, VibrationEffect.DEFAULT_AMPLITUDE))
        return true
    }

    private fun restrictionActive() = Prefs.allowedPkg(this) != null &&
        Settings.canDrawOverlays(this) && Restriction.usageAccessGranted(this)

    /** One-app restriction: when limited (or at night), cover every app except the allowed one. */
    private fun enforce() {
        if (Prefs.isPaused(this)) { if (overlayIsRestriction) dismissOverlay(); return }
        val allowed = Prefs.allowedPkg(this)
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        val night = Prefs.nightOn(this) && SessionTracker.isNight(hour, Prefs.nightStart(this), Prefs.nightEnd(this))
        val restricted = allowed != null && (night || tracker.isLimited(now()))
        if (!restricted) { if (overlayIsRestriction) dismissOverlay(); return }
        if (overlay != null || !Settings.canDrawOverlays(this) || !Restriction.usageAccessGranted(this)) return
        val fg = detector.foreground() ?: return
        if (!Restriction.shouldBlock(fg, allowed!!, Restriction.homePackage(this), packageName)) return

        val wm = getSystemService(WINDOW_SERVICE) as WindowManager
        val label = Restriction.appLabel(this, allowed)
        val v = BreakView.buildRestricted(this, label, night,
            onOpenAllowed = {
                dismissOverlay()
                packageManager.getLaunchIntentForPackage(allowed)?.let { startActivity(it.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
            },
            onHome = { dismissOverlay(); BreakActivity.goHome(this) },
            onSnooze = if (night) null else ({ dismissOverlay(); onStartCommand(Intent(ACTION_SNOOZE), 0, 0) }),
            onOpenApp = { dismissOverlay(); openSelf() })
        val lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.OPAQUE)
        runCatching { wm.addView(v, lp); overlay = v; overlayIsRestriction = true }
        ScreenTime.addReminder(this, if (night) "🔒 Blocked at night" else "🔒 Blocked", Restriction.appLabel(this, fg))
        (getSystemService(VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            .vibrate(VibrationEffect.createWaveform(longArrayOf(0, 300, 150, 300), -1))
    }

    private fun openSelf() {
        startActivity(Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_REORDER_TO_FRONT))
    }

    /** Drawn straight on top of every app (YouTube included) — no activity launch needed. */
    private fun showOverlay(night: Boolean, mins: Int) {
        if (overlay != null) return
        val wm = getSystemService(WINDOW_SERVICE) as WindowManager
        fun dismiss() { overlay?.let { runCatching { wm.removeView(it) } }; overlay = null }
        val v = BreakView.build(this, night, mins,
            onStop = { dismiss(); BreakActivity.goHome(this) },
            onSnooze = { dismiss(); onStartCommand(Intent(ACTION_SNOOZE), 0, 0) },
            onOpenApp = { dismiss(); openSelf() })
        val lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.OPAQUE)
        runCatching { wm.addView(v, lp); overlay = v }
    }

    override fun onDestroy() {
        overlay?.let { runCatching { (getSystemService(WINDOW_SERVICE) as WindowManager).removeView(it) } }
        if (stepListening) (getSystemService(SENSOR_SERVICE) as android.hardware.SensorManager).unregisterListener(stepListener)
        handler.removeCallbacks(tick); unregisterReceiver(screenReceiver); super.onDestroy()
    }

    override fun onBind(i: Intent?): IBinder? = null

    companion object {
        const val ACTION_SNOOZE = "com.example.phonelimiter.SNOOZE"
        const val ACTION_REFRESH = "com.example.phonelimiter.REFRESH"
        /** Redraw the lock-screen card after habits/priorities change (only if monitoring is on). */
        fun refresh(c: Context) { if (Prefs.enabled(c)) runCatching { c.startService(Intent(c, UsageService::class.java).setAction(ACTION_REFRESH)) } }
        fun start(c: Context, action: String? = null) =
            c.startForegroundService(Intent(c, UsageService::class.java).setAction(action))
        fun stop(c: Context) = c.stopService(Intent(c, UsageService::class.java))
    }
}
