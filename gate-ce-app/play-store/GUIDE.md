# Putting GATE Civil Mock Test on Google Play

This is the second app in the **USB10 AI** developer account. Most steps are the same as for Bhasha (see
`bhasha-app/play-store/GUIDE.md`); only the differences are listed here.

## What is already prepared

- A **Play version** with its own package name **`io.github.usb10ai.gatece`**, targeting Android 16 (API 36).
- It never checks for or downloads updates itself (Play does that) and has no APK download link.
- **Ads:** a banner on the home, results and instructor screens, never before or during a test, plus one full-screen ad right after a test is submitted (at most every 3 minutes).
- The APK on the website (`gate-ce/GATE-CE-MockTest.apk`) keeps package `in.gatece.mocktest`, its own update check and **no ads**.
- Privacy policy: https://usb10-ai.github.io/gate-ce/privacy.html
- Store text, icon, feature graphic and screenshots: in this folder (`listing.md`).

## 1. AdMob: add the GATE app (once)

Until this is done, the app shows Google's **test ads** (labelled "Test Ad", no earnings).

1. admob.google.com → **Apps → Add app → Android → "listed on a supported app store?" No** → name `GATE Civil Mock Test`.
2. **Ad units → Add ad unit → Banner**, name `Home banner`.
3. **Add ad unit → Interstitial**, name `Test submitted`.
4. Send the **App ID** (with `~`) and the two ad unit IDs (with `/`) to Claude, who puts them into `gate-ce-app/app/build.gradle.kts`.

The existing `https://usb10-ai.github.io/app-ads.txt` already covers this app (same AdMob account).

## 2. Build the bundle

GitHub → **Actions → Build GATE CE for Google Play → Run workflow** (branch `main`). It uses the **same upload key secrets as Bhasha**, so there is nothing new to add. Download the artifact **gate-ce-play-aab** → `GATE-CE-play-N.aab`.

Version code = `code` in `gate-ce/version.js` × 1000 + build number, so every Play build is higher than the last.

## 3. Create the app in Play Console

**Create app** → name `GATE Civil Mock Test & PYQ` · English · **App** · **Free**. Upload the `.aab` and accept Play App Signing.

## 4. "Set up your app" answers

| Section | Answer |
|---|---|
| Privacy policy | `https://usb10-ai.github.io/gate-ce/privacy.html` |
| App access | All functionality is available without special access. (Instructor mode is optional; if asked, give the default instructor password `admin123`.) |
| Ads | **Yes, my app contains ads** |
| Content rating | Category *Reference, News, or Educational*; answer **No** to everything else → *Everyone / 3+* |
| Target audience | **16–17 and 18+** (GATE candidates are engineering students and graduates) |
| Data safety | Same as Bhasha's "Data safety answers (ads)". The name, roll number and results typed into the app stay on the device and are **not** collected. |
| News app / Government app / Financial / Health | No / No / None / None |

**Policy note:** the store text and the app say "Not affiliated with GATE, IISc or the IITs". Keep it that way: Play rejects apps that look like official government or exam-body apps. The icon says "GATE CIVIL" without any IIT/IISc logo for the same reason.

## 5. Testing and production

Same as Bhasha: a **closed test with at least 12 testers for 14 days** (personal account), then apply for production. The same testers can join both apps' tests. Ask them to open each app every few days.
