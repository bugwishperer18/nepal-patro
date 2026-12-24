# Nepal Patro

A modern Nepali calendar, panchang, forex, bullion, market-rate, and date-converter app by BugWhisperer.

## Features

- Full 2083 and 2084 BS calendar views with the calculated tithi, nakshatra, yoga, karana and moon sign of every day. 2084 dates are marked as expected.
- Clickable day details with festival, panchang, rashi, market notes, and personal notes.
- Dedicated pages for Calendar, Events, Tools, Rates, Gold/Silver, Date Converter, and Panchang.
- Nepali land metrics converter for Ropani, Aana, Paisa, Daam, Bigha, Kattha, Dhur, sq.ft, and sq.m.
- Loan EMI calculator with monthly EMI, total interest, payoff date, installment comparison, and loan-amendment impact.
- NRB-focused forex rates with buy and sell prices for USD, CNY, EUR, GBP, JPY, AUD, and CAD.
- Gold and silver price page with last updated date and clean table layout.
- BS to AD and AD to BS date converter for BS 1975-2099 using a vendored MIT-licensed converter library.
- Panchang source integration using the MIT-licensed `panchang-ts` calculation library for Kathmandu, Nepal.
- Auspicious time planner for purchase, investment, study, travel, and griha puja windows with configurable avoid filters.
- Daily, weekly, monthly, and yearly Rashifal views for every rashi, with free English daily/weekly/monthly refresh and original Nepali/yearly advisory guidance.
- Quick jump command palette for pages, tools, and rashi detail pages.
- Accessible light/dark appearance with remembered theme preference.
- Clear confidence notes for shubha sait, horoscope, and supported converter range.
- Source-health checks that mark stale or parser-fallback data instead of silently presenting it as live.
- Daily data refresh through a Vercel serverless endpoint with local cache fallback.
- Last successful prices, with their real date, when a price source is down.
- Installable offline web shell; live API responses remain outside service-worker caches.
- Automated security, source-health, and responsive-layout checks through GitHub Actions.
- Optional Electron desktop shell for macOS.

## Run Locally

```sh
npm run serve
```

Open `http://localhost:5173`.

## Run Desktop App

```sh
npm install
npm run electron
```

## Build the Android app

The app and its widgets are in [`android/`](android/README.md).

## Build macOS DMG

```sh
npm install
npm run dist:mac
```

The first macOS package target is an unsigned DMG for personal use and testing. Electron 44 requires macOS 13 Ventura or later. Hardened-runtime entitlements are included so the same package configuration can be signed and notarized later with the owner's Apple Developer credentials.

## Quality Checks

```sh
npm run check:all
npm run check:security:live
npm run audit:prod
npm run audit:tooling
```

The guardrail script validates daily data shape, required forex ordering, parser validators, security headers, API CORS/rate-limit protections, Electron hardening flags, vendored converter presence, and converter-range claims.

The production audit blocks moderate-or-higher findings. The tooling audit blocks high-or-critical findings. As of December 23, 2026, `npm audit` reports 0 vulnerabilities for both.

## Deploy

Deploy this repo to Vercel. The static app is served from the project root and the daily data endpoint is available at `/api/daily-data`.

## Developer

Built and maintained by BugWhisperer.

## Privacy

Nepal Patro does not require login or analytics. Browser preferences, same-day daily-data cache, and personal day notes are stored locally in browser storage. See [PRIVACY.md](PRIVACY.md).

## Data Confidence

Forex uses NRB's official [exchange rate API](https://www.nrb.org.np/api-docs-v1/) first and its public forex page as fallback, and shows the date NRB published. Fuel uses NOC's structured retail-price API first, then its public retail-price pages, then Hamro Patro's copy of the NOC prices, which the app names on the page. Gold/silver and Kalimati market data are fetched from named public pages. Complete data is reused for the day; if any source fails, the app checks again after 30 minutes. If a public source cannot be fetched or parsed safely, the app uses bundled fallback data and marks the source as needing review. Forex and gold data older than four days are marked stale even when the publisher page remains reachable. Panchang is calculated with the MIT-licensed `panchang-ts` library for Kathmandu, Nepal. English daily, weekly, and monthly Rashifal can refresh from Free Horoscope API when hosted; Nepali/yearly guidance remains original advisory content. Shubha sait is advisory. The BS/AD converter uses the vendored MIT-licensed `@remotemerge/nepali-date-converter` browser build for BS 1975-2099; confirm official records for legal documents.

## Third-Party Notices

- `@remotemerge/nepali-date-converter` by Madan Sapkota, MIT License. Vendored at `vendor/remotemerge-nepali-date-converter/`.
- `panchang-ts` by Ishank, MIT License. Used as the free offline Panchang calculation source.
- Free Horoscope API is used for hosted English daily, weekly, and monthly Rashifal refresh when available.
