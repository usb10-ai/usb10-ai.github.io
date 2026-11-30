# Phone Limiter (Android)

Nudges you after 20 minutes (configurable) of continuous phone use, and tells you to stay off the phone at night (default 11pm-4am, configurable).

**How "continuous" works:** the clock runs while the screen is on. Brief lock/unlock
cycles don't reset it; the screen must stay off for the break length (default 5 min) to count as a real break.

**What happens at the limit:** high-priority notification + vibration, and — if you grant
"Display over other apps" — a full-screen break screen. "OK" is disabled for 10 s; "5 more minutes" snoozes.
If ignored, it re-nags every 5 minutes.

## Get the APK (no Android Studio needed)
Push to GitHub → Actions → "Build Phone Limiter APK" → download `phone-limiter-debug-apk`, copy to your phone and install.

## Build locally
`cd phone-limiter && gradle assembleDebug` (JDK 17, Android SDK 34).

## Notes
- Android 13+: allow notifications when prompted.
- Some vendors (Xiaomi, Samsung, OnePlus…) kill background apps: set battery to "Unrestricted" for this app.
- **Daily habits:** a separate list that stays every day; ticks reset daily and each habit shows its 🔥 streak.
- **Today / Settings tabs**, a **screen time** summary with a 7-day chart, and a **setup checklist** that flags missing permissions.
- **Step habits tick themselves:** a habit like "walk 3000 steps" is ticked automatically from the phone's step counter.
- **Mahamantra counter:** a habit like "16 MM" opens a tap counter (108 beads per round, volume keys work too) and ticks itself at the goal.
- **Badges:** 13 achievements for habit streaks, perfect days, finished priorities, breaks taken and good nights.
- **Allow only one app:** pick one app in the app; after the limit (and at night) every other app is covered by a block screen. Needs "Usage access" + "Appear on top". "Remove restriction" clears it.
- Only screen state and the foreground app name are read, on-device; nothing leaves your phone.
