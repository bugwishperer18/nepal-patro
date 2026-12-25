# Changelog

## Unreleased

- New Android app with the website's pages inside it, and six home screen widgets that update every hour: Date, Today, Month, Next festival, Prices, and Sun and moon
- Each Android widget can be set to light, dark or the same as the phone on the Widgets screen, and phones in dark mode show dark pictures when you choose a widget
- New look in ink and watercolour: a painting for every month, a drawing on every page, and small ones for festivals, tools and the twelve rashi, in light and dark mode
- Pages are grouped into Calendar, Festivals, Prices, Tools and Panchang. On phones the menu sits at the foot of the screen
- The day window shows the kind of day, moon sign, sunrise and sunset, with a note about the festival
- The X closes the day window again on phones, in the browser and in the Android app
- The Android app keeps a note you are still writing when you come back to it after midnight in Nepal
- AD mode shows whole Gregorian months, such as 1 to 31 December, in the calendar, month picker, arrows and festival list. Before, it kept the Nepali month and started on 16 December
- Converting a Nepali date to an English one no longer gives the day before for people in the Americas
- Nepali mode now covers prices, dates, panchang names, calculator results, colours and screen reader labels
- Saved calculator results follow the chosen language
- English mode translates all the names on today's Kalimati list, and its Poush dates
- The land converter no longer shows an empty box for results of 1,000 or more
- Without internet, the Mac app shows the last prices it read, marked as saved. Before, it went back to the May 2026 prices built into the app

## 1.0.4 (2026-12-24)

- The calendar now shows the real tithi, nakshatra, yoga, karana and moon sign of each day. Before, these came from the day number, and the tithi was right on only 21 of the 365 days of BS 2083
- Shubha Sait now uses the real tithi, nakshatra and yoga, and shows each day's own muhurat times. It lowers the score when Rahu Kaal or another time to avoid overlaps the recommended time
- BS 2084 has all twelve months with holidays, festivals and observances, marked as expected
- Corrected wrong BS 2083 dates, including Mata Tirtha Aunsi, Guru Purnima, Nirjala Ekadashi and several international days, and added Nag Panchami, Kushe Aunsi, Indra Jatra, Jitiya and Kojagrat Purnima
- Removed the made-up lucky color and market note from the day details

## 1.0.3 (2026-12-23)

- When a price source is down, the app shows the last prices it read successfully, with their real date, instead of the older prices built into the app
- Custard apple and avocado appear as separate rows in market prices
- Brahma Muhurta is now calculated from the length of the night. It was 25 to 68 minutes late before, depending on the season
- The Mac app uses Electron 45

## 1.0.2 (2026-12-23)

- Forex rates now come from Nepal Rastra Bank's official exchange rate API, with its web page as backup and up to three tries when the bank's site drops a connection
- The forex page shows the date the bank published, and rates older than four days are marked stale
- If a price source is down when the app opens, the app checks again after 30 minutes instead of keeping saved prices all day
- Gold, fuel, market, and forex pages now say when prices are saved or stale
- Fuel prices use Hamro Patro's copy when Nepal Oil Corporation's site is unavailable, and the fuel page says so

## 1.0.1 (2026-12-23)

- Gold and silver prices are current again after Hamro Patro changed its page
- Forex, gold, and market prices are labelled as fallback when a source page cannot be read
- Removed the gold and silver charts, which showed fixed prices from April and May
- Removed the Gold Tajabi row from live prices, because it always showed Nrs. 0.00
- The Mac app is now built and opened on an Intel Mac before changes to it are merged. The Apple silicon app is built but has not been opened in testing

## 1.0.0 (2026-12-23)

First tagged release of Nepal Patro, a no-login Nepali calendar and daily utility app.

### Included

- Calendar for BS 2083 and the first month of BS 2084, with festivals, panchang, and personal notes
- BS to AD and AD to BS conversion for BS 1975 to 2099
- Forex, gold and silver, fuel, and Kalimati market prices from named public sources
- Land unit converter and finance calculators, including loan EMI
- Rashifal and auspicious time planner
- English and Nepali interface, with light and dark themes
- Installable web app that opens offline
- Optional macOS desktop app for macOS 13 or later, built from source

### Reliability and privacy

- Stale and fallback data is labelled instead of being shown as live
- Notes and preferences stay in the browser, with no login or analytics
- GitHub Actions checks data rules, dependencies, and desktop, tablet, and mobile layouts
- Patched dependencies used to build the macOS app

### Known limits

- BS 2084 lunar festivals are provisional until an official patro is published
- The macOS app is unsigned and not notarized, and this release has no prebuilt download
- Rates, panchang, and calculators are planning aids. Confirm important decisions with an official source
