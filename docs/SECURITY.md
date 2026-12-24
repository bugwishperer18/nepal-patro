# Threat model

What to protect, and what not to over-engineer. To report a vulnerability, see [SECURITY.md](../SECURITY.md). For the record of controls, see [SECURITY_AUDIT.md](../SECURITY_AUDIT.md).

## What we protect

- **Trust in the numbers.** A wrong rate, date, or tithi shown as live is the most likely real harm.
- **People's browsers.** Remote data must never run as code.
- **Personal notes.** They stay on the device, unencrypted, and the app says so.
- **The Mac.** The desktop app must not give web content access to the system.

## What we expect to go wrong

| Threat | Required defence |
| --- | --- |
| A source changes, fails, or returns nonsense | Validate shape and range, fall back, and label the fallback |
| A source returns markup or script | Build nodes with `textContent`, keep the CSP strict |
| Someone uses the API to fetch other sites | Fixed HTTPS allowlist, no source URLs from users |
| Someone floods the API | Rate limits, timeouts, caching |
| A dependency is compromised | Few dependencies, lockfile, audits in CI |
| Web content reaches Electron | Isolation, sandbox, no Node, permissions denied, external links in the browser |

## What does not apply today

There are no accounts, passwords, payments, uploads, or database, so do not add defences for them. A change that introduces one needs this page updated first and the maintainer's approval.

Rates and calendar data are public. Do not treat them as secret.

## Ask the maintainer first

Loosening the CSP, adding a source host, changing CORS or an Electron security setting, or adding a runtime dependency.
