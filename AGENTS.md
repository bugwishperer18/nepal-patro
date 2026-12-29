# AGENTS.md

## Project Overview

Nepal Patro is a static-first Nepali calendar and daily utility app with an optional Electron macOS shell. The product is maintained as BugWhisperer's public no-login toolkit for Nepali calendar, rates, panchang, land, loan, and planning workflows.

## Commands

```sh
npm run serve          # Static local server at http://localhost:5173
npm run check:all      # JS syntax, data/source/security/converter guardrails
npm run check:ui       # Responsive Playwright checks at desktop/tablet/mobile sizes
                       # Prefix PLAYWRIGHT_CHANNEL=chrome where Playwright cannot download a browser
npm run electron       # Launch Electron shell
npm run dist:mac       # Build unsigned macOS DMG
```

For DMG builds, prefer:

```sh
env ELECTRON_BUILDER_CACHE="$PWD/.cache/electron-builder" npm run dist:mac
```

For Vercel production deploys, run from this project directory only:

```sh
vercel deploy --prod --yes
```

Do not run Vercel from `~`; it tries to deploy the home directory.
For private-repository deployments, use the GitHub-verified commit identity `bugwishperer18 <134715597+bugwishperer18@users.noreply.github.com>` so Vercel does not block the build as an unknown collaborator.

## Architecture

- `index.html`, `styles.css`, and `app.js` are the primary static app. This is intentionally zero-build for the web surface.
- `calculators.js` holds the pure loan, savings, and land calculations. `scripts/validate-calculators.cjs` tests them.
- `service-worker.js` caches only the static app shell for offline launch. Never cache `/api/` responses there; the client owns daily-data freshness and fallback behavior.
- `api/daily-data.js` is the Vercel serverless data endpoint and also exports parser validators for `scripts/validate-data.cjs`.
- `data/daily-data.json` and `data/daily-data.js` are bundled offline fallback data for static file/Electron use.
- `vendor/remotemerge-nepali-date-converter/` contains the vendored MIT BS/AD converter and license. Do not replace it with a network dependency unless the offline app path is redesigned.
- `electron/main.cjs` is a hardened wrapper around the static app. Keep the desktop shell no-login and local-file friendly.
- `android/` is the Android app: the same web pages in a WebView, plus native home screen widgets. `android/README.md` explains it. The build copies the pages from the repository root, so never keep a second copy in `android/`.
- `android/app/src/main/assets/widget-data.json` is generated from `app.js` and `data/panchang-days.js`. After changing festivals, months or panchang data, run `npm run generate:android`; `check:all` fails when it is out of date.
- `BUILD_NOTES.md` is the detailed release/history record. Keep `AGENTS.md` shorter and operational.

## Codebase Map

`graphify-out/` holds a graphify map of the code, docs and artwork. Install its command with `uv tool install graphifyy==0.9.137` (the package name has a double y).

- Use it for wide questions: what a change affects (`graphify callers NAME --depth 2`), or how a feature spans files (`graphify query "..."`). For one name or a small fix, plain search is as quick.
- It is a snapshot and can miss links. `graphify tests` does not see the checks in `scripts/`, and `callers` can miss calls from the top level or event handlers, so read the code before relying on an answer.
- Refresh it after a batch of larger changes, not in every pull request, because each refresh adds about 3 MB of changed files to the history. Run `graphify update .` for code; it needs no model. Doc and artwork changes need the graphify skill, which is not in this repository. A fresh clone has no record of what was read before, so that means a full `/graphify .` run, about 325,000 tokens last time. Do it only when asked.

## Data Sources

- Forex: NRB's `api/forex/v1/rates` feed, with the NRB forex page as fallback; only `USD`, `CNY`, `EUR`, `GBP`, `JPY`, `AUD`, `CAD`; keep `USD` and `CNY` first.
- Gold/silver: Hamro Patro gold page; primary value is `Gold Hallmark - tola`.
- Fuel: prefer NOC's structured `beta.noc.org.np/api/retail-prices` feed, with the public retail-price page as official fallback and Hamro Patro's `/en/fuel` page as the last live source; always name Hamro Patro when it is used; use the `Kathmandu, Pokhara, Dipayal` rates and include petrol, diesel, and LP Gas.
- Market: Kalimati daily wholesale section; preserve large readable produce cards and search.
- Panchang: `panchang-ts` MIT calculation for Kathmandu, Nepal.
- Rashifal: Free Horoscope API can provide hosted English daily/weekly/monthly text. Nepali/yearly guidance remains original advisory content unless a license-clear Nepali feed is configured. Do not copy Nepali publisher horoscope text into the app.

When forex, gold, fuel, or market data cannot be read, the API returns the last successful read from Vercel Runtime Cache (`withLastGoodPrices`), then the bundled data. Both keep the `fallback` status.

All remote data must show source-health/fallback state instead of silently presenting stale bundled data as live.

## Product Patterns

- The look is ink and wash: white paper (night-blue in dark mode), ink lines, one red for dates and festivals, and colour from the paintings in `art/`. Gotu for headings and dates, Hind for text, both self-hosted in `fonts/`. No emoji, no small labels above headings, no cards for their own sake. Drawings are made by `scripts/art/`.
- The top bar has five groups; the pages in a group are listed in `sectionGroups` in `app.js`. On phones the bar sits at the foot of the screen.
- Calendar day details can use a modal, but the backdrop should only dim lightly.
- The homepage calendar should fit a whole month in the first loaded frame when practical.
- Bilingual support must update the whole visible site, including dynamically rendered cards.
- The API sends labels, dates and panchang names in English. Show them through `localizeToolText`, `formatSourceDate`, `formatPrice` and `localizeSaitLabel`, never as they arrive. Bundled data hides mistakes here, so check Nepali with live data too.
- Theme and display choices are remembered in `localStorage`.

## Gotchas

- `scripts/validate-data.cjs` intentionally scans for unsafe sinks like `innerHTML`, `insertAdjacentHTML`, `eval`, and `new Function`. Build DOM nodes with `textContent`.
- The BS/AD converter claim is limited to BS `1975-2099`; do not broaden marketing copy beyond the vendored library range.
- BS 2084 months carry `provisional: true` and must stay marked as expected until the government publishes the 2084 holiday list. Then correct the events and month lengths, and remove the flag.
- Never derive tithi, nakshatra, yoga, karana or muhurat times from the day number. Use `data/panchang-days.js`, written by `npm run generate:panchang`. `scripts/validate-calendar.mjs` checks it and the festival dates against official lists.
- Panchang/Shubha Sait are planning aids; high-stakes religious decisions must tell users to confirm with an official patro or priest.
- Land and loan tools are calculators only; keep legal/financial confirmation notices.
- Hind draws Nepali digits as Latin ones, so `styles.css` takes digits from Gotu. Chrome has no Nepali date names, so format dates with the helpers in `app.js`, not `toLocaleDateString("ne-NP")`.
- Masks and scripts from `file://` fail in the Mac app, so pen marks are background images, not `mask-image`.
- If Playwright browser automation fails in the sandbox, use the already installed browser via an escalated shell command.
- Project skill instructions live in both `.agents/skills/nepal-patro/` and `skills/nepal-patro/`; keep them in sync when changing project guidance.

## Security Requirements

- Keep the CSP in `index.html` restrictive.
- `api/daily-data.js` must fetch only allowlisted HTTPS hosts with timeouts and validators.
- Electron must keep `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, `webSecurity: true`, deny permissions by default, and open external HTTP(S) links through the system browser only.
- Run `npm run check:all` before handing off code changes.

## Release Notes

- Public repo: `https://github.com/bugwishperer18/nepal-patro.git`
- Production URL: `https://nepal-patro.vercel.app`
- Author/maintainer identity in package/docs: `BugWhisperer`
- User guide: the [GitHub wiki](https://github.com/bugwishperer18/nepal-patro/wiki), with the pages Home, Get the app, Prices and sources, and Common questions. Review it with each release, and when features, downloads or data sources change. GitHub keeps it apart from this repository, so merging a pull request does not update it. Keep technical notes in this repository, and ask before publishing wiki changes.
