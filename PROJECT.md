# Nepal Patro Project

## Purpose

Nepal Patro is a no-login Nepali calendar and utility app for everyday Nepal-focused planning: calendar, events, panchang, rates, date conversion, land conversion, loan estimates, auspicious timing, and local notes.

## Current Surface

- Calendar covering BS 2083 and BS 2084, with 2084 marked as expected.
- BS/AD calendar toggle.
- English/Nepali site language toggle.
- Accessible light/dark mode with remembered preference.
- Calendar day modal with festival, tithi, nakshatra, yoga, karana, rashi, market note, and personal note.
- Dedicated pages for Calendar, Events, Tools, Rates, Gold/Silver, Market, Fuel, Horoscope, Date Converter, Land Converter, Finance Calculators, Panchang, and Shubha Sait.
- Finance calculators cover EMI, affordability, loan comparison, amendment impact, SIP, RD, cumulative FD, payout FD, and one local snapshot profile.
- Auspicious time planner for purchase, investment, study, travel, and griha puja with avoid filters.
- Rashifal with hosted English daily/weekly/monthly refresh, original Nepali/yearly advisory guidance, and detailed rashi pages.
- Cmd/Ctrl+K quick jump for pages, tools, and rashi detail pages.
- Daily data refresh using Vercel API plus local fallback for static/Electron.
- Installable offline web shell with live-data requests excluded from service-worker caching.
- Automated desktop, tablet, and mobile route/layout checks in GitHub Actions.

## Stack

- Static web app: `index.html`, `styles.css`, `calculators.js`, `app.js`
- Serverless API: `api/daily-data.js`
- Desktop shell: Electron in `electron/main.cjs`
- Packaging: `electron-builder`
- Hosting: Vercel
- Data validation: `scripts/validate-data.cjs`

## Data Confidence

The app is useful for planning, not authority. Always preserve visible notices and source-health panels for:

- daily rates
- panchang and shubha sait
- rashifal
- land conversion
- loan estimates
- date conversion range

Official or high-stakes decisions should be confirmed with the relevant official source, bank, land office, official patro, priest, or qualified professional.

## Data Refresh Model

The client checks browser storage before fetching. If the app has complete data from today, it reuses it. If any source was stale or unavailable, it checks again after 30 minutes. On first daily open or manual refresh, it fetches `/api/daily-data`. Static file and Electron use bundled fallback data if hosted API access fails.

## Source Inventory

| Area | Source | Notes |
| --- | --- | --- |
| Forex | NRB exchange rate API, then the NRB forex page | `USD`, `CNY`, `EUR`, `GBP`, `JPY`, `AUD`, `CAD`; no INR |
| Gold/Silver | Hamro Patro | Use `Gold Hallmark - tola` as primary |
| Fuel | NOC structured retail-price API, then official pages, then Hamro Patro's copy of NOC prices | `Kathmandu, Pokhara, Dipayal`; petrol, diesel, LP Gas |
| Vegetables/Fruit | Kalimati | Daily wholesale section |
| Panchang | `panchang-ts` | MIT, Kathmandu calculation |
| Rashifal | Free Horoscope API + original app guidance | English daily/weekly/monthly refresh when hosted; Nepali/yearly guidance remains original advisory content |
| BS/AD | Vendored converter | MIT, BS 1975-2099 |

## UX Principles

- Ink and wash: ink lines on paper, one red, colour from original paintings of Nepal, plain readable tables and controls.
- Nepali flag red/blue as accents, not a heavy theme.
- Avoid marketing pages; every page should be a usable tool.
- Keep mobile dense but calm. No horizontal overflow.
- Use direct pages for major tools; reserve modals for calendar day detail and lightweight previews.

## Known Limits

- BS/AD conversion is limited to BS 1975-2099.
- Full official 2084 lunar festival data should be updated only when a public patro is announced.
- Free licensed monthly Nepali Rashifal feed has not been found; do not republish Nepali publisher horoscope text without permission.
- September 2026 research found free DevDarsha Rashifal/Panchang endpoints, but its [terms](https://platform.devdarsha.com/terms) require a white-label agreement for applications that pass API calls through to users. [ShubhAI](https://www.shubh.live/developers) publishes a free keyed Panchang API without sufficiently explicit redistribution terms. Neither is enabled without written rights and a server-side key.
- No authoritative BS 2084 government/patro release was located as of September 27, 2026. Keep 2084 lunar festivals visibly provisional until one is published.
- Current macOS package targets macOS 13 Ventura or later and is unsigned and not notarized. Hardened runtime and Electron JIT entitlements are configured for a future signed build.

## Verification

Required before release-like handoff:

```sh
npm run check:all
npm run check:ui
npm audit --audit-level=moderate
```

Useful visual smoke check after frontend work:

```sh
npx -p playwright@1.57.0 node -e "const { chromium } = require('playwright'); (async()=>{ const b=await chromium.launch({headless:true}); const p=await b.newPage({viewport:{width:1280,height:900}}); await p.goto('file://' + process.cwd() + '/index.html'); await p.screenshot({path:'/tmp/nepal-patro.png'}); await b.close(); })();"
```

Use an escalated shell for Playwright if macOS blocks Chromium from the sandbox.
