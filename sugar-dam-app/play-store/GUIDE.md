# Putting Sugar Dam on Google Play

You already have the developer account (USB10 AI) and the upload key, so this is shorter than it was for Mor Bhasha.
Nothing is sent to Google automatically.

Package name: `io.github.usb10ai.sugardam`

## 1. Get the app file

1. The code must be on `main`, so that the privacy page is online.
2. GitHub → **Actions** → **Build Sugar Dam app** → open the newest run on `main` (or press **Run workflow**).
3. Download **sugar-dam-play-aab** and unzip it. You get `SugarDam-play-NN.aab`, the file for Google Play.

**sugar-dam-test-apk** is a test version to install on your own phone. Do not upload that one.

## 2. Create the app

Play Console → **Create app**

- Name: `Sugar Dam: 5 Puzzle Games`
- Language: English · **Game** · **Free**

## 3. Set up your app (Dashboard)

| Section | Answer |
|---|---|
| Privacy policy | `https://usb10-ai.github.io/sugar-dam/privacy.html` |
| App access | Everything is available without a login |
| Ads | **No**, no ads |
| Content rating | Category **Game**. Answer No to violence, sexual content, bad language, drugs, gambling, chat, location sharing and purchases |
| Target audience | **13–15, 16–17 and 18+**. If asked whether the store listing could appeal to children, answer **Yes** (it is a cartoon) |
| Data safety | Collects or shares user data: **No** |
| Advertising ID | **No** |
| Government, financial, health | No / none |
| Store settings | Game, Puzzle. Contact email `usb10ai@gmail.com` |
| Store listing | Copy from `listing.md` and upload the pictures in this folder |

If you would rather include children under 13, Google's Families rules apply and the review is stricter.

## 4. Test, then publish

Google asks newer personal accounts to run a closed test for each app before it can go public.

1. **Testing → Closed testing**: choose countries and add your tester list. The Mor Bhasha testers can be reused.
2. Create a release, upload the `.aab`, and send it for review.
3. At least **12 testers** must join with the link and stay in for **14 days in a row**. Invite 15 or more, in case some leave.
4. Then **Dashboard → Apply for production**. Once approved, create a **Production** release.

Rules: https://support.google.com/googleplay/android-developer/answer/14151465

## Updates later

Change `sugar-dam/`, merge into `main`, download the new `.aab` from the newest run, and upload it as a new release.
