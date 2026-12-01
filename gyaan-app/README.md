# Gyaan (Android)

Offline Android app for the scroll-and-learn app in `../gyaan/`.
The web app (`index.html`, `ideas.js`) is copied into the APK's assets at build time,
so adding ideas to `gyaan/ideas.js` and pushing produces an updated APK.

## Get the APK (no Android Studio needed)
Every push that touches `gyaan/` or `gyaan-app/` runs the "Build Gyaan APK" workflow,
which publishes `gyaan/Gyaan.apk` (linked from the Gyaan page and the home page). The APK is also
attached to each workflow run as the `gyaan-apk` artifact.

## Build locally
```
mkdir -p app/src/main/assets/www && cp ../gyaan/index.html ../gyaan/ideas.js app/src/main/assets/www/
gradle assembleDebug        # JDK 17, Android SDK 34
```

## In-app updates
Each build also publishes `gyaan/version.json` (`code` = workflow run number = the APK's versionCode,
`name`, `notes` = the commit subject). On launch the app fetches it and, when a newer version exists,
shows an "Update available" banner. **Update now** downloads the APK inside the app and hands it to
Android's installer. Me → "Check for updates" checks on demand.

## Notes
- **Listen** uses the phone's text-to-speech engine (Android's WebView has no Web Speech API).
- **Share** opens Android's share sheet.
- Back closes a sheet, a stack or a tab first, and exits only from the feed.
- Follows the phone's light/dark mode (or the theme chosen in Me).
- Signed with a fixed key (`app/debug.keystore`), so new versions install over old ones and keep progress.
