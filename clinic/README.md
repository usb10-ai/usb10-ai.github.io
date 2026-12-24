# Clinic appointments

Patients sign in and ask for a time. The doctor signs in, confirms requests, and runs the day.
Plain HTML and JavaScript on GitHub Pages; logins and data are in Firebase.

Try it without any setup: `clinic/?demo=doctor` and `clinic/?demo=patient` (made-up patients, kept in your browser).

## Switch on logins (once)

1. At <https://console.firebase.google.com>, create a project.
2. **Authentication → Sign-in method**: enable **Email/Password**. Under **Settings → Authorized domains**, add `usb10-ai.github.io`.
3. **Firestore Database**: create a database in production mode. Choose the location with care, since it can't be changed later (`asia-south1` is Mumbai).
4. **Firestore → Rules**: replace everything with the contents of `firestore.rules`, then publish. Do not skip this or use test mode: these rules are what keeps patient records private.
5. **Project settings → Your apps**: add a web app and copy its config into `config.js`. These values are public by design.
6. **Authentication → Users**: add the doctor's email and password, and copy the new **User UID**.
7. **Firestore → Data**: start a collection named `doctors`, with that User UID as the document ID (no fields needed). Only the console can add doctors.
8. Sign in as the doctor and set the clinic's hours in Settings.

## Who can see what

- **Doctor**: everything.
- **Patient**: their own details and visits, the clinic's hours, and which times are taken, without names. They can ask for one slot at a time and cancel their own visits. They can read and print their own prescriptions but not change them. They never see the doctor's notes or the allergy field.

## Good to know

- Taken times are published by the doctor's signed-in page. While no doctor is signed in, two patients can ask for the same time; the doctor then confirms one and is asked to choose another time for the second.
- Patients see a confirmation on their page. No email or SMS is sent; the doctor can send a WhatsApp reminder from a visit.
- Anyone can create a patient account with any name and phone number, so check identity before joining a login to an existing record.
- Prescriptions belong to a visit: write one while the patient is with the doctor or after. The app does not check doses, interactions or allergies. The printed sheet has a line to sign; pharmacies may refuse an unsigned one.
- Download a backup from Settings now and then.

## Tests

`node --test clinic/core.test.js`

`vendor/firebase.js` is the Firebase JS SDK 13.5.1 (auth and firestore), bundled with esbuild as the global `FB`.
