# Graph Report - nepal-patro  (2026-12-29)

## Corpus Check
- 185 files · ~74,767 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: .xml 21, .woff2 6, (none) 5)

## Summary
- 1513 nodes · 3931 edges · 69 communities (56 shown, 13 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 443 edges (avg confidence: 0.9)
- Token cost: 325,117 tokens, input and output combined (document readers only; artwork review not counted)

## Community Hubs (Navigation)
- App State and Notes
- Festival, Tool and Rashi Drawings
- Android App Shell
- Daily Data API
- Folk Figure Drawing
- Nature and Object Drawing
- Monthly Paintings
- Page Rendering Core
- Loan and Land Calculators
- Widget Ink Rendering
- Widget Text and Art Layout
- Android Widget Classes
- Android Build Workflow
- Build Notes and Sources
- Site Pages and Navigation
- Events and Day Details
- Android Widget Settings Screen
- Android Widget Tests
- Security Audit and Headers
- Calendar Month View
- Data Validation Script
- Android Price Reader
- Widget Update Receiver
- Festival and Panchang Generation
- Security Workflow
- Calendar Grid Conversion
- Widget Background Jobs
- Android Calendar Model
- Android Calendar Tests
- Android Data Generator
- Privacy and Electron Security
- Daily Panchang Display
- Project Overview and Feeds
- Mac Packaging Config
- Calendar Validation
- Date Converter Page
- Agent Skill Guidance
- Widget Face Tests
- Contributor Guide and Principles
- Browser UI Tests
- Package Metadata
- Android Page Copy Build
- Per-Widget Look Settings
- Releases and Price Freshness
- NPM Scripts and Audits
- Art Render Pipeline
- Vendored Date Converter
- Widget Face Drawing
- Dependabot Schedule
- Widget Speech Text
- Mac Workflow and Check
- Mac Build Job
- Security Workflow Triggers
- Social Preview Generator
- Widget Update Scheduler
- Dependency Overrides
- Live Site Security Check
- Android Guide and Panchang
- Development Dependencies
- Ink and Wash Style
- Forex Feed
- Ink Filters
- Workflow Step Inputs
- Electron Build Dependencies
- Honest Offline Data
- Font Licenses

## God Nodes (most connected - your core abstractions)
1. `F()` - 65 edges
2. `K()` - 57 edges
3. `t()` - 38 edges
4. `Settings` - 32 edges
5. `C()` - 30 edges
6. `renderMonthPainting()` - 29 edges
7. `renderAll()` - 29 edges
8. `MainActivity` - 28 edges
9. `Scene` - 28 edges
10. `makeElement()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Brahma Muhurta Night Length Fix` --references--> `calculatePanchangReference()`  [INFERRED]
  CHANGELOG.md → api/daily-data.js
- `Daily Production Validation` --references--> `live-security`  [INFERRED]
  SECURITY_AUDIT.md → .github/workflows/security.yml
- `Android App` --references--> `MainActivity`  [INFERRED]
  CHANGELOG.md → android/app/src/main/kotlin/com/bugwhisperer/nepalpatro/MainActivity.kt
- `Android Home Screen Widgets` --references--> `WidgetsActivity`  [INFERRED]
  CHANGELOG.md → android/app/src/main/kotlin/com/bugwhisperer/nepalpatro/WidgetsActivity.kt
- `Android Home Screen Widgets` --references--> `Updates`  [INFERRED]
  CHANGELOG.md → android/app/src/main/kotlin/com/bugwhisperer/nepalpatro/widget/Updates.kt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Daily Data Fallback Chain** — docs_security_source_shape_and_range_validation, agents_last_good_prices_cache, agents_bundled_fallback_data, agents_source_health_and_fallback_state, project_daily_data_refresh_model [INFERRED 0.95]
- **Remote Content Defences** — agents_safe_dom_rendering_with_textcontent, agents_restrictive_content_security_policy, agents_allowlisted_https_source_hosts, docs_security_source_shape_and_range_validation, docs_security_api_abuse_defences, agents_hardened_electron_shell [EXTRACTED 1.00]
- **Consumers of Calculated Panchang** — agents_calculated_panchang_for_kathmandu, project_auspicious_time_planner, agents_generated_android_widget_data, android_readme_home_screen_widgets [INFERRED 0.75]
- **Daily Data API Protections** — security_allowlisted_source_fetching, security_audit_api_rate_limiting, security_audit_api_query_allowlisting, security_audit_cors_origin_restriction [INFERRED 0.85]
- **Daily Price Sources** — build_notes_forex_tool, build_notes_gold_and_silver_tool, build_notes_fuel_tool, build_notes_kalimati_market_tool [INFERRED 0.85]
- **Price Resilience Flow** — changelog_last_good_price_reads, changelog_offline_last_read_prices, changelog_hamro_patro_fuel_backup, changelog_nrb_forex_rate_api, changelog_stale_rate_label [INFERRED 0.85]
- **Daily price pages with a shared refresh** — index_rates, index_gold_silver, index_market, index_fuel, app_forcerefreshdailydata [INFERRED 0.95]
- **Finance calculators driven by one render pass** — index_finance_emi, index_finance_compare, index_finance_amendment, index_finance_affordability, index_finance_sip, index_finance_rd, index_finance_fd, app_renderloancalculator [INFERRED 0.95]
- **Local scripts loaded in order for the zero-build page** — data_daily_data, vendor_remotemerge_nepali_date_converter_ndc_browser, data_panchang_days, calculators, app [EXTRACTED 1.00]

## Communities (69 total, 13 thin omitted)

### Community 0 - "App State and Notes"
Cohesion: 0.04
Nodes (69): adMonths, appSections, avoidLabels, bsMonthNames, closeCommandPalette(), closeModal(), commandBackdrop, commandList (+61 more)

### Community 1 - "Festival, Tool and Rashi Drawings"
Cohesion: 0.06
Nodes (58): getFestivalDrawing(), makeDrawing(), Festival drawing: bangles, Festival drawing: book and quill, Festival drawing: bowls of colour powder, Festival drawing: garlanded cow, Festival drawing: oil lamps, Festival drawing: steaming pot and ring breads (+50 more)

### Community 2 - "Android App Shell"
Cohesion: 0.06
Nodes (4): MainActivity, ServiceWorkerClient, Pages, PageBridge

### Community 3 - "Daily Data API"
Cohesion: 0.09
Nodes (44): buildDailyData(), buildFuelData(), cacheControlFor(), calculatePanchangReference(), chooseFuelSource(), cleanText(), currencyLabels, enforceRateLimit() (+36 more)

### Community 4 - "Folk Figure Drawing"
Cohesion: 0.12
Nodes (46): cast, bricks(), bunting(), clip(), dhaka(), DK, ell(), F() (+38 more)

### Community 5 - "Nature and Object Drawing"
Cohesion: 0.11
Nodes (46): Nepal skyline from mountains to plains, Site footer, at(), C(), circ(), garland(), K(), pillar() (+38 more)

### Community 6 - "Monthly Paintings"
Cohesion: 0.12
Nodes (41): renderMonthPainting(), setMonthPainting(), Asar painting: planting rice in the rain, Asar painting: planting rice in the rain (phone size), Asar painting: planting rice in the rain (small size), Asoj painting: bamboo swing and kites, Asoj painting: bamboo swing and kites (phone size), Asoj painting: bamboo swing and kites (small size) (+33 more)

### Community 7 - "Page Rendering Core"
Cohesion: 0.16
Nodes (40): clearNode(), formatPrice(), formatSourceDate(), getCommandItems(), getHoroscopeActionPlan(), getHoroscopeCardInsights(), getHoroscopeDetailBlocks(), getLocalizedRashi() (+32 more)

### Community 8 - "Loan and Land Calculators"
Cohesion: 0.11
Nodes (36): addMonths(), formatLandValue(), getNumberValue(), renderLandConverter(), renderLoanCalculator(), roundLandValue(), Family saving coins at a table, Two people measuring terraces with a rope (+28 more)

### Community 9 - "Widget Ink Rendering"
Cohesion: 0.17
Nodes (13): date(), festival(), garland(), land(), month(), moon(), pad(), prices() (+5 more)

### Community 10 - "Widget Text and Art Layout"
Cohesion: 0.08
Nodes (6): Align, CENTER, LEFT, RIGHT, Art, DigitSpan

### Community 11 - "Android Widget Classes"
Cohesion: 0.11
Nodes (21): DateWidget, FestivalWidget, MonthWidget, PatroWidget, PricesWidget, SkyWidget, TodayWidget, WidgetEvents (+13 more)

### Community 12 - "Android Build Workflow"
Cohesion: 0.07
Nodes (27): name, runs-on, steps, jobs, build, name, on, pull_request (+19 more)

### Community 13 - "Build Notes and Sources"
Cohesion: 0.10
Nodes (27): fetchFreeHoroscopeFeed(), parseMarket(), converterMaxAdDate, converterMinAdDate, Nepal Patro Build Notes, BS 1975-2099 Range, BS AD Date Converter, Day Detail Modal (+19 more)

### Community 14 - "Site Pages and Navigation"
Cohesion: 0.11
Nodes (29): applyDailyData(), forceRefreshDailyData(), getSaitAvoidOptions(), getSaitRecommendations(), horoscopePeriodButtons, languageButtons, navLinks, saitEventProfiles (+21 more)

### Community 15 - "Events and Day Details"
Cohesion: 0.15
Nodes (30): downloadTextFile(), escapeIcsText(), exportUpcomingEvents(), formatAdMonthName(), formatBsDate(), formatBsNumber(), formatCompactAdDate(), formatCountdown() (+22 more)

### Community 16 - "Android Widget Settings Screen"
Cohesion: 0.08
Nodes (9): Face, DATE, FESTIVAL, MONTH, PRICES, SKY, TODAY, WidgetsActivity (+1 more)

### Community 18 - "Security Audit and Headers"
Cohesion: 0.10
Nodes (26): allowedApiOrigins, isAllowedApiOrigin(), isAllowedQuery(), requestBuckets, setCorsHeaders(), Production Automation, Vercel Deployment, Content Security Policy (+18 more)

### Community 19 - "Calendar Month View"
Cohesion: 0.14
Nodes (27): calendarGrid, calendarModeButtons, findAdMonthIndexByDate(), findMonthIndexByDate(), formatAdMonthRange(), formatAdMonthYear(), formatBsMonthRange(), formatBsMonthYear() (+19 more)

### Community 20 - "Data Validation Script"
Cohesion: 0.19
Nodes (26): assert(), convertBsStartToUtc(), extractMonthSeed(), fail(), fs, loadBrowserDateConverter(), main(), monthSeedMonthNumber() (+18 more)

### Community 21 - "Android Price Reader"
Cohesion: 0.14
Nodes (6): Health, LIVE, OLD, SAVED, Price, Prices

### Community 23 - "Festival and Panchang Generation"
Cohesion: 0.14
Nodes (21): activeAt(), bsMonths, bsToUtc(), cache, context, dateKey(), dayValues(), festivalDates() (+13 more)

### Community 24 - "Security Workflow"
Cohesion: 0.11
Nodes (25): jobs, live-security, local-security, responsive-ui, if, name, runs-on, steps (+17 more)

### Community 25 - "Calendar Grid Conversion"
Cohesion: 0.11
Nodes (23): Five-Group Navigation, addDays(), buildAdMonths(), buildMonths(), buildVirtualMonth(), clampVerifiedBsDate(), convertBsToAd(), festivalDrawings (+15 more)

### Community 27 - "Android Calendar Model"
Cohesion: 0.19
Nodes (9): Festival, MonthName, Patro, PatroDay, PatroMonth, Sky, Upcoming, Words (+1 more)

### Community 29 - "Android Data Generator"
Cohesion: 0.09
Nodes (17): app, context, data, details, drawings, englishNames, eventNames, first (+9 more)

### Community 30 - "Privacy and Electron Security"
Cohesion: 0.12
Nodes (18): allowedHosts, safeFetch(), Electron Hardening, Android App, { app, BrowserWindow, shell }, createWindow(), openExternalSafely(), path (+10 more)

### Community 31 - "Daily Panchang Display"
Cohesion: 0.16
Nodes (22): formatMinutes(), formatWindow(), getCachedDailyData(), getDailyData(), getLastReadPrices(), getLocalPanchangReference(), getPanchangDay(), getSaitSignalForDate() (+14 more)

### Community 32 - "Project Overview and Feeds"
Cohesion: 0.18
Nodes (17): BugWhisperer, Free Horoscope API, Hamro Patro, Kalimati Wholesale Market, NOC Retail Price Feed, NRB Forex Feed, Vendored BS/AD Converter, check:all (+9 more)

### Community 33 - "Mac Packaging Config"
Cohesion: 0.11
Nodes (20): Apple Signing and Notarization, macOS DMG Build, appId, copyright, dmg, artifactName, sign, files (+12 more)

### Community 34 - "Calendar Validation"
Cohesion: 0.15
Nodes (15): calculateDayWindows(), BS 2084 Expected Calendar, Corrected BS 2083 Festival Dates, Real Daily Panchang Values, Release 1.0.4 of Nepal Patro, Shubha Sait Overlap Scoring, NEPAL_PATRO_PANCHANG_DAYS, panchangFor() (+7 more)

### Community 35 - "Date Converter Page"
Cohesion: 0.22
Nodes (18): convertAdToBs(), formatConverterBsDate(), formatDateKey(), getConverterMaxAdDate(), getSaitBsDate(), renderBsMonthOptions(), renderBsMonthOptionsFor(), renderConverter() (+10 more)

### Community 36 - "Agent Skill Guidance"
Cohesion: 0.24
Nodes (9): Allowlisted HTTPS Source Hosts, Bundled Fallback Data, Restrictive Content Security Policy, Nepal Patro Skill (.agents), Vercel Production Deploy, Mocked Daily Data API, Threat Model, API Abuse Defences (+1 more)

### Community 38 - "Contributor Guide and Principles"
Cohesion: 0.24
Nodes (7): Verify Nepal Patro Skill, Contributing to Nepal Patro, Design Principles, Personal Notes on Device, check:ui, serve, Calendar Day Modal

### Community 39 - "Browser UI Tests"
Cohesion: 0.13
Nodes (7): trapDialogFocus(), Keyboard Accessibility, Responsive Playwright Checks, path, { pathToFileURL }, { test, expect }, viewports

### Community 40 - "Package Metadata"
Cohesion: 0.15
Nodes (14): author, dependencies, panchang-ts@5.6.0, @vercel/functions@^4.0.7, description, engines, node, keywords (+6 more)

### Community 43 - "Releases and Price Freshness"
Cohesion: 0.15
Nodes (13): evaluateFreshness(), openPriceStore(), parsePublishedDate(), Changelog, Brahma Muhurta Night Length Fix, Fixed Price Chart Removal, Last Good Price Reads, Offline Last Read Prices (+5 more)

### Community 44 - "NPM Scripts and Audits"
Cohesion: 0.16
Nodes (14): scripts, audit:prod, audit:tooling, check:android, check:calculators, check:calendar, check:data, check:js (+6 more)

### Community 45 - "Art Render Pipeline"
Cohesion: 0.15
Nodes (12): months, {chromium}, here, jobs, only, out, queue, run (+4 more)

### Community 46 - "Vendored Date Converter"
Cohesion: 0.26
Nodes (13): constructor(), e(), i(), n(), parse(), r(), t(), toAd() (+5 more)

### Community 47 - "Widget Face Drawing"
Cohesion: 0.17
Nodes (3): monthHasBar(), render(), Palette

### Community 48 - "Dependabot Schedule"
Cohesion: 0.15
Nodes (12): day, interval, time, timezone, updates, directory, labels, open-pull-requests-limit (+4 more)

### Community 50 - "Mac Workflow and Check"
Cohesion: 0.18
Nodes (9): macOS Build Check Before Merge, name, on, pull_request, workflow_dispatch, permissions, contents, paths (+1 more)

### Community 51 - "Mac Build Job"
Cohesion: 0.17
Nodes (12): name, runs-on, steps, timeout-minutes, CSC_IDENTITY_AUTO_DISCOVERY, jobs, build-and-open, env (+4 more)

### Community 52 - "Security Workflow Triggers"
Cohesion: 0.18
Nodes (10): name, on, pull_request, push, schedule, workflow_dispatch, permissions, contents (+2 more)

### Community 53 - "Social Preview Generator"
Cohesion: 0.20
Nodes (7): {chromium}, data(), font(), here, png, root, tmp

### Community 55 - "Dependency Overrides"
Cohesion: 0.20
Nodes (10): @electron/get, plist, overrides, app-builder-lib, @electron/osx-sign, minimatch@^10, minimatch@^9, plist@^3 (+2 more)

### Community 56 - "Live Site Security Check"
Cohesion: 0.36
Nodes (8): assert(), fail(), https, includes(), main(), request(), todayInNepal(), validateDailyData()

### Community 57 - "Android Guide and Panchang"
Cohesion: 0.36
Nodes (6): Calculated Panchang for Kathmandu, Generated Android Widget Data, Nepal Patro for Android, Android Release Signing Key, App Extras Script, Home Screen Widgets

### Community 58 - "Development Dependencies"
Cohesion: 0.22
Nodes (8): devDependencies, electron@^45.8.2, electron-builder@^26.18.0, @playwright/test@1.66.1, { defineConfig }, electron, electron-builder, @playwright/test

### Community 59 - "Ink and Wash Style"
Cohesion: 0.39
Nodes (4): Red pen underline, Red pen ring, Red pen tick, Drawings (scripts/art README)

### Community 60 - "Forex Feed"
Cohesion: 0.36
Nodes (8): buildForexData(), currencyOrder, nrbForexUrl(), parseForex(), parseNrbForexJson(), Forex Tool, Nepal Rastra Bank, NRB Forex Rate API

### Community 61 - "Ink Filters"
Cohesion: 0.57
Nodes (7): rng(), calm(), filters(), painting(), passes(), spot(), svg()

### Community 62 - "Workflow Step Inputs"
Cohesion: 0.29
Nodes (7): with, cache, if-no-files-found, name, node-version, path, retention-days

### Community 63 - "Electron Build Dependencies"
Cohesion: 0.29
Nodes (7): minimatch, minimatch, dir-compare, @electron/asar, minimatch, plist, @electron/universal

### Community 66 - "Font Licenses"
Cohesion: 0.40
Nodes (5): Gotu Font License, Ek Type, SIL Open Font License 1.1, Hind Font License, Indian Type Foundry

## Knowledge Gaps
- **25 isolated node(s):** `LIVE`, `OLD`, `SAVED`, `DATE`, `TODAY` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 348 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home Screen Widgets` connect `Android Guide and Panchang` to `Widget Text and Art Layout`, `Widget Face Drawing`, `Ink and Wash Style`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **What connects `LIVE`, `OLD`, `SAVED` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App State and Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.037267080745341616 - nodes in this community are weakly interconnected._
- **Why does `Original Artwork Pipeline` connect `Folk Figure Drawing` to `Festival, Tool and Rashi Drawings`, `Nature and Object Drawing`, `Monthly Paintings`, `Agent Skill Guidance`, `Contributor Guide and Principles`, `Art Render Pipeline`, `Social Preview Generator`, `Ink and Wash Style`, `Ink Filters`, `Image Encoding Scripts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `Festival, Tool and Rashi Drawings` be split into smaller, more focused modules?**
  _Cohesion score 0.055191256830601096 - nodes in this community are weakly interconnected._
- **Why does `Generated Android Widget Data` connect `Android Guide and Panchang` to `App State and Notes`, `Android Data Generator`, `Calendar Validation`, `Contributor Guide and Principles`, `NPM Scripts and Audits`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `Android App Shell` be split into smaller, more focused modules?**
  _Cohesion score 0.06253652834599649 - nodes in this community are weakly interconnected._