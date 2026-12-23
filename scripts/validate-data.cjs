const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const dailyData = require("../data/daily-data.json");
const dailyApi = require("../api/daily-data.js");

const root = path.resolve(__dirname, "..");
const requiredCurrencies = ["USD", "CNY", "EUR", "GBP", "JPY", "AUD", "CAD"];
const packageJson = require("../package.json");

function fail(message) {
  throw new Error(message);
}

function assert(condition, message) {
  if (!condition) {
    fail(message);
  }
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function validateDailyData() {
  assert(dailyData.updatedAt, "daily data needs updatedAt");
  assert(dailyData.forex?.rates?.length === requiredCurrencies.length, "forex must include the expected currency count");
  assert(JSON.stringify(dailyData.forex.rates.map(([code]) => code)) === JSON.stringify(requiredCurrencies), "forex ordering changed");
  assert(dailyApi._internal.validateForex(dailyData.forex), "forex data failed validation");
  assert(dailyApi._internal.validateGold(dailyData.gold), "gold data failed validation");
  const staleGold = dailyApi._internal.healthParsed("Gold fixture", {
    updatedAt: "Friday, May 08, 2026 - 10:45 AM",
    preview: [["Gold Hallmark - tola", "Nrs. 298,600.00"]]
  }, 4);
  assert(staleGold.status === "stale", "old daily gold data must be marked stale");
  const currentGold = dailyApi._internal.healthParsed("Gold fixture", {
    updatedAt: new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date()),
    preview: [["Gold Hallmark - tola", "Nrs. 298,600.00"]]
  }, 4);
  assert(currentGold.status === "live", "current gold data must remain live");
  assert(dailyApi._internal.validateFuel(dailyData.fuel), "fuel data failed validation");
  const fuelFixture = dailyApi._internal.parseFuel("(Kathmandu, Pokhara, Dipayal) Petrol(MS):NRs 200.0/L Diesel(HSD):NRs 200.0/L LP Gas:NRs 2060.0/cyl (Price applicable within 15KM) Retail Selling Price effective Date 2083.04.17(2026.08.02)");
  assert(fuelFixture.rows[0][1] === "NRs 200.0/L", "NOC petrol parser changed");
  assert(fuelFixture.rows[1][1] === "NRs 200.0/L", "NOC diesel parser changed");
  assert(fuelFixture.rows[2][1] === "NRs 2060.0/cyl", "NOC LPG parser changed");
  assert(fuelFixture.updatedAt === "2026-08-02", "NOC effective-date parser changed");
  const fuelApiFixture = dailyApi._internal.parseNocFuelJson(JSON.stringify({
    success: true,
    data: [{
      effective_date: "2026-09-01 10:05:00",
      prices: [
        { price: "200.00", fuel_type: { slug: "petrol" } },
        { price: "200.00", fuel_type: { slug: "diesel" } },
        { price: "2060.00", fuel_type: { slug: "lp-gas" } }
      ]
    }]
  }));
  assert(dailyApi._internal.validateFuel(fuelApiFixture), "NOC fuel API fixture failed validation");
  assert(fuelApiFixture.updatedAt === "2026-09-01", "NOC fuel API effective date changed");
  assert(dailyApi._internal.validateMarket(dailyData.market), "market data failed validation");
  assert(dailyApi._internal.validatePanchang(dailyData.panchang), "panchang data failed validation");
  assert(packageJson.dependencies?.["panchang-ts"], "panchang-ts dependency is required for calculated Panchang");
  assert(/panchang-ts/.test(read("api/daily-data.js")), "daily data API must use panchang-ts for Panchang");
  assert(dailyData.horoscope?.sourceUrl, "horoscope sourceUrl is required");
  assert(dailyData.sourceHealth, "sourceHealth is required for honest data confidence");
  assert(dailyData.sourceHealth.panchang, "panchang sourceHealth is required");
  assert(dailyData.sourceHealth.horoscope, "horoscope sourceHealth is required");
}

function validateParserFallbacks() {
  const api = dailyApi._internal;
  const load = (text, parser, validator, maxAgeDays) => api.useParsedSource(
    { status: "fulfilled", value: text }, parser, validator, "bundled", "Fixture", maxAgeDays
  );
  const sources = [
    ["forex", api.parseForex, api.validateForex, 4],
    ["gold", api.parseGold, api.validateGold, 4],
    ["fuel", api.parseFuel, api.validateFuel],
    ["market", api.parseMarket, api.validateMarket]
  ];
  sources.forEach(([name, parser, validator, maxAgeDays]) => {
    const result = load("<p>This page was redesigned.</p>", parser, validator, maxAgeDays);
    assert(result.health.status === "fallback", `${name} must report fallback when no prices are found, got ${result.health.status}`);
    assert(result.value === "bundled", `${name} must return bundled data when no prices are found`);
  });

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  const longToday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kathmandu", month: "long", day: "numeric", year: "numeric" }).format(new Date());
  const forexRows = [
    `Showing Exchange Rate for ${longToday}`,
    "USD (U.S. Dollar) 1 148.17 148.77",
    "EUR (European Euro) 1 158.76 159.41",
    "GBP (UK Pound Sterling) 1 189.43 190.20",
    "AUD (Australian Dollar) 1 96.31 96.70",
    "CAD (Canadian Dollar) 1 103.17 103.59",
    "JPY (Japanese Yen) 10 9.17 9.21",
    "CNY (Chinese Yuan) 1 22.10 22.19"
  ];
  const completeForex = load(forexRows.join(" "), api.parseForex, api.validateForex);
  assert(completeForex.health.status === "live", "a complete forex table must parse as live");
  assert(completeForex.value.rates[0][3] === "148.17", "forex buy rate parser changed");
  const partialForex = load(forexRows.slice(0, -1).join(" "), api.parseForex, api.validateForex);
  assert(partialForex.health.status === "fallback", "forex with a missing currency must report fallback");
  assert(completeForex.value.updatedAt === today, "forex page must use the date NRB published");
  assert(load(forexRows.slice(1).join(" "), api.parseForex, api.validateForex).health.status === "fallback", "forex page without a date must report fallback");

  const nrbDay = (date, usd, codes = ["JPY", "USD", "EUR", "GBP", "AUD", "CAD", "CNY", "INR"]) => ({
    date,
    rates: codes.map((iso3) => ({
      currency: { iso3, unit: iso3 === "JPY" ? 10 : 1 },
      buy: iso3 === "USD" ? usd : "9.17",
      sell: iso3 === "USD" ? "200.00" : "9.21"
    }))
  });
  const nrbFeed = (...payload) => JSON.stringify({ status: { code: 200 }, data: { payload } });
  const loadForex = (text) => load(text, api.parseForex, api.validateForex, 4);
  const feed = loadForex(nrbFeed(nrbDay("2026-01-01", "140.00"), nrbDay(today, "148.17"), nrbDay("2999-01-01", "199.00")));
  assert(feed.health.status === "live" && feed.value.updatedAt === today, "NRB feed must use the latest day that is not in the future");
  assert(feed.value.rates.map((row) => row[0]).join() === "USD,CNY,EUR,GBP,JPY,AUD,CAD", "NRB feed must keep the currency order without INR");
  assert(feed.value.rates[0].slice(2).join() === "1,148.17,200.00" && feed.value.rates[4][2] === "10", "NRB feed rates or units changed");
  assert(loadForex(nrbFeed(nrbDay("2026-01-01", "140.00"))).health.status === "stale", "old NRB rates must be marked stale");
  assert(loadForex(nrbFeed(nrbDay(today, "148.17", ["USD"]))).health.status === "fallback", "incomplete NRB rates must report fallback");
  assert(loadForex(nrbFeed()).health.status === "fallback", "an empty NRB feed must report fallback");
  assert(api.nrbForexUrl("2027-01-03").endsWith("from=2026-12-27&to=2027-01-03"), "NRB feed must ask for the last seven days");

  const goldPage = (date) => {
    const price = (name, value, day) => ({ name, price: { date: day, price: value }, history: [] });
    const data = {
      npSegment: { items: [{ symbol: "HALMARK", prices: [price("१ तोला", 245100, "2083-09-07")] }] },
      enSegment: {
        items: [
          { symbol: "SILVER", prices: [price("1 tola", 3060, date), price("10 gms", 2623.5, date)] },
          { symbol: "HALMARK", prices: [price("10 gms", 210135, date), price("1 tola", 245100, date)] }
        ]
      }
    };
    return `<main>Gold</main><script id="hp-bootstrap" type="application/json">${JSON.stringify(data)}</script>`;
  };
  const gold = load(goldPage(today), api.parseGold, api.validateGold, 4);
  assert(gold.health.status === "live", "current gold page data must parse as live");
  assert(gold.value.updatedAt === today, "gold must use the AD date");
  const goldRows = Object.fromEntries(gold.value.preview);
  assert(goldRows["Gold Hallmark - tola"] === "Nrs. 245,100.00", "gold tola price parser changed");
  assert(goldRows["Gold Hallmark - 10g"] === "Nrs. 210,135.00", "gold 10g price parser changed");
  assert(goldRows["Silver - tola"] === "Nrs. 3,060.00", "silver tola price parser changed");
  assert(goldRows["Silver - 10g"] === "Nrs. 2,623.50", "silver 10g price parser changed");
  assert(load(goldPage("2026-01-01"), api.parseGold, api.validateGold, 4).health.status === "stale", "old gold page data must be marked stale");
}

function validateFuelBackup() {
  const api = dailyApi._internal;
  const refused = { status: "rejected", reason: new Error("Source returned 403") };
  const price = (name, value) => ({ name, price: { date: "2026-08-17", price: value }, history: [] });
  const page = (prices) => ({
    status: "fulfilled",
    value: `<script id="hp-bootstrap" type="application/json">${JSON.stringify({ data: { segment: { items: [
      { symbol: "Surkhet_Dang", prices: [price("Petrol", 199), price("Diesel", 199), price("Lpg", 2060)] },
      { symbol: "Kathmandu_Pokhara_Dipayal", prices }
    ] } } })}</script>`
  });
  const complete = page([price("Petrol", 200), price("Diesel", 201), price("Lpg", 2060)]);
  const backup = api.chooseFuelSource(refused, complete);
  assert(backup.health.status === "live" && backup.health.via === "Hamro Patro", "fuel backup must name Hamro Patro");
  assert(backup.value.rows.map((row) => row[1]).join() === "NRs 200.00/L,NRs 201.00/L,NRs 2060.00/cyl", "fuel backup must use Kathmandu prices");
  assert(api.chooseFuelSource(refused, page([price("Petrol", 200)])).health.status === "fallback", "incomplete fuel backup must report fallback");
  assert(api.chooseFuelSource(refused, refused).health.status === "fallback", "fuel must report fallback when both sources fail");
  const official = api.chooseFuelSource({ status: "fulfilled", value: JSON.stringify({ success: true, data: [{
    effective_date: "2026-12-15 00:00:00",
    prices: [["petrol", "210.00"], ["diesel", "205.00"], ["lp-gas", "2060.00"]].map(([slug, value]) => ({ price: value, fuel_type: { slug } }))
  }] }) }, complete);
  assert(official.health.source === "NOC fuel" && official.value.rows[0][1] === "NRs 210.00/L", "NOC must stay the first fuel source");

  const seconds = (status) => Number(api.cacheControlFor({ sourceHealth: { fuel: { status } } }).match(/s-maxage=(\d+)/)[1]);
  assert(seconds("fallback") <= 900, "responses with fallback data must not be cached for long");
  assert(seconds("live") <= 3600, "live responses must refresh at least hourly");
}

async function validateSavedPrices() {
  const { withLastGoodPrices, validateForex, cacheControlFor } = dailyApi._internal;
  const entries = new Map();
  let ttl;
  const openStore = async () => ({
    get: async (key) => entries.get(key),
    set: async (key, value, options) => { entries.set(key, value); ttl = options.ttl; }
  });
  const run = (current, open = openStore) => withLastGoodPrices("forex", current, validateForex, { openStore: open, limitMs: 20 });
  const good = { ...dailyData.forex, updatedAt: "2026-12-20", badge: "Updated 2026-12-20" };
  const live = { value: good, health: { source: "NRB forex", status: "live" } };
  const failed = { value: dailyData.forex, health: { source: "NRB forex", status: "fallback", reason: "fetch failed" } };

  assert((await run(failed)) === failed, "without a saved copy the bundled prices must be used");
  assert((await run(live)) === live && entries.size === 1 && ttl === 2592000, "a live read must be saved for 30 days");
  const restored = await run(failed);
  assert(restored.value.updatedAt === "2026-12-20", "a failed source must use the last successful read");
  assert(restored.health.status === "fallback" && restored.health.updatedAt === "2026-12-20", "a saved copy must keep its real date and never count as live");
  assert(cacheControlFor({ sourceHealth: { forex: restored.health } }).includes("s-maxage=600"), "a saved copy must be checked again soon");

  await run({ value: good, health: { source: "NRB forex", status: "live", via: "Backup site" } });
  assert((await run(failed)).health.via === "Backup site", "a saved copy must keep naming the site it came from");

  const stale = { value: good, health: { source: "NRB forex", status: "stale" } };
  entries.clear();
  assert((await run(stale)) === stale && entries.size === 0, "stale prices must not replace the saved copy");
  entries.set("nepal-patro:last-good:v1:forex", { value: { updatedAt: "2026-12-20", rates: [] } });
  assert((await run(failed)) === failed, "a damaged saved copy must be ignored");
  assert((await run(failed, async () => { throw new Error("store down"); })) === failed, "a broken store must not break prices");
  assert((await run(live, () => new Promise(() => {}))) === live, "a slow store must not hold up prices");
}

async function validateRetries() {
  const { safeFetchFirst } = dailyApi._internal;
  const tried = [];
  const result = await safeFetchFirst(["a", "b", "a"], {
    pauseMs: 1,
    fetchUrl: async (url) => {
      tried.push(url);
      if (tried.length < 3) throw new Error("dropped");
      return "ok";
    }
  });
  assert(result === "ok" && tried.join() === "a,b,a", "a dropped source must be tried again in order");
  let message = "";
  await safeFetchFirst(["a", "b"], { fetchUrl: async (url) => { throw new Error(url); } }).catch((error) => { message = error.message; });
  assert(message === "b", "when every try fails, the last error must be reported");
  let slowTries = 0;
  await safeFetchFirst(["a", "b", "c"], {
    retryWithinMs: 5,
    fetchUrl: async () => {
      slowTries += 1;
      await new Promise((resolve) => setTimeout(resolve, 25));
      throw new Error("slow");
    }
  }).catch(() => {});
  assert(slowTries === 1, "a slow source must not start new tries past the time limit");
}

function validateSecuritySurface() {
  const app = read("app.js");
  const html = read("index.html");
  const electron = read("electron/main.cjs");
  const api = read("api/daily-data.js");
  const serviceWorker = read("service-worker.js");
  const vercel = read("vercel.json");
  const readme = read("README.md");
  const audit = read("SECURITY_AUDIT.md");
  assert(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write|eval\s*\(|new Function\s*\(/.test(app), "unsafe HTML/eval sink found in app.js");
  assert(/Content-Security-Policy/.test(html), "index.html needs a CSP");
  assert(/Content-Security-Policy/.test(vercel), "vercel.json needs a CSP response header");
  assert(/Strict-Transport-Security/.test(vercel), "vercel.json needs HSTS");
  assert(/max-age=63072000; includeSubDomains/.test(vercel), "HSTS should be long lived");
  assert(/X-Frame-Options/.test(vercel) && /DENY/.test(vercel), "vercel.json needs X-Frame-Options DENY");
  assert(/Cross-Origin-Opener-Policy/.test(vercel), "vercel.json needs COOP");
  assert(/Cross-Origin-Resource-Policy/.test(vercel), "vercel.json needs CORP");
  assert(/object-src 'none'/.test(html), "CSP must block object embeds");
  assert(/frame-src 'none'/.test(html), "CSP must block frames");
  assert(/base-uri 'self'/.test(html), "CSP must restrict base-uri");
  assert(/source-panel/.test(html), "source status panels must stay visible");
  assert(/manifest\.webmanifest/.test(html), "index.html must reference the PWA manifest");
  assert(/vendor\/remotemerge-nepali-date-converter\/ndc-browser\.js/.test(html), "index.html must load the vendored BS/AD converter");
  assert(fs.existsSync(path.join(root, "manifest.webmanifest")), "PWA manifest is missing");
  assert(/serviceWorker\.register\("\.\/service-worker\.js"\)/.test(app), "app must register the offline service worker");
  assert(/url\.pathname\.startsWith\("\/api\/"\)/.test(serviceWorker), "service worker must exclude live API responses");
  assert(!/"\.\/api\//.test(serviceWorker), "service worker app shell must not precache API responses");
  assert(fs.existsSync(path.join(root, "vendor/remotemerge-nepali-date-converter/LICENSE")), "vendored converter license is missing");
  assert(/contextIsolation:\s*true/.test(electron), "Electron contextIsolation must stay enabled");
  assert(/nodeIntegration:\s*false/.test(electron), "Electron nodeIntegration must stay disabled");
  assert(/sandbox:\s*true/.test(electron), "Electron sandbox must stay enabled");
  assert(/minimumSystemVersion:\s*"13\.0\.0"/.test(read("electron-builder.yml")), "Electron 44 package must declare macOS 13 minimum support");
  assert(/hardenedRuntime:\s*true/.test(read("electron-builder.yml")), "macOS packages must keep hardened runtime enabled");
  assert(fs.existsSync(path.join(root, "electron/entitlements.mac.plist")), "macOS signing entitlements are missing");
  assert(/com\.apple\.security\.cs\.allow-jit/.test(read("electron/entitlements.mac.plist")), "Electron macOS entitlements must allow JIT");
  assert(/setPermissionRequestHandler/.test(electron), "Electron must deny unexpected permission requests");
  assert(/function openExternalSafely/.test(electron), "Electron external links must go through a safe protocol check");
  assert(!/shell\.openExternal\(url\)/.test(electron), "Electron must not open unvalidated URLs");
  assert(/parsed\.protocol !== "https:"/.test(api), "API safeFetch must enforce HTTPS sources");
  assert(/https:\/\/noc\.org\.np\/retailprice/.test(api), "fuel source must use NOC's canonical retail-price page");
  assert(/https:\/\/beta\.noc\.org\.np\/api\/retail-prices/.test(api), "fuel source must prefer NOC's structured retail-price API");
  assert(/"beta\.noc\.org\.np"/.test(api), "NOC's official API hostname must be allowlisted");
  assert(/"www\.noc\.org\.np"/.test(api), "NOC's official www hostname must be allowlisted");
  assert(/safeFetchFirst/.test(api), "NOC source should fail over only across official allowlisted routes");
  assert(!/Access-Control-Allow-Origin", "\*"/.test(api), "API CORS must not allow wildcard origins");
  assert(/allowedApiOrigins/.test(api), "API needs explicit allowed origins");
  assert(/status\(403\)\.json\(\{ error: "Origin not allowed" \}\)/.test(api), "API OPTIONS should reject unknown origins");
  assert(/rateLimitWindowMs/.test(api), "API needs a bounded rate limit window");
  assert(/X-RateLimit-Limit/.test(api), "API must expose rate limit headers");
  assert(/status\(429\)\.json\(\{ error: "Rate limit exceeded" \}\)/.test(api), "API must return 429 when rate limited");
  assert(/isAllowedQuery/.test(api), "API query parameters must be allowlisted");
  assert(/status\(400\)\.json\(\{ error: "Unsupported query parameter" \}\)/.test(api), "API must reject unsupported query parameters");
  assert(fs.existsSync(path.join(root, "PRIVACY.md")), "privacy note is missing");
  assert(/PRIVACY\.md/.test(readme), "README must link the privacy note");
  assert(/GitHub Actions/.test(audit), "security audit must document CI coverage");
  assert(fs.existsSync(path.join(root, ".github/workflows/security.yml")), "security workflow is missing");
  assert(packageJson.scripts?.["check:security:live"], "live security check script is missing from package.json");
}

function validateMarketUnits() {
  const page = (rows) => `संकलित दैनिक थोक मूल्य बारे जानकारी - वि.सं. पुस ०८, २०८३ कृषि उपज ईकाइ न्यूनतम अधिकतम औसत ${rows} कालीमाटी फलफूल`;
  const parse = (rows) => dailyApi._internal.parseMarket(page(rows)).preview.slice(1);
  const custardApple = ["शरीफा", "के.जी · रू २००.०० - २५०.०० · औसत रू २२५.००"];
  const avocado = ["आभोकाडो", "के.जी · रू २५०.०० - ३५०.०० · औसत रू ३००.००"];
  assert(
    JSON.stringify(parse("शरीफा के\u200d.जी रू २००.०० रू २५०.०० रू २२५.०० आभोकाडो के.जी रू २५०.०० रू ३५०.०० रू ३००.००")) === JSON.stringify([custardApple, avocado]),
    "a hidden character in a unit must not merge two market rows"
  );
  const joined = "क\u200dष";
  assert(parse(`${joined} केजी रू १०.०० रू २०.०० रू १५.००`)[0][0] === joined, "item names must keep their zero-width characters");
  for (const unit of ["के.जी.", "के.जी", "केजी", "के जी", "दर्जन", "प्रति गोटा"]) {
    assert(parse(`आलु ${unit} रू १०.०० रू २०.०० रू १५.००`)[0]?.[1].startsWith(`${unit} ·`), `market unit ${unit} must be recognised`);
  }
}

function validateShareAssets() {
  const html = read("index.html");
  const manifest = read("manifest.webmanifest");
  assert(/rel="icon" href="favicon\.ico"/.test(html), "index.html must link favicon.ico");
  assert(/rel="apple-touch-icon" href="build\/icon\.png"/.test(html), "index.html must link the Apple touch icon");
  assert(/property="og:image" content="https:\/\/nepal-patro\.vercel\.app\/build\/social-preview\.png"/.test(html), "Open Graph image is missing or not absolute");
  assert(/name="twitter:card" content="summary_large_image"/.test(html), "Twitter large image card is missing");
  assert(/property="og:image:width" content="1200"/.test(html), "Open Graph image width must be 1200");
  assert(/property="og:image:height" content="630"/.test(html), "Open Graph image height must be 630");
  assert(/"sizes": "1024x1024"/.test(manifest), "manifest icon size must match build/icon.png");
  assert(fs.existsSync(path.join(root, "favicon.ico")), "favicon.ico is missing");
  assert(fs.existsSync(path.join(root, "build/icon.png")), "build/icon.png is missing");
  assert(fs.existsSync(path.join(root, "build/social-preview.png")), "build/social-preview.png is missing");
  assert(fs.statSync(path.join(root, "build/social-preview.png")).size > 10000, "social preview image looks too small");
}

function validateConverterClaims() {
  const app = read("app.js");
  const html = read("index.html");
  assert(/Verified: BS 1975 - 2099/.test(app + html), "converter range copy must disclose exact verified range");
  assert(/converterStartYear = 1975/.test(app), "converter start year must stay at 1975");
  assert(/converterEndYear = 2099/.test(app), "converter end year must stay at 2099");
  assert(!/BS 2000-2090|2000-2090/.test(app + read("index.html")), "overbroad converter range claim found");
  assert(!/const variant = base\.slice/.test(app), "converter must not use synthetic BS month patterns");
}

function loadBrowserDateConverter() {
  const source = `${read("vendor/remotemerge-nepali-date-converter/ndc-browser.js")}\nthis.DateConverter = DateConverter;`;
  const context = {};
  vm.createContext(context);
  vm.runInContext(source, context);
  return context.DateConverter;
}

function extractMonthSeed() {
  const app = read("app.js");
  const match = app.match(/const monthSeed = (\[[\s\S]*?\]);\n\nfunction addDays/);
  assert(match, "monthSeed could not be extracted for calendar validation");
  const context = {};
  vm.createContext(context);
  vm.runInContext(`this.monthSeed = ${match[1]};`, context);
  return context.monthSeed;
}

function validateCalendarEvents() {
  const DateConverter = loadBrowserDateConverter();
  const monthSeed = extractMonthSeed();
  validateMonthLengths(monthSeed, DateConverter);
  const weekdayRules = [
    { pattern: /सोमबार|Somwar|Monday/i, weekday: "Monday" },
    { pattern: /मंगलबार|Tuesday/i, weekday: "Tuesday" },
    { pattern: /बुधबार|Wednesday/i, weekday: "Wednesday" },
    { pattern: /बिहीबार|Thursday/i, weekday: "Thursday" },
    { pattern: /शुक्रबार|Friday/i, weekday: "Friday" },
    { pattern: /शनिबार|Saturday/i, weekday: "Saturday" },
    { pattern: /आइतबार|Sunday/i, weekday: "Sunday" }
  ];
  monthSeed.forEach((month) => {
    Object.entries(month.events || {}).forEach(([day, title]) => {
      const rule = weekdayRules.find((item) => item.pattern.test(title));
      if (!rule) return;
      const converted = new DateConverter(`${month.year}-${monthSeedMonthNumber(month.name)}-${day}`).toAd();
      assert(converted.day === rule.weekday, `${title} on ${month.name} ${day}, ${month.year} resolves to ${converted.day}, not ${rule.weekday}`);
    });
  });
  validateMajor2083Events(monthSeed);
}

async function validateCalculatedPanchang() {
  const result = await dailyApi._internal.calculatePanchangReference();
  assert(dailyApi._internal.validatePanchang(result), "calculated Panchang failed validation");
  assert(result.tithiLine, "calculated Panchang must include a lunar month and tithi");
  assert(result.components?.nakshatra, "calculated Panchang must include nakshatra");
  assert(/^\d{2}:\d{2}$/.test(result.timings?.sunrise || ""), "calculated Panchang sunrise is invalid");
  assert(/^\d{2}:\d{2} - \d{2}:\d{2}$/.test(result.timings?.rahuKalam || ""), "calculated Panchang Rahu Kalam is invalid");
  const minutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
  const brahmaLead = minutes(result.timings.sunrise) - minutes(result.timings.brahmaMuhurta || "");
  assert(brahmaLead >= 80 && brahmaLead <= 115, "Brahma Muhurta must start two night muhurtas before sunrise");
}

function validateMonthLengths(monthSeed, DateConverter) {
  monthSeed.forEach((month) => {
    const monthNumber = monthSeedMonthNumber(month.name);
    const start = convertBsStartToUtc(DateConverter, month.year, monthNumber);
    const nextMonth = monthNumber === 12 ? 1 : monthNumber + 1;
    const nextYear = monthNumber === 12 ? month.year + 1 : month.year;
    const next = convertBsStartToUtc(DateConverter, nextYear, nextMonth);
    const days = Math.round((next - start) / 86400000);
    assert(month.days === days, `${month.year} ${month.name} should have ${days} days, found ${month.days}`);
  });
}

function convertBsStartToUtc(DateConverter, year, month) {
  const converted = new DateConverter(`${year}-${month}-1`).toAd();
  return Date.UTC(converted.year, converted.month - 1, converted.date);
}

function validateMajor2083Events(monthSeed) {
  const expected = [
    ["वैशाख", 1, "नयाँ वर्ष"],
    ["वैशाख", 18, "बुद्ध जयन्ती"],
    ["जेठ", 15, "गणतन्त्र दिवस"],
    ["भदौ", 12, "जनै पूर्णिमा"],
    ["भदौ", 13, "गाईजात्रा"],
    ["भदौ", 19, "श्रीकृष्ण जन्माष्टमी"],
    ["भदौ", 29, "हरितालिका तीज"],
    ["आश्विन", 3, "संविधान दिवस"],
    ["आश्विन", 25, "घटस्थापना"],
    ["आश्विन", 31, "फूलपाती"],
    ["कार्तिक", 1, "महाअष्टमी"],
    ["कार्तिक", 3, "महानवमी"],
    ["कार्तिक", 4, "विजया दशमी"],
    ["कार्तिक", 22, "लक्ष्मी पूजा"],
    ["कार्तिक", 23, "गाई तिहार"],
    ["कार्तिक", 24, "गोवर्धन पूजा"],
    ["कार्तिक", 25, "भाइटीका"],
    ["कार्तिक", 29, "छठ पर्व"],
    ["पुष", 15, "तमु ल्होसार"],
    ["माघ", 1, "माघे संक्रान्ति"],
    ["माघ", 16, "शहीद दिवस"],
    ["माघ", 24, "सोनाम ल्होसार"],
    ["फागुन", 22, "महाशिवरात्रि"],
    ["चैत", 7, "फागु पूर्णिमा"],
    ["चैत", 23, "घोडे जात्रा"]
  ];
  expected.forEach(([monthName, day, title]) => {
    const month = monthSeed.find((item) => item.year === 2083 && item.name === monthName);
    assert(month, `2083 ${monthName} missing from monthSeed`);
    const event = month.events?.[day] || "";
    assert(event.includes(title), `Expected ${title} on 2083 ${monthName} ${day}, found "${event || "none"}"`);
  });
}

function monthSeedMonthNumber(name) {
  const months = ["वैशाख", "जेठ", "असार", "साउन", "भदौ", "आश्विन", "कार्तिक", "मंसिर", "पुष", "माघ", "फागुन", "चैत"];
  const index = months.indexOf(name);
  assert(index >= 0, `unknown BS month in monthSeed: ${name}`);
  return index + 1;
}

async function main() {
  validateDailyData();
  validateParserFallbacks();
  validateFuelBackup();
  await validateRetries();
  await validateSavedPrices();
  validateSecuritySurface();
  validateShareAssets();
  validateMarketUnits();
  validateConverterClaims();
  validateCalendarEvents();
  await validateCalculatedPanchang();
  console.log("World-class guardrails passed");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
