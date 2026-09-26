# Nepal Patro Security Audit

Last reviewed: 2026-09-25

## Scope

This audit covers the static web app, Vercel serverless daily-data endpoint, Electron shell configuration, dependency posture, and production security headers for Nepal Patro.

Nepal Patro is a no-login public utility. It does not currently include user accounts, passwords, payment processing, file uploads, private APIs, or a database.

## Current Result

Baseline security posture: good for a public no-login static utility.

Not a substitute for a professional penetration test, signed desktop release review, or third-party supply-chain review.

Dependency audit result on 2026-08-04:

- `npm audit --audit-level=moderate --omit=dev`: found 0 vulnerabilities.
- `npm audit --audit-level=moderate`: initially found build/Electron tooling advisories, then `npm audit fix` updated the lockfile and the final full audit found 0 vulnerabilities.

Hardening continuation on 2026-08-09:

- Added serverless-friendly API rate-limit headers and request throttling.
- Added API query allowlisting.
- Added GitHub Actions security workflow.
- Added public `PRIVACY.md`.
- Re-ran `npm audit fix` for a new Electron advisory; final `electron` is `42.8.1` and `npm audit --audit-level=moderate` reports 0 vulnerabilities.

Release hardening on 2026-09-25:

- Updated vulnerable transitive `@xmldom/xmldom`, `fast-uri`, and `js-yaml` packages; the full dependency audit reports 0 vulnerabilities.
- Aligned GitHub Actions and Vercel with the project's Node.js 22 runtime.
- Added responsive Playwright checks for desktop, tablet, mobile, light mode, dark mode, dedicated routes, and offline launch.
- Added daily production validation for security headers, CORS, API rate-limit headers, snapshot freshness, data shape, and source-health metadata.
- Added an offline service worker that excludes `/api/` responses from its cache.
- Replaced the obsolete NOC `/petrol` source path with the official `/retailprice` page and added parser regression checks.
- Added bounded failover across official NOC HTTPS routes because NOC intermittently blocks individual serverless-source requests.
- Added NOC's structured `beta.noc.org.np/api/retail-prices` endpoint as the primary fuel source with strict schema, slug, price-range, and effective-date validation.
- Rebuilt and checksum-verified the unsigned arm64 macOS DMG.

## Controls In Place

- Restrictive CSP in `index.html` and Vercel response headers.
- HSTS enabled through `vercel.json`.
- `X-Content-Type-Options: nosniff`.
- `X-Frame-Options: DENY` plus CSP `frame-ancestors 'none'`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` disables camera, microphone, and geolocation.
- COOP and CORP headers are enabled.
- API remote fetches are HTTPS-only and host-allowlisted.
- API remote fetches use an abort timeout.
- API accepts only `GET`, `HEAD`, and `OPTIONS`.
- API CORS reflects only known Nepal Patro origins.
- API rejects unsupported query parameters.
- API returns `X-RateLimit-*` headers and throttles excessive requests per function instance.
- Remote data is validated/normalized before returning.
- Service-worker caching is same-origin and excludes the live-data API.
- Frontend rendering avoids unsafe HTML sinks.
- Electron keeps `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, and `webSecurity: true`.
- Electron denies permission prompts by default.
- Electron external navigation is intercepted and opened only for `http:`/`https:` URLs.

## Automated Checks

Run local static checks:

```sh
npm run check:all
npm run check:ui
```

Run live production security checks after deployment:

```sh
npm run check:security:live
```

Run dependency advisory checks:

```sh
npm audit --audit-level=moderate
```

GitHub Actions runs local guardrails, dependency auditing, and responsive UI checks on pushes and pull requests. A daily scheduled/manual job checks production headers and data-source health. Dependabot monitors npm and workflow dependencies.

## Remaining Risks

- Dependency advisories depend on npm registry availability and can change over time. Re-run `npm audit` before each release.
- `electron-builder` and `electron` are development/packaging dependencies with a larger dependency tree. Keep them updated.
- The macOS app is unsigned unless built with a signing and notarization workflow.
- Public data scraping can break when upstream websites change. Daily monitoring and visible source-health panels reduce, but do not eliminate, this risk.
- Daily-data API rate limiting is per warm function instance. Vercel/CDN caching reduces risk, but distributed abuse is better handled by Vercel Firewall or platform-level rate limits.
- Local notes are stored in browser `localStorage`; they are not encrypted and should not be used for sensitive personal data.

## Future Hardening

- Add Vercel Firewall or platform-level rate limiting for `/api/daily-data` if traffic grows.
- Sign and notarize the macOS build before public desktop distribution.
