# SimKimika: BioChem Virtual Lab (Android app)

This folder wraps the offline simulator (`www/index.html`) as an Android app using Capacitor.
The app runs with no internet: everything lives inside `www/index.html`.

## What you need (one-time)
- Node.js 22 or newer
- Android Studio (includes the Android SDK and Java)

## Build the APK
```bash
npm install                 # installs Capacitor (the android/ project is already generated)
npx cap sync android        # copies www/ into the Android project
npx cap open android        # opens the project in Android Studio
```
In Android Studio, use **Build > Build App Bundle(s) / APK(s) > Build APK(s)**.
To test, plug in an Android phone with USB debugging on, or start an emulator, and press **Run ▶**.

## Updating the lab
The HTML version and the app use the same file. After you change the simulator:
1. Run `python3 build.py` in the project root (it also copies the build to `www/index.html`)
2. Run `npx cap sync android` and build again.

## Before publishing to Google Play
- Change `appId` in `capacitor.config.json` (e.g. `com.yourname.biochemlab`) **before** your first release.
  It can't be changed afterwards. If you change it, delete `android/` and run `npx cap add android` again.
- The SimKimika icons and splash screens are already in `android/app/src/main/res/`.
- The app is locked to landscape (`android:screenOrientation="sensorLandscape"` in `AndroidManifest.xml`).
- Create a signed release build via **Build > Generate Signed App Bundle / APK**.

## iOS (optional)
Needs a Mac with Xcode: `npm install @capacitor/ios && npx cap add ios && npx cap open ios`.

## Notes
- Student progress is saved on the device (localStorage).
- "Print / save report" works in browsers. Android WebViews don't support printing, so in the app
  students can screenshot the results, or you can add a PDF/share plugin later.
