const fallback = require("../data/daily-data.json");

const allowedHosts = new Set([
  "www.nrb.org.np",
  "www.hamropatro.com",
  "freehoroscopeapi.com",
  "beta.noc.org.np",
  "noc.org.np",
  "www.noc.org.np",
  "kalimatimarket.gov.np"
]);

const allowedApiOrigins = new Set([
  "https://nepal-patro.vercel.app",
  "https://nepal-patro-git-main-sbs-projects-93a463f3.vercel.app"
]);

const requestBuckets = new Map();
const rateLimitWindowMs = 10 * 60 * 1000;
const defaultRateLimit = 180;
const manualRefreshRateLimit = 20;

function isAllowedApiOrigin(origin = "") {
  if (!origin) {
    return false;
  }
  try {
    const parsed = new URL(origin);
    return parsed.protocol === "https:" && allowedApiOrigins.has(parsed.origin);
  } catch {
    return false;
  }
}

function setCorsHeaders(request, response) {
  const origin = request?.headers?.origin || "";
  if (isAllowedApiOrigin(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Vary", "Origin");
  }
  response.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Max-Age", "86400");
}

function getClientIdentifier(request) {
  const forwardedFor = String(request?.headers?.["x-forwarded-for"] || "").split(",")[0].trim();
  const realIp = String(request?.headers?.["x-real-ip"] || "").trim();
  const candidate = forwardedFor || realIp || "anonymous";
  return candidate.replace(/[^a-zA-Z0-9:._-]/g, "").slice(0, 80) || "anonymous";
}

function enforceRateLimit(request, response, limit = defaultRateLimit) {
  const now = Date.now();
  const identifier = getClientIdentifier(request);
  const current = requestBuckets.get(identifier) || { count: 0, resetAt: now + rateLimitWindowMs };
  if (current.resetAt <= now) {
    current.count = 0;
    current.resetAt = now + rateLimitWindowMs;
  }
  current.count += 1;
  requestBuckets.set(identifier, current);

  for (const [key, bucket] of requestBuckets.entries()) {
    if (bucket.resetAt <= now) {
      requestBuckets.delete(key);
    }
  }

  response.setHeader("X-RateLimit-Limit", String(limit));
  response.setHeader("X-RateLimit-Remaining", String(Math.max(0, limit - current.count)));
  response.setHeader("X-RateLimit-Reset", String(Math.ceil(current.resetAt / 1000)));
  if (current.count > limit) {
    response.setHeader("Retry-After", String(Math.ceil((current.resetAt - now) / 1000)));
    response.status(429).json({ error: "Rate limit exceeded" });
    return false;
  }
  return true;
}

function getRequestSearchParams(request) {
  return new URL(request?.url || "/", "https://nepal-patro.vercel.app").searchParams;
}

function isAllowedQuery(searchParams) {
  return Array.from(searchParams.keys()).every((key) => key === "refresh");
}

const currencyOrder = ["USD", "CNY", "EUR", "GBP", "JPY", "AUD", "CAD"];
const horoscopePeriods = ["daily", "weekly", "monthly"];
const horoscopeSigns = [
  ["mesh", "aries"],
  ["brish", "taurus"],
  ["mithun", "gemini"],
  ["karkat", "cancer"],
  ["singha", "leo"],
  ["kanya", "virgo"],
  ["tula", "libra"],
  ["brischik", "scorpio"],
  ["dhanu", "sagittarius"],
  ["makar", "capricorn"],
  ["kumbha", "aquarius"],
  ["meen", "pisces"]
];
const currencyLabels = {
  USD: "U.S. Dollar",
  CNY: "Chinese Yuan",
  EUR: "European Euro",
  GBP: "UK Pound Sterling",
  JPY: "Japanese Yen",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar"
};
const kathmanduLocation = { latitude: 27.7172, longitude: 85.3240 };
const nepalTimezoneMinutes = 345;

function todayInNepal() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

async function safeFetch(url) {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:") {
    throw new Error("Blocked non-HTTPS source");
  }

  if (!allowedHosts.has(parsed.hostname)) {
    throw new Error("Blocked source host");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "accept": "text/html,application/json,text/plain;q=0.9,*/*;q=0.8",
        "user-agent": "NepalPatro/1.0 (+https://github.com/bugwishperer18/nepal-patro)"
      }
    });
    if (!response.ok) {
      throw new Error(`Source returned ${response.status}`);
    }
    return response.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function safeFetchFirst(urls, { pauseMs = 0, retryWithinMs = Infinity, fetchUrl = safeFetch } = {}) {
  const startedAt = Date.now();
  let lastError;
  for (const [index, url] of urls.entries()) {
    if (index && Date.now() - startedAt > retryWithinMs) {
      break;
    }
    if (index && pauseMs) {
      await new Promise((resolve) => setTimeout(resolve, pauseMs));
    }
    try {
      return await fetchUrl(url);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("No source URL was available");
}

function cleanText(value) {
  return String(value || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildForexData(rates, updated) {
  return {
    badge: updated ? `Updated ${updated}` : "",
    updatedAt: updated,
    rates
  };
}

// Official feed: https://www.nrb.org.np/api-docs-v1/
function nrbForexUrl(today = todayInNepal()) {
  const from = new Date(Date.parse(`${today}T00:00:00Z`) - 7 * 86400000).toISOString().slice(0, 10);
  return `https://www.nrb.org.np/api/forex/v1/rates?page=1&per_page=10&from=${from}&to=${today}`;
}

function parseNrbForexJson(text, today = todayInNepal()) {
  const payload = JSON.parse(text)?.data?.payload;
  const latest = (Array.isArray(payload) ? payload : [])
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day?.date || "") && day.date <= today && Array.isArray(day.rates))
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  if (!latest) {
    throw new Error("NRB forex API returned no current rates");
  }
  const rates = currencyOrder.map((code) => {
    const rate = latest.rates.find((item) => item?.currency?.iso3 === code);
    return [code, currencyLabels[code], String(rate?.currency?.unit || ""), String(rate?.buy || ""), String(rate?.sell || "")];
  });
  return buildForexData(rates, latest.date);
}

function parseForex(text) {
  const source = String(text || "").trim();
  if (source.startsWith("{")) {
    return parseNrbForexJson(source);
  }

  const normalized = cleanText(source);
  const published = Date.parse(`${normalized.match(/Exchange Rate for ([A-Z][a-z]+ \d{1,2}, 20\d{2})/)?.[1]} UTC`);
  const updated = Number.isNaN(published) ? "" : new Date(published).toISOString().slice(0, 10);
  const rows = currencyOrder.map((code) => {
    const pattern = new RegExp(`${code}[\\s\\S]{0,160}?(\\d+)\\s+(\\d+(?:\\.\\d+)?)\\s+(\\d+(?:\\.\\d+)?)`, "i");
    const match = normalized.match(pattern);
    return [
      code,
      currencyLabels[code],
      match?.[1] || "",
      match?.[2] || "",
      match?.[3] || ""
    ];
  });

  return buildForexData(rows, updated);
}

function numberFromPrice(value) {
  const match = String(value || "").replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function validateForex(data) {
  return /^20\d{2}-\d{2}-\d{2}$/.test(data?.updatedAt || "")
    && Array.isArray(data?.rates)
    && data.rates.length === currencyOrder.length
    && data.rates.every(([code, , unit, buy, sell]) => currencyOrder.includes(code)
      && Number(unit) > 0
      && Number(buy) > 0
      && Number(sell) >= Number(buy));
}

function findHamroPrice(node, symbol, unit) {
  if (!node || typeof node !== "object") {
    return null;
  }
  if (node.symbol === symbol && Array.isArray(node.prices)) {
    const match = node.prices.find(({ name } = {}) => name === unit)?.price;
    if (Number(match?.price) > 0 && /^\d{4}-\d{2}-\d{2}$/.test(match.date || "")) {
      return match;
    }
  }
  for (const child of Object.values(node)) {
    const found = findHamroPrice(child, symbol, unit);
    if (found) return found;
  }
  return null;
}

function formatNprPrice(entry) {
  return entry
    ? `Nrs. ${Number(entry.price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : "";
}

// Hamro Patro ships its page data as JSON. English unit names carry AD dates; Nepali ones carry BS dates.
function parseHamroPageData(text) {
  const json = String(text || "").match(/<script[^>]*id="hp-bootstrap"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
  if (!json) {
    throw new Error("Hamro Patro page data was not found");
  }
  return JSON.parse(json);
}

function parseGold(text) {
  const pageData = parseHamroPageData(text);
  const hallmark = findHamroPrice(pageData, "HALMARK", "1 tola");
  const silver = findHamroPrice(pageData, "SILVER", "1 tola");
  // Show the older date if gold and silver were published on different days.
  const updated = hallmark && silver ? [hallmark.date, silver.date].sort()[0] : "";
  const preview = [
    ["Gold Hallmark - tola", formatNprPrice(hallmark)],
    ["Silver - tola", formatNprPrice(silver)],
    ["Gold Hallmark - 10g", formatNprPrice(findHamroPrice(pageData, "HALMARK", "10 gms"))],
    ["Silver - 10g", formatNprPrice(findHamroPrice(pageData, "SILVER", "10 gms"))],
    ["Last updated", updated]
  ].filter(([, value]) => value);

  return {
    insight: formatNprPrice(hallmark),
    updatedAt: updated,
    preview
  };
}

function validateGold(data) {
  const hallmark = numberFromPrice(data?.preview?.find(([label]) => label === "Gold Hallmark - tola")?.[1]);
  const silver = numberFromPrice(data?.preview?.find(([label]) => label === "Silver - tola")?.[1]);
  return hallmark > 100000 && silver > 1000 && Boolean(data?.updatedAt);
}

function buildFuelData(petrol, diesel, lpg, updated) {
  const rows = [
    ["Petrol", `NRs ${petrol}/L`, "Kathmandu, Pokhara, Dipayal"],
    ["Diesel", `NRs ${diesel}/L`, "Kathmandu, Pokhara, Dipayal"],
    ["LP Gas", `NRs ${lpg}/cyl`, "Nationwide domestic cylinder"]
  ];
  return {
    insight: rows[0][1].replace("NRs ", "Rs. ").replace("/L", ""),
    updatedAt: updated,
    rows,
    preview: [
      ["Petrol", rows[0][1]],
      ["Diesel", rows[1][1]],
      ["LP Gas", rows[2][1]],
      ["Applies to", "Kathmandu, Pokhara, Dipayal"],
      ["Updated", updated]
    ]
  };
}

function parseNocFuelJson(text) {
  const payload = JSON.parse(text);
  if (payload?.success !== true || !Array.isArray(payload.data) || !payload.data.length) {
    throw new Error("NOC fuel API returned an invalid payload");
  }

  const latest = payload.data[0];
  if (!Array.isArray(latest?.prices)) {
    throw new Error("NOC fuel API omitted the latest price list");
  }

  const valueFor = (slug) => latest.prices.find((item) => item?.fuel_type?.slug === slug)?.price;
  const petrol = valueFor("petrol");
  const diesel = valueFor("diesel");
  const lpg = valueFor("lp-gas");
  const updated = String(latest.effective_date || "").match(/^20\d{2}-\d{2}-\d{2}/)?.[0];
  if (!petrol || !diesel || !lpg || !updated) {
    throw new Error("NOC fuel API omitted a required price or effective date");
  }

  return buildFuelData(petrol, diesel, lpg, updated);
}

function parseFuel(text) {
  const source = String(text || "").trim();
  if (source.startsWith("{")) {
    return parseNocFuelJson(source);
  }

  const normalized = cleanText(source);
  const section = normalized.match(/Kathmandu,\s*Pokhara,\s*Dipayal[\s\S]{0,420}?(?:Price applicable|Petrol Prices)/i)?.[0] || normalized;
  const petrol = section.match(/Petrol\(MS\):\s*NRs\s*(\d+(?:\.\d+)?)/i)?.[1];
  const diesel = section.match(/Diesel\(HSD\):\s*NRs\s*(\d+(?:\.\d+)?)/i)?.[1];
  const lpg = section.match(/LP Gas:\s*NRs\s*(\d+(?:\.\d+)?)/i)?.[1];
  const effectiveDate = normalized.match(/effective Date[\s\S]{0,400}?\((20\d{2}[.-]\d{2}[.-]\d{2})\)/i)?.[1];
  if (!petrol || !diesel || !lpg || !effectiveDate) {
    throw new Error("NOC retail page omitted a required price or effective date");
  }
  return buildFuelData(petrol, diesel, lpg, effectiveDate.replaceAll(".", "-"));
}

// Backup for when NOC refuses the hosted app. Hamro Patro republishes NOC's prices.
function parseHamroFuel(text) {
  const pageData = parseHamroPageData(text);
  const [petrol, diesel, lpg] = ["Petrol", "Diesel", "Lpg"]
    .map((unit) => findHamroPrice(pageData, "Kathmandu_Pokhara_Dipayal", unit));
  if (!petrol || !diesel || !lpg) {
    throw new Error("Hamro Patro fuel page omitted a required price");
  }
  const updated = [petrol.date, diesel.date, lpg.date].sort()[0];
  return buildFuelData(Number(petrol.price).toFixed(2), Number(diesel.price).toFixed(2), Number(lpg.price).toFixed(2), updated);
}

function validateFuel(data) {
  const values = Object.fromEntries((data?.rows || []).map(([label, price]) => [label, numberFromPrice(price)]));
  const updated = /^20\d{2}-\d{2}-\d{2}$/.test(data?.updatedAt || "")
    ? new Date(`${data.updatedAt}T00:00:00Z`)
    : null;
  return Array.isArray(data?.rows)
    && data.rows.length >= 3
    && values.Petrol >= 50 && values.Petrol <= 500
    && values.Diesel >= 50 && values.Diesel <= 500
    && values["LP Gas"] >= 500 && values["LP Gas"] <= 5000
    && updated instanceof Date
    && !Number.isNaN(updated.valueOf())
    && updated.getUTCFullYear() >= 2020;
}

function parseMarket(text) {
  const normalized = cleanText(text);
  const updatedAt = normalized.match(/संकलित दैनिक थोक मूल्य बारे जानकारी\s*-\s*वि\.सं\.\s*([^क]+?)\s*कृषि उपज/i)?.[1]?.trim()
    || "";
  const section = normalized.match(/कृषि उपज ईकाइ न्यूनतम अधिकतम औसत([\s\S]*?)(?:कालीमाटी फलफूल|गणेशमान सिंह|द्रुत लिङ्कहरू)/)?.[1] || "";
  const rows = [["Published", updatedAt]];
  // The source sometimes hides zero-width characters inside a unit. Item names can need them, so only units are cleaned.
  const hidden = "[\\u200B-\\u200D\\u2060\\uFEFF]*";
  const rowPattern = new RegExp(
    `(.+?)(के${hidden}[. ]?${hidden}जी${hidden}\\.?|दर्जन|प्रति गोटा)${hidden}\\s*रू\\s*([०-९\\d,.]+)\\s*रू\\s*([०-९\\d,.]+)\\s*रू\\s*([०-९\\d,.]+)`,
    "g"
  );
  let match;

  while ((match = rowPattern.exec(section)) && rows.length < 140) {
    const label = match[1].trim();
    const unit = match[2].replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    const low = match[3].trim();
    const high = match[4].trim();
    const avg = match[5].trim();
    if (label && !/मूल्य|विवरण|ईकाइ/.test(label)) {
      rows.push([label, `${unit} · रू ${low} - ${high} · औसत रू ${avg}`]);
    }
  }

  return {
    updatedAt,
    source: "https://kalimatimarket.gov.np/price",
    preview: rows
  };
}

function validateMarket(data) {
  return Array.isArray(data?.preview)
    && data.preview.length >= 25
    && Boolean(data.updatedAt)
    && data.preview[0]?.[0] === "Published";
}

function formatPanchangTime(localValue, date) {
  const localTime = String(localValue || "").match(/T(\d{2}:\d{2})/)?.[1];
  if (localTime) {
    return localTime;
  }
  if (!date) {
    return "";
  }
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

function formatPanchangWindow(window) {
  const period = Array.isArray(window) ? window[0] : window;
  if (!period?.start || !period?.end) {
    return "";
  }
  return `${formatPanchangTime(period.startLocal, period.start)} - ${formatPanchangTime(period.endLocal, period.end)}`;
}

async function calculatePanchangReference() {
  const { getDailyPanchang } = await import("panchang-ts");
  const date = new Date(`${todayInNepal()}T00:00:00+05:45`);
  const result = getDailyPanchang(date, kathmanduLocation, {
    timezone: nepalTimezoneMinutes,
    region: "nepal"
  });
  if (!result) {
    throw new Error("Panchang calculation unavailable for location");
  }

  const tithi = result.angas?.tithis?.find((item) => item.isActiveAtSunrise) || result.angas?.tithis?.[0];
  const nakshatra = result.angas?.nakshatras?.find((item) => item.isActiveAtSunrise) || result.angas?.nakshatras?.[0];
  const yoga = result.angas?.yogas?.find((item) => item.isActiveAtSunrise) || result.angas?.yogas?.[0];
  const karana = result.angas?.karanas?.find((item) => item.isActiveAtSunrise) || result.angas?.karanas?.[0];
  const tithiLine = [result.calendar?.chandramasa?.name, tithi?.name].filter(Boolean).join(" ");
  const panchangText = [yoga?.name, karana?.name, nakshatra?.name].filter(Boolean).join(" ");

  return {
    updatedAt: todayInNepal(),
    date: todayInNepal(),
    tithiLine,
    panchangText,
    source: "panchang-ts offline calculation",
    sourceUrl: "https://www.npmjs.com/package/panchang-ts",
    authority: "Nepal Panchang Nirnayak Bikas Samiti approved patro should be treated as final for religious decisions.",
    location: "Kathmandu, Nepal",
    components: {
      yoga: yoga?.name || "",
      karana: karana?.name || "",
      nakshatra: nakshatra?.name || "",
      vara: result.angas?.vara?.englishName || result.angas?.vara?.name || "",
      paksha: tithi?.paksha || ""
    },
    timings: {
      sunrise: formatPanchangTime(result.sun?.riseLocal, result.sun?.rise),
      sunset: formatPanchangTime(result.sun?.setLocal, result.sun?.set),
      moonrise: formatPanchangTime(result.moon?.riseLocal, result.moon?.rise),
      moonset: formatPanchangTime(result.moon?.setLocal, result.moon?.set),
      rahuKalam: formatPanchangWindow(result.inauspicious?.rahuKalam),
      gulikaKalam: formatPanchangWindow(result.inauspicious?.gulikaKalam),
      yamaganda: formatPanchangWindow(result.inauspicious?.yamaganda),
      abhijitMuhurta: formatPanchangWindow(result.muhurtas?.abhijit),
      brahmaMuhurta: formatPanchangWindow(result.muhurtas?.brahma),
      vijayaMuhurta: formatPanchangWindow(result.muhurtas?.vijaya),
      godhuliMuhurta: formatPanchangWindow(result.muhurtas?.godhuli),
      amritKala: formatPanchangWindow(result.muhurtas?.amritKala)
    },
    festivals: (result.festivals || []).slice(0, 8).map((festival) => festival.name || festival.englishName || String(festival)),
    note: "Calculated offline with the MIT-licensed panchang-ts library for Kathmandu, Nepal. Confirm sanskar-level decisions with an official patro or priest."
  };
}

function parsePanchangReference(text) {
  const normalized = cleanText(text);
  const date = normalized.match(/([०-९\d]{1,2}\s+\S+\s+[०-९\d]{4},\s*\S+)/)?.[1] || todayInNepal();
  const englishDate = normalized.match(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2},\s+\d{4}\b/)?.[0] || todayInNepal();
  const dateIndex = normalized.indexOf(date);
  const panchangIndex = normalized.indexOf("पञ्चाङ्ग:");
  const tithiCandidate = dateIndex >= 0 && panchangIndex > dateIndex
    ? normalized.slice(dateIndex + date.length, panchangIndex).trim()
    : normalized.match(/(?:शुक्ल|कृष्ण)\s+\S+/)?.[0]?.trim();
  const tithiLine = tithiCandidate
    || fallback.panchang?.tithiLine
    || "";
  const panchangText = normalized.match(/पञ्चाङ्ग:\s*([अ-ह०-९\s:]+?)(?:\s+\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b|#|Aajako)/)?.[1]?.trim()
    || fallback.panchang?.panchangText
    || "";
  const components = panchangText.split(/\s+/).filter(Boolean);

  return {
    updatedAt: englishDate,
    date,
    tithiLine,
    panchangText,
    source: "Hamro Patro daily panchang reference",
    sourceUrl: "https://www.hamropatro.com/rashifal",
    authority: "Nepal Panchang Nirnayak Bikas Samiti approved patro should be treated as final for religious decisions.",
    components: {
      yoga: components[0] || "",
      karana: components[1] || "",
      nakshatra: components.slice(2).join(" ")
    },
    note: "Live reference parsed from Hamro Patro. Use an officially published patro or priest for sanskar-level muhurat."
  };
}

function validatePanchang(data) {
  return Boolean(data?.updatedAt)
    && Boolean(data?.sourceUrl)
    && (Boolean(data?.tithiLine) || Boolean(data?.panchangText));
}

function parseHoroscopeReference(text) {
  const normalized = cleanText(text);
  const hasRashiList = ["मेष", "वृष", "मिथुन", "कर्कट", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुम्भ", "मीन"]
    .every((sign) => normalized.includes(sign));

  return {
    ...fallback.horoscope,
    updatedAt: todayInNepal(),
    source: "Hamro Patro daily rashifal reference",
    sourceUrl: "https://www.hamropatro.com/rashifal",
    providerNote: "Live rashifal source is reachable. The app keeps its own advisory summaries unless a licensed content feed is configured.",
    referenceAvailable: hasRashiList
  };
}

function validateHoroscopeReference(data) {
  return Boolean(data?.sourceUrl) && data?.referenceAvailable === true;
}

function validateHoroscopeText(value) {
  const text = String(value || "").trim();
  return text.length >= 80
    && text.length <= 1400
    && !/<[^>]+>/.test(text)
    && !/copyright|all rights reserved/i.test(text);
}

function normalizeHoroscopeText(text) {
  return cleanText(text)
    .replace(/\*\*/g, "")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim()
    .slice(0, 1400);
}

async function fetchFreeHoroscope(sign, period) {
  const encodedSign = encodeURIComponent(sign);
  const encodedPeriod = encodeURIComponent(period);
  const text = await safeFetch(`https://freehoroscopeapi.com/api/v1/get-horoscope/${encodedPeriod}?sign=${encodedSign}`);
  const payload = JSON.parse(text);
  const data = payload?.data || {};
  const horoscope = normalizeHoroscopeText(data.horoscope);
  if (String(data.period || "").toLowerCase() !== period || !validateHoroscopeText(horoscope)) {
    throw new Error(`Invalid ${period} horoscope for ${sign}`);
  }
  return {
    date: String(data.date || todayInNepal()),
    horoscope
  };
}

async function fetchFreeHoroscopeFeed() {
  const entries = await Promise.allSettled(
    horoscopeSigns.map(async ([key, sign]) => {
      const periodEntries = await Promise.allSettled(
        horoscopePeriods.map(async (period) => [period, await fetchFreeHoroscope(sign, period)])
      );
      const item = {};
      const dates = [];
      periodEntries.forEach((result) => {
        if (result.status !== "fulfilled") {
          return;
        }
        const [period, value] = result.value;
        const fieldName = `${period}En`;
        item[fieldName] = value.horoscope;
        dates.push(value.date);
      });
      if (!item.dailyEn && !item.weeklyEn && !item.monthlyEn) {
        throw new Error(`No usable horoscope periods for ${sign}`);
      }
      item.liveSource = "Free Horoscope API";
      item.liveSourceUrl = "https://www.freehoroscopeapi.com/";
      return [key, item, dates];
    })
  );

  const items = {};
  const dates = new Set();
  entries.forEach((result) => {
    if (result.status !== "fulfilled") {
      return;
    }
    const [key, item, itemDates] = result.value;
    items[key] = item;
    itemDates.forEach((date) => dates.add(date));
  });

  return {
    updatedAt: todayInNepal(),
    source: "Free Horoscope API",
    sourceUrl: "https://www.freehoroscopeapi.com/",
    providerNote: "Daily, weekly and monthly English horoscope text is refreshed from Free Horoscope API. Formal republication terms were not found, so the app attributes the source, caches daily, and keeps Nepali/yearly guidance original.",
    referenceAvailable: Object.keys(items).length === horoscopeSigns.length,
    periods: horoscopePeriods,
    itemCount: Object.keys(items).length,
    sourceDates: Array.from(dates).sort(),
    items
  };
}

function validateFreeHoroscopeFeed(data) {
  return Boolean(data?.sourceUrl)
    && data?.referenceAvailable === true
    && data?.itemCount === horoscopeSigns.length
    && Object.keys(data.items || {}).length === horoscopeSigns.length
    && Object.values(data.items || {}).every((item) => validateHoroscopeText(item.dailyEn)
      && validateHoroscopeText(item.weeklyEn)
      && validateHoroscopeText(item.monthlyEn));
}

function healthOk(source, details = {}) {
  return {
    source,
    status: "live",
    checkedAt: todayInNepal(),
    ...details
  };
}

function parsePublishedDate(value) {
  const normalized = String(value || "")
    .replace(/^(?:Last updated|Updated)\s*:?\s*/i, "")
    .replace(/(\d{1,2}),\s*(\d{4})/, "$1, $2")
    .split(/\s+-\s+\d{1,2}:\d{2}/)[0]
    .trim();
  if (!normalized) {
    return null;
  }
  const timestamp = Date.parse(normalized);
  return Number.isNaN(timestamp) ? null : new Date(timestamp);
}

function evaluateFreshness(updatedAt, maxAgeDays, now = new Date()) {
  if (!Number.isFinite(maxAgeDays)) {
    return null;
  }
  const published = parsePublishedDate(updatedAt);
  if (!published) {
    return null;
  }
  const today = new Date(`${new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now)}T00:00:00Z`);
  const publishedDay = new Date(Date.UTC(
    published.getUTCFullYear(),
    published.getUTCMonth(),
    published.getUTCDate()
  ));
  const ageDays = Math.floor((today - publishedDay) / 86400000);
  return {
    ageDays,
    maxAgeDays,
    stale: ageDays > maxAgeDays || ageDays < -1
  };
}

function healthParsed(source, parsed, maxAgeDays) {
  const details = {
    updatedAt: parsed.updatedAt,
    rowCount: parsed.rates?.length || parsed.rows?.length || parsed.preview?.length || undefined
  };
  const freshness = evaluateFreshness(parsed.updatedAt, maxAgeDays);
  if (freshness?.stale) {
    return {
      source,
      status: "stale",
      checkedAt: todayInNepal(),
      ...details,
      ageDays: freshness.ageDays,
      maxAgeDays: freshness.maxAgeDays,
      reason: freshness.ageDays < 0
        ? "Source published a future-dated timestamp"
        : `Source data is ${freshness.ageDays} days old`
    };
  }
  return healthOk(source, details);
}

function healthFallback(source, reason) {
  return {
    source,
    status: "fallback",
    checkedAt: todayInNepal(),
    reason: reason || "Source unavailable or parser validation failed"
  };
}

function useParsedSource(result, parser, validator, fallbackValue, sourceName, maxAgeDays) {
  if (result.status !== "fulfilled") {
    return {
      value: fallbackValue,
      health: healthFallback(sourceName, result.reason?.message || "Fetch failed")
    };
  }

  try {
    const parsed = parser(result.value);
    if (!validator(parsed)) {
      return {
        value: fallbackValue,
        health: healthFallback(sourceName, "Parsed data did not pass validation")
      };
    }
    return {
      value: parsed,
      health: healthParsed(sourceName, parsed, maxAgeDays)
    };
  } catch (error) {
    return {
      value: fallbackValue,
      health: healthFallback(sourceName, error.message)
    };
  }
}

const savedPriceTtlSeconds = 30 * 24 * 60 * 60;

async function openPriceStore() {
  const { getCache } = await import("@vercel/functions");
  return getCache();
}

function withTimeLimit(work, limitMs) {
  let timer;
  const limit = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Price store timed out")), limitMs);
  });
  return Promise.race([work, limit]).finally(() => clearTimeout(timer));
}

// Keeps each successful read, and returns the last one when a source fails.
// The store can drop entries early, so the bundled prices stay as the final fallback.
async function withLastGoodPrices(key, current, validator, { openStore = openPriceStore, limitMs = 1000 } = {}) {
  const storeKey = `nepal-patro:last-good:v1:${key}`;
  try {
    if (current.health.status === "live") {
      await withTimeLimit(openStore().then((store) => store.set(storeKey, { value: current.value, via: current.health.via }, { ttl: savedPriceTtlSeconds })), limitMs);
      return current;
    }
    if (current.health.status !== "fallback") {
      return current;
    }
    const saved = await withTimeLimit(openStore().then((store) => store.get(storeKey)), limitMs);
    if (!validator(saved?.value)) {
      return current;
    }
    return {
      value: saved.value,
      health: {
        ...current.health,
        savedCopy: "last-good",
        updatedAt: saved.value.updatedAt,
        ...(saved.via ? { via: saved.via } : {})
      }
    };
  } catch (error) {
    console.warn(`Saved ${key} prices unavailable: ${error.message}`);
    return current;
  }
}

function chooseFuelSource(nocResult, backupResult) {
  const official = useParsedSource(nocResult, parseFuel, validateFuel, fallback.fuel, "NOC fuel");
  if (official.health.status !== "fallback") {
    return official;
  }
  const backup = useParsedSource(backupResult, parseHamroFuel, validateFuel, fallback.fuel, "Hamro Patro fuel");
  if (backup.health.status === "fallback") {
    return official;
  }
  return {
    value: backup.value,
    health: { ...backup.health, via: "Hamro Patro", reason: `NOC unavailable: ${official.health.reason}` }
  };
}

function cacheControlFor(data) {
  const hasFallback = Object.values(data.sourceHealth).some((item) => item.status === "fallback");
  return hasFallback
    ? "public, s-maxage=600, stale-while-revalidate=60"
    : "public, s-maxage=3600, stale-while-revalidate=600";
}

async function buildDailyData() {
  const [forexHtml, goldHtml, fuelHtml, fuelBackupHtml, marketHtml, rashifalHtml] = await Promise.allSettled([
    // NRB's server drops connections for a few seconds at a time, so pause and try again.
    // No new try starts after 12 seconds, which keeps a hanging source from holding up the page.
    safeFetchFirst([nrbForexUrl(), "https://www.nrb.org.np/forex/", nrbForexUrl()], { pauseMs: 1500, retryWithinMs: 12000 }),
    safeFetch("https://www.hamropatro.com/gold"),
    safeFetchFirst([
      "https://beta.noc.org.np/api/retail-prices",
      "https://www.noc.org.np/retailprice",
      "https://noc.org.np/retailprice",
      "https://www.noc.org.np/pages?id=2"
    ]),
    safeFetch("https://www.hamropatro.com/en/fuel"),
    safeFetch("https://kalimatimarket.gov.np/price"),
    safeFetch("https://www.hamropatro.com/rashifal")
  ]);
  const [forex, gold, fuel, market] = await Promise.all([
    withLastGoodPrices("forex", useParsedSource(forexHtml, parseForex, validateForex, fallback.forex, "NRB forex", 4), validateForex),
    withLastGoodPrices("gold", useParsedSource(goldHtml, parseGold, validateGold, fallback.gold, "Hamro Patro gold", 4), validateGold),
    withLastGoodPrices("fuel", chooseFuelSource(fuelHtml, fuelBackupHtml), validateFuel),
    withLastGoodPrices("market", useParsedSource(marketHtml, parseMarket, validateMarket, fallback.market, "Kalimati market"), validateMarket)
  ]);
  let panchang;
  try {
    const calculated = await calculatePanchangReference();
    panchang = {
      value: calculated,
      health: healthOk("panchang-ts calculation", {
        updatedAt: calculated.updatedAt,
        location: calculated.location
      })
    };
  } catch (error) {
    panchang = useParsedSource(rashifalHtml, parsePanchangReference, validatePanchang, fallback.panchang, "Hamro Patro panchang");
    panchang.health.reason = `Calculated panchang unavailable: ${error.message}`;
  }
  let horoscope;
  try {
    const freeFeed = await fetchFreeHoroscopeFeed();
    if (!validateFreeHoroscopeFeed(freeFeed)) {
      throw new Error("Free horoscope feed failed validation");
    }
    horoscope = {
      value: {
        ...fallback.horoscope,
        ...freeFeed,
        items: freeFeed.items
      },
      health: healthOk("Free Horoscope API", {
        updatedAt: freeFeed.updatedAt,
        rowCount: freeFeed.itemCount,
        periods: freeFeed.periods.join(", ")
      })
    };
  } catch (error) {
    horoscope = useParsedSource(rashifalHtml, parseHoroscopeReference, validateHoroscopeReference, fallback.horoscope, "Hamro Patro rashifal reference");
    horoscope.health.reason = `Free horoscope feed unavailable: ${error.message}`;
  }

  return {
    ...fallback,
    updatedAt: todayInNepal(),
    sourceNote: "Daily snapshot from allowlisted NRB, Hamro Patro, NOC, Kalimati, and Free Horoscope API sources.",
    forex: forex.value,
    gold: gold.value,
    fuel: fuel.value,
    market: market.value,
    panchang: panchang.value,
    horoscope: horoscope.value,
    sourceHealth: {
      forex: forex.health,
      gold: gold.health,
      fuel: fuel.health,
      market: market.health,
      panchang: panchang.health,
      horoscope: horoscope.health
    }
  };
}

module.exports = async function handler(request, response) {
  setCorsHeaders(request, response);

  if (request?.method === "OPTIONS") {
    if (request?.headers?.origin && !isAllowedApiOrigin(request.headers.origin)) {
      response.status(403).json({ error: "Origin not allowed" });
    } else {
      response.status(204).end();
    }
    return;
  }

  if (request?.method && !["GET", "HEAD"].includes(request.method)) {
    response.setHeader("Allow", "GET, HEAD, OPTIONS");
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const searchParams = getRequestSearchParams(request);
  if (!isAllowedQuery(searchParams)) {
    response.status(400).json({ error: "Unsupported query parameter" });
    return;
  }

  const isManualRefresh = Boolean(request?.query?.refresh)
    || searchParams.has("refresh");
  if (!enforceRateLimit(request, response, isManualRefresh ? manualRefreshRateLimit : defaultRateLimit)) {
    return;
  }

  try {
    const data = await buildDailyData();
    response.setHeader("Cache-Control", isManualRefresh ? "no-store" : cacheControlFor(data));
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.status(200).json(data);
  } catch {
    response.setHeader("Cache-Control", isManualRefresh ? "no-store" : "public, s-maxage=600");
    response.status(200).json({
      ...fallback,
      updatedAt: fallback.updatedAt,
      sourceNote: `${fallback.sourceNote} Live refresh fallback was used.`,
      sourceHealth: {
        forex: healthFallback("NRB forex", "API-level fallback"),
        gold: healthFallback("Hamro Patro gold", "API-level fallback"),
        fuel: healthFallback("NOC fuel", "API-level fallback"),
        market: healthFallback("Kalimati market", "API-level fallback"),
        panchang: healthFallback("panchang-ts calculation", "API-level fallback"),
        horoscope: healthFallback("Free Horoscope API", "API-level fallback")
      }
    });
  }
};

module.exports._internal = {
  parseForex,
  parseNrbForexJson,
  nrbForexUrl,
  safeFetchFirst,
  parseGold,
  parseFuel,
  parseNocFuelJson,
  parseHamroFuel,
  chooseFuelSource,
  withLastGoodPrices,
  cacheControlFor,
  parseMarket,
  parsePanchangReference,
  calculatePanchangReference,
  parseHoroscopeReference,
  fetchFreeHoroscopeFeed,
  validateForex,
  validateGold,
  validateFuel,
  validateMarket,
  validatePanchang,
  validateHoroscopeReference,
  validateFreeHoroscopeFeed,
  parsePublishedDate,
  evaluateFreshness,
  healthParsed,
  useParsedSource
};
