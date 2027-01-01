# Sugar Dam (Android)

Offline Android app for the game in `../sugar-dam/`. `bundle-web.py` copies the game into the app at build time and builds
the font in, so the app needs no internet and asks for no permissions.

- **Build:** every push that touches the game or the app runs "Build Sugar Dam app". It makes a test APK, starts it on an
  emulator as a check, and makes the signed bundle (`.aab`) for Google Play.
- **Build locally:** `python3 bundle-web.py && gradle assembleDebug` (JDK 17, Android SDK 36)
- **Google Play steps:** `play-store/GUIDE.md`
- The font, Lilita One, is under the SIL Open Font License (`web/LILITA-ONE-LICENSE.txt`).
