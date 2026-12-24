# Nepal Patro Privacy Note

Last updated: 2026-12-24

Nepal Patro is designed as a no-login public utility. It does not ask for an account, password, email address, payment details, or location permission.

## What Stays On Your Device

The app uses your browser's local storage for convenience:

- display language
- light/dark theme
- BS/AD calendar preference
- daily data cache
- personal calendar notes that you type into day details

These notes are stored only in your browser on that device. They are not encrypted, so do not store sensitive personal, financial, medical, legal, or confidential information in notes.

Clearing browser site data for Nepal Patro removes these local settings and notes.

## Daily Data Fetching

The hosted app calls `/api/daily-data` to refresh public information such as forex, gold/silver, fuel, Kalimati market rates, Panchang calculation output, and source-health status.

The API does not require login and does not accept user-provided source URLs. It fetches only from allowlisted public sources, validates the response shape, and caches data for performance.

## Server Logs

Like most hosted sites, Vercel may process standard request metadata such as IP address, user agent, URL path, status code, and timing for operational logs and abuse protection. Nepal Patro does not add custom tracking scripts or analytics.

## Third-Party Links

Some source links open official or reference websites such as NRB, NOC, Kalimati, Hamro Patro, and package/license pages. Those sites have their own privacy practices.

## Android App

The Android app carries its own copy of the website's pages. Its only connection is to this site's `/api/daily-data`, for prices, when you open the app and about once an hour while a widget is on your home screen. It has no account, ads or tracking. Notes and settings stay on the phone and are not included in Android's backups, so uninstalling the app removes them.

## Desktop App

The Electron desktop app loads the local static app shell. It keeps Node integration disabled, uses sandboxing, denies permission prompts by default, and opens external links in the system browser.
