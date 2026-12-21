# Putting Bhasha on Google Play: step by step

The code is already prepared for Play:

- A separate **Play version** of the app with package name `io.github.usb10ai.bhasha`.
- It targets Android 16 (API 36), as Play requires.
- It asks for **no permissions** (not even internet) and has no self-updater. Play handles updates.
- The website APK (`Bhasha.apk`) keeps working exactly as before, with its in-app updater.

You do these steps; nothing is uploaded to Google automatically.

---

## 1. Create a Google Play developer account (one time, US$25)

1. Go to https://play.google.com/console/signup and sign in with the Google account that should own the app.
2. Choose the account type:
   - **Personal**: easiest, but you must run a **closed test with at least 12 testers for 14 days in a row** before you can publish to everyone (step 7).
   - **Organization** (for example, under your institute): needs a D-U-N-S number. Organization accounts don't have the 12-tester rule.
3. Pay the one-time US$25 fee and complete identity verification (government ID; it can take a few days).

---

## 2. Create your upload key (one time, keep it safe)

Google re-signs the app with its own key (*Play App Signing*). You only need an **upload key** that proves uploads come from you.

You need `keytool`, which comes with Java (install a JDK such as https://adoptium.net if you don't have one).

```bash
keytool -genkeypair -v -keystore bhasha-upload.jks -alias bhasha \
  -keyalg RSA -keysize 2048 -validity 10000
```

It asks for a **keystore password**, your name and organisation details, then a **key password** (pressing Enter reuses the keystore password).

> **Back it up.** Store `bhasha-upload.jks` and both passwords somewhere safe, such as a password manager plus a USB stick. If you lose them, you can ask Google to reset the upload key, but it takes time.
> **Never commit the `.jks` file to the repository.**

---

## 3. Give the key to GitHub (as secrets)

First, turn the key file into text (base64):

| Computer | Command |
|---|---|
| Linux | `base64 -w0 bhasha-upload.jks > key.txt` |
| macOS | `base64 -i bhasha-upload.jks -o key.txt` |
| Windows (PowerShell) | `[Convert]::ToBase64String([IO.File]::ReadAllBytes("bhasha-upload.jks")) \| Out-File key.txt` |

Then on GitHub, open the repository **usb10-ai/usb10-ai.github.io** → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Add these four:

| Secret name | Value |
|---|---|
| `BHASHA_UPLOAD_KEYSTORE_BASE64` | the whole contents of `key.txt` |
| `BHASHA_UPLOAD_STORE_PASSWORD` | keystore password |
| `BHASHA_UPLOAD_KEY_ALIAS` | `bhasha` (or the alias you chose) |
| `BHASHA_UPLOAD_KEY_PASSWORD` | key password |

Delete `key.txt` afterwards.

---

## 4. Build the Play bundle (.aab)

1. On GitHub, open **Actions** → **Build Bhasha for Google Play** → **Run workflow** (branch `main`).
2. Wait about 5 minutes. Open the finished run and download the artifact **bhasha-play-aab**.
3. Unzip it to get `Bhasha-play-NN.aab`. This is the file you upload to Play.

If the run stops with "Add these repository secrets first", check the four names in step 3.

Every new upload must have a higher version number. The workflow uses the run number automatically, so just run it again for each update.

---

## 5. Create the app in Play Console

1. Play Console → **Create app**.
   - App name: `Bhasha: Learn Indian Languages`
   - Default language: English (United Kingdom) or English (United States)
   - App or game: **App** · Free or paid: **Free**
   - Accept the declarations.
2. When you upload the first `.aab`, accept **Play App Signing** (recommended, default).

---

## 6. Fill in "Set up your app" (Dashboard)

| Section | What to choose |
|---|---|
| **Privacy policy** | `https://usb10-ai.github.io/bhasha/privacy.html` |
| **App access** | All functionality is available without special access (no login). |
| **Ads** | No, the app does not contain ads. |
| **Content rating** | Fill in the questionnaire: category *Reference, News, or Educational*; answer **No** to violence, sexuality, language, drugs, gambling, user interaction/chat, sharing location, and purchases. Result should be *Everyone / 3+*. |
| **Target audience** | Choose **13–15, 16–17 and 18+**. If you include children under 13, the app also falls under Google's Families policy, which needs extra forms and review. |
| **News app** | No. |
| **Data safety** | *Does your app collect or share any of the required user data types?* → **No**. (Progress stays on the phone; nothing is sent anywhere.) |
| **Government app** | No. |
| **Financial features** | None. |
| **Health** | None. |
| **Store listing** | Copy from `listing.md` and upload the images in this folder. |

---

## 7. Testing, then production

**Personal account (12 testers, 14 days):**

1. **Testing → Closed testing → Create track** (for example, "Friends").
2. Add testers by email (a Google Group or an email list). You need **at least 12 people** who **opt in** using the link Play gives you and install the app. Colleagues and students work well. They must stay opted in for **14 days in a row**.
3. Create a release on that track, upload the `.aab`, write release notes ("First release"), and roll it out.
4. After 14 days, the Dashboard shows **Apply for production**. Answer the short questions about your test.
5. Once approved: **Production → Create new release**, upload the latest `.aab`, and roll out. First review usually takes a few days.

**Organization account:** you can go to **Production** (or an Internal test first, if you like) directly.

---

## 8. Releasing updates later

1. Make the changes and merge them into `main` (the website and the website APK update automatically as before).
2. Run **Build Bhasha for Google Play** again and download the new `.aab`.
3. Play Console → **Production → Create new release** → upload it → roll out.

Play users get the update through the Play Store; the in-app "Check for updates" button is hidden in the Play version.

---

## Reference: Google's rules this follows

- [Target API level requirements](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Device and Network Abuse policy (no self-updating outside Play)](https://support.google.com/googleplay/android-developer/answer/9888379)
- [Permissions and high-risk permissions](https://support.google.com/googleplay/android-developer/answer/12085295)
