# Contributing to Nepal Patro

Thanks for helping. Bug reports, data corrections, translations, and code are all welcome.

## Report a problem

Open an issue with the page, the date you were viewing, what you expected, and what you saw. For a wrong date, festival, or rate, link the official source you compared against.

Do not post security problems in a public issue. Follow [SECURITY.md](SECURITY.md).

## Set up

You need Node.js 22 and Python 3.

```sh
npm install
npm run serve
```

Open http://localhost:5173. The web app has no build step.

## Before you open a pull request

```sh
npm run check:all
npx playwright install chromium   # first time only
npm run check:ui
```

GitHub Actions runs these checks on every pull request. Keep each pull request to one change, explain why it is needed, and include a screenshot for visible changes. For larger changes, open an issue first.

## Project rules

- **Be honest about data.** Stale or fallback data must be labelled, never shown as live.
- **Use sources we are allowed to use.** Do not copy horoscope or patro text from publishers without permission.
- **Render data safely.** Build DOM nodes with `textContent`. The checks reject `innerHTML`, `eval`, and similar.
- **Keep both languages working.** Visible text needs English and Nepali.
- **Stay within known limits.** Date conversion covers BS 1975 to 2099. BS 2084 lunar festivals stay provisional until an official patro is published.
- **Keep it private.** No login, analytics, or tracking.

[PROJECT.md](PROJECT.md) covers the design and data sources. [AGENTS.md](AGENTS.md) covers the architecture in more detail.

## License

By contributing, you agree that your work is released under the [MIT License](LICENSE).
