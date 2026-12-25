# Nepal Patro for Android

The website's pages in an app, with six home screen widgets drawn in the same ink and wash style. Android 8.0 or later. No libraries, account, ads or tracking.

## How it fits together

- **Pages.** The build copies `index.html`, `app.js`, `art/` and the rest from the repository root. `MainActivity` serves them from inside the app at the website's own address, so they open without a connection. Only `/api/` goes to the network. A change to the website reaches the app with the next build.
- **`app-extras.js`** runs after the website's scripts, in the app only. It adds the "Add widgets" buttons, sharing and calendar export, and passes the chosen language and theme to the widgets.
- **Widgets.** `widget/Faces.kt` draws each widget on a canvas for its exact size, and `widget/Ink.kt` holds the colours, fonts and pen marks from `styles.css`. Each is drawn for light and dark, and `layout` and `layout-night` choose between them. A widget matches the pages' theme until someone picks Same as phone, Light or Dark on the Widgets screen. Each placed widget keeps its own look, stored under its id, so light and dark ones can stand side by side.
- **Calendar data.** `widget-data.json` comes from `npm run generate:android`. The panchang days end in 2028; after that the widgets leave the tithi out, as the website does.

## Hourly updates

`widget/Updates.kt` redraws every widget at each full hour in Nepal, which includes midnight, and reads the prices again when a connection is available. Android delays background work while a phone is idle or in battery saver, so an update can come late. The hourly alarm asks for a ten minute window, the shortest that Android allows without a special permission, and does not wake a sleeping phone. A second alarm at midnight does. Force stopping the app in Settings cancels its alarms until the app is opened again.

## Build

Needs JDK 17 or later and the Android SDK (`ANDROID_HOME`).

```sh
cd android
./gradlew testDebugUnitTest   # Dates, prices, and a picture of every widget in app/build/faces
./gradlew assembleDebug       # For trying it out
./gradlew assembleRelease     # Needs keystore.properties
```

`keystore.properties` holds `storeFile`, `storePassword`, `keyAlias` and `keyPassword`. Never commit it or the key. Android accepts an update only when it is signed with the same key, so keep a copy of both somewhere safe. Raise `versionCode` in `app/build.gradle.kts` for each release.

The widget picker's pictures in `drawable-nodpi/` are the `preview_*` files from `app/build/faces`, saved as WebP. The dark ones in `drawable-night-nodpi/` are the `night_preview_*` files, saved as `preview_*`.

The fonts are Gotu and Hind, under the SIL Open Font License (`fonts/` in the repository root).
