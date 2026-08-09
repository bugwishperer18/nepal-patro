# Nepal Patro Security Audit

Last reviewed: 2026-08-09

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
- Frontend rendering avoids unsafe HTML sinks.
- Electron keeps `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, and `webSecurity: true`.
- Electron denies permission prompts by default.
- Electron external navigation is intercepted and opened only for `http:`/`https:` URLs.

## Automated Checks

Run local static checks:

```sh
npm run check:all
```

Run live production security checks after deployment:

```sh
npm run check:security:live
```

Run dependency advisory checks:

```sh
npm audit --audit-level=moderate
```

GitHub Actions also runs local guardrails and dependency audit on pushes and pull requests. A scheduled/manual job can check live production security headers.

## Remaining Risks

- Dependency advisories depend on npm registry availability and can change over time. Re-run `npm audit` before each release.
- `electron-builder` and `electron` are development/packaging dependencies with a larger dependency tree. Keep them updated.
- The macOS app is unsigned unless built with a signing and notarization workflow.
- Public data scraping can break when upstream websites change. Source health panels should remain visible.
- Daily-data API rate limiting is per warm function instance. Vercel/CDN caching reduces risk, but distributed abuse is better handled by Vercel Firewall or platform-level rate limits.
- Local notes are stored in browser `localStorage`; they are not encrypted and should not be used for sensitive personal data.

## Future Hardening

- Add Vercel Firewall or platform-level rate limiting for `/api/daily-data` if traffic grows.
- Enable GitHub Dependabot alerts and security updates.
- Sign and notarize the macOS build before public desktop distribution.
