# Nepal Patro Security Audit

Last reviewed: 2026-08-04

## Scope

This audit covers the static web app, Vercel serverless daily-data endpoint, Electron shell configuration, dependency posture, and production security headers for Nepal Patro.

Nepal Patro is a no-login public utility. It does not currently include user accounts, passwords, payment processing, file uploads, private APIs, or a database.

## Current Result

Baseline security posture: good for a public no-login static utility.

Not a substitute for a professional penetration test, signed desktop release review, or third-party supply-chain review.

Dependency audit result on 2026-08-04:

- `npm audit --audit-level=moderate --omit=dev`: found 0 vulnerabilities.
- `npm audit --audit-level=moderate`: initially found build/Electron tooling advisories, then `npm audit fix` updated the lockfile and the final full audit found 0 vulnerabilities.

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

## Remaining Risks

- Dependency advisories depend on npm registry availability and can change over time. Re-run `npm audit` before each release.
- `electron-builder` and `electron` are development/packaging dependencies with a larger dependency tree. Keep them updated.
- The macOS app is unsigned unless built with a signing and notarization workflow.
- Public data scraping can break when upstream websites change. Source health panels should remain visible.
- Daily-data API has no persistent rate limiter. Vercel/CDN caching reduces risk, but abusive refresh requests can still invoke the function.
- Local notes are stored in browser `localStorage`; they are not encrypted and should not be used for sensitive personal data.

## Future Hardening

- Add Vercel Firewall or platform-level rate limiting for `/api/daily-data` if traffic grows.
- Enable GitHub Dependabot alerts and security updates.
- Add a CI workflow that runs `npm run check:all`, `npm audit --audit-level=moderate`, and a post-deploy `check:security:live`.
- Sign and notarize the macOS build before public desktop distribution.
- Consider a separate privacy note explaining local notes and daily-data cache behavior.
