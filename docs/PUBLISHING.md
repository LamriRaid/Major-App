# Publishing Major and shipping updates

This guide covers the three things that make updates install smoothly over the old app,
then how to publish on GitHub and on Google Play.

## The three rules for updates

Android installs a new version **over** the old one, keeping all data, only when all three hold:

1. **Same app id** – `raid.major.app` (set in `capacitor.config.json` and
   `android/app/build.gradle`). Never change it.
2. **Same signing key** – the `signing-key` folder (`major-upload.jks` + `keystore.properties`).
   It was made on your computer by the build script the first time you built a release.
   **Back it up** to a USB stick and a private cloud drive. Never commit it to GitHub
   (`.gitignore` blocks it). If you lose it, phones can no longer update the app — users would
   have to uninstall (losing data unless they exported a backup) and install it again.
3. **Higher version number** – in `android/app/build.gradle`:
   ```gradle
   versionCode 1          // whole number: add 1 for every release (1, 2, 3 ...)
   versionName "1.0.0"    // what people see: 1.0.1 for fixes, 1.1.0 for new features
   ```

## Making a release build (Windows)

1. Edit the app in `www/`, then copy it into the Android project:
   `npx cap sync android` (needs Node.js), or ask Claude to package `app-source.zip`.
2. Raise `versionCode` and `versionName` in `android/app/build.gradle`.
3. Double-click **BUILD MAJOR APP.bat** in the `MajorApp` folder.
4. When it finishes, the Desktop folder **Major release** has:
   - `Major-x.y.z.apk` – install it on phones, attach it to a GitHub release.
   - `Major-x.y.z.aab` – upload it to Google Play.

With Android Studio instead: `cd android && gradlew assembleRelease bundleRelease`
(the signing key folder must sit next to the `android` folder).

## Publishing on GitHub

1. Commit and push your changes.
2. On the repository page: **Releases → Draft a new release**.
3. **Choose a tag** → type `v1.0.0` (match `versionName`) → *Create new tag*.
4. Title: `Major 1.0.0`. In the description list what changed.
5. Drag `Major-1.0.0.apk` into the attachments box, then **Publish release**.

The README's *Download* link always points to the latest release.

## Publishing on Google Play

One-time setup:
1. Create a developer account at https://play.google.com/console (one-time US$25 fee,
   identity verification). New personal accounts must run a **closed test with at least
   12 testers for 14 days** before they can publish to everyone.
2. **Create app** → name *Major*, default language, *App*, *Free*.
3. **Play App Signing**: accept the default (Google signs the app for users).
   Your `major-upload.jks` becomes the *upload key*. Keep it safe anyway; if it is lost,
   Google support can reset an upload key, which is not possible for the GitHub APK.
4. Fill in **App content**:
   - *Privacy policy*: `https://github.com/LamriRaid/major/blob/main/PRIVACY.md`
   - *Ads*: No ads.
   - *App access*: All functionality available without special access.
   - *Content rating*: complete the questionnaire (no violence, no user-to-user content).
   - *Target audience*: 13+ (or 18+).
   - *Data safety*: the app sends the city/country or coordinates the user types to
     api.aladhan.com to fetch prayer times. Declare **Location → Approximate location**,
     purpose *App functionality*, optional for the user, data encrypted in transit
     (HTTPS), not stored by you. Everything else: no data collected or shared.
     Read Google's current wording before submitting; the answers are your responsibility.
   - *Financial features*: none (the money tracker only records what the user types).
5. **Store listing**: short description (80 characters), full description, the 512×512 icon
   (`assets/icon-only.png` resized), a 1024×500 feature graphic and at least 2 phone
   screenshots (`docs/screenshots/`). Add French and Arabic translations of the listing if you like.

Each release:
1. **Testing → Closed testing** (first time) or **Production** → *Create new release*.
2. Upload `Major-x.y.z.aab`, add release notes, *Review release* → *Start rollout*.
3. Google reviews it (a few hours to a few days). Users get the update automatically.

Note: a phone that installed the GitHub APK cannot take Play updates for the same app (and the
other way round), because Google re-signs Play installs. Pick one source per phone; users can
switch by exporting a backup, reinstalling from the other source, and importing.
