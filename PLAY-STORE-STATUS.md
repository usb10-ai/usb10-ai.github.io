# Google Play: where things stand (22 Dec 2026)

Developer account **USB10 AI** (personal, trader), owner usbiswal.biswal@gmail.com. Contact email for stores: usb10ai@gmail.com.
Upload key = the four `BHASHA_UPLOAD_*` GitHub secrets (used for both apps). Keep the `.jks` backup safe.
AdMob publisher `pub-9373891093670764`; `app-ads.txt` is live at https://usb10-ai.github.io/app-ads.txt.

## Mor Bhasha (`io.github.usb10ai.bhasha`), renamed from "Bhasha" on 22 Dec 2026 because another Play app (SmallDreamz) already uses the title "Bhasha: Learn Indian Languages", code in `bhasha-app/`, web app in `bhasha/`
- Live on `main`. Play bundle: Actions → "Build Bhasha for Google Play" (artifact `bhasha-play-aab`). Version 1.0.6 uploaded.
- Real AdMob IDs built in. Ads not showing yet: AdMob account/app approval pending (normal).
- Play Console done: internal test (installed on owner's phone), privacy policy, app access, ads, content rating (3+),
  target audience 13+, data safety, financial/health/government, trader status, store settings, store listing.
- Store title is now "Mor Bhasha: Indian Languages": change the App name in Main store listing and upload the new feature graphic.
- NEXT: Closed testing - Alpha → select countries → tester email list (12+ Gmail addresses) → release from library (1.0.6)
  → Publishing overview → Send changes for review. Then 12 testers opted in for 14 days → apply for production.
- After going public: link the app in AdMob (Apps → Bhasha → App settings → Add app store details).
- Guide: `bhasha-app/play-store/GUIDE.md`, listing text and images: `bhasha-app/play-store/`.

## GATE Civil Mock Test & PYQ (`io.github.usb10ai.gatece`), code in `gate-ce-app/`, web app in `gate-ce/`
- Prepared on branch `ccr-96efe68e-pnc1th` (NOT yet merged to main): Play flavor with ads (banner on home/results,
  one ad after a submitted test), Android 16, privacy page `gate-ce/privacy.html`, version 3.0,
  workflow "Build GATE CE for Google Play", store material in `gate-ce-app/play-store/`.
- NEXT: merge into main, run the Play workflow, add the app in AdMob (Banner "Home banner", Interstitial
  "Test submitted") and put the 3 IDs into `gate-ce-app/app/build.gradle.kts`, then create the app in Play Console
  following `gate-ce-app/play-store/GUIDE.md`.

## Sugar Dam (`io.github.usb10ai.sugardam`), code in `sugar-dam-app/`, game in `sugar-dam/` (added 1 Jan 2027)
- Prepared on branch `claude/affectionate-edison-atlxxe` (not yet on main): offline app with no ads, no permissions and no data
  collection, privacy page `sugar-dam/privacy.html`, workflow "Build Sugar Dam app" (artifact `sugar-dam-play-aab`),
  store material in `sugar-dam-app/play-store/`. Uses the same upload key as the other apps.
- NEXT: merge into main, then create the app in Play Console following `sugar-dam-app/play-store/GUIDE.md`.

## Open question
- Change the contact email on both privacy pages (bhasha/privacy.html, gate-ce/privacy.html) and listing files
  from usbiswal.biswal@gmail.com to usb10ai@gmail.com? (owner to confirm the address)
