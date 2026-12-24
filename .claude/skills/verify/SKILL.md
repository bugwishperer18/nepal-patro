---
name: verify
description: Run Nepal Patro and confirm a change works end to end in the real app. Use before calling any change done.
---

# Verify Nepal Patro

```sh
npm ci
export PLAYWRIGHT_CHANNEL=chrome   # where Playwright cannot download a browser, as in Claude's cloud sessions
npm run check:all
npm run check:ui                   # starts its own server
```

Then serve the app with `npm run serve`, open the pages you changed, and look at screenshots: 1280 px and 390 px, light and dark, English and Nepali.

- The local server has no `/api/`, so it shows bundled data. For live-data changes, mock `/api/daily-data` as `tests/responsive-ui.spec.js` does, and include a failed source.
- For date, tithi, or festival changes, compare a few days with an official source and name it.
- Try the edge cases, not only the example you built for.
- Do not count a mocked or half-connected flow as working.

Report what you ran, what you saw, and what you could not check, such as the Mac app.
