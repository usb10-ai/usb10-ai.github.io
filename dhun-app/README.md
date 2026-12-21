# Dhun (Android)

Android app for the Dhun music player in `../dhun/`.
The web app (`index.html`, `engine.js`) is copied into the APK's assets at build time,
so changing the web app and pushing produces an updated APK.

## Get the APK (no Android Studio needed)
Every push that touches `dhun/index.html`, `dhun/engine.js` or `dhun-app/` runs the "Build Dhun APK" workflow,
which publishes `dhun/Dhun.apk` (linked from the home page). The APK is also attached
to each workflow run as the `dhun-apk` artifact.

## Build locally
```
mkdir -p app/src/main/assets/www && cp ../dhun/index.html ../dhun/engine.js app/src/main/assets/www/
gradle assembleDebug        # JDK 17, Android SDK 34
```

## Notes
- The page is served from `https://appassets.androidplatform.net/` (intercepted in `MainActivity`) instead of
  `file://`, so IndexedDB (your uploaded files), localStorage and requests to the Internet Archive work as on the web.
- Music keeps playing with the screen off: `PlaybackService` is a media-playback foreground service with a
  notification (previous / play-pause / next). Android 13+ asks for notification permission on first start.
- "Add music files" opens Android's file picker; files are copied into the app's own storage.
- Back closes the player, menus and pages first; on the home screen it sends the app to the background
  (music keeps playing) instead of closing it.
- In-app updates: each build also publishes `dhun/version.json` (version code = workflow run number, plus
  recent change notes). The app checks it when it opens (at most every 6 hours) and from Settings → App updates;
  "Update now" downloads `Dhun.apk` with Android's DownloadManager and opens the system installer. Android asks
  once for "Install unknown apps" permission. Apps installed before this feature must be updated by hand once.
- Ringtone maker: the page trims and renders a WAV clip and sends it in base64 chunks (`ringBegin`/`ringChunk`/`ringFinish`);
  the app saves it under Ringtones/Notifications/Alarms › Dhun via MediaStore and sets it with `RingtoneManager`
  after the person allows "Modify system settings" (asked once).
- Radio recording: "Record" streams the station straight into `Music/Dhun` (MediaStore; app folder on Android 9 and older).
- Follows the phone's light/dark mode.
- Signed with a fixed key (`app/debug.keystore`), so new versions install over old ones and keep your library.
  The version code is the workflow run number.
