import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { bsMonths, bsToUtc, dateKey, dayValues, festivalDates, panchangFor, root } from "./calendar-rules.mjs";

const require = createRequire(import.meta.url);
const days = require("../data/panchang-days.js");
const { calculateDayWindows } = require("../calculators.js");
const dayMs = 86400000;
const start = Date.parse(`${days.start}T00:00:00Z`);

function loadMonths() {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const match = app.match(/const monthSeed = (\[[\s\S]*?\]);\n\nfunction addDays/);
  const context = {};
  vm.createContext(context);
  vm.runInContext(`this.months = ${match[1]};`, context);
  return JSON.parse(JSON.stringify(context.months));
}

function bsLabel(year, utc) {
  const month = bsMonths.findLastIndex((_, index) => utc >= bsToUtc(year, index + 1, 1));
  return [bsMonths[month], (utc - bsToUtc(year, month + 1, 1)) / dayMs + 1];
}

function validateDailyValues() {
  const fields = ["tithi", "nakshatra", "yoga", "karana", "rashi"];
  assert.ok(start <= bsToUtc(2083, 1, 1) - 7 * dayMs, "daily values must cover the days shown before BS 2083");
  assert.ok(start + days.tithi.length * dayMs >= bsToUtc(2085, 1, 1) + 7 * dayMs, "daily values must cover the days shown after BS 2084");
  for (let index = 0; index < days.tithi.length; index += 1) {
    const utc = start + index * dayMs;
    const expected = dayValues(utc);
    fields.forEach((name) => assert.equal(parseInt(days[name][index], 36), expected[name], `${name} on ${dateKey(utc)}`));
    assert.equal(days.sunrise[index], expected.sunrise, `sunrise on ${dateKey(utc)}`);
    assert.equal(days.sunset[index], expected.sunset, `sunset on ${dateKey(utc)}`);
  }
}

function validateWindows() {
  const keys = { rahu: "rahuKalam", yamaganda: "yamaganda", gulika: "gulikaKalam" };
  const minutes = (value) => ((new Date(value).getTime() + 345 * 60000) % dayMs) / 60000;
  for (let index = 1; index < days.tithi.length; index += 1) {
    const utc = start + index * dayMs;
    const windows = calculateDayWindows(days.sunrise[index], days.sunset[index], days.sunset[index - 1], new Date(utc).getUTCDay());
    const source = panchangFor(utc);
    Object.entries(windows).forEach(([key, window]) => {
      const expected = keys[key] ? source.inauspicious[keys[key]] : source.muhurtas[key];
      if (!expected) return;
      const period = Array.isArray(expected) ? expected[0] : expected;
      assert.ok(Math.abs(window[0] - minutes(period.start)) <= 2 && Math.abs(window[1] - minutes(period.end)) <= 2, `${key} on ${dateKey(utc)}: ${window}`);
    });
  }
}

// Dates from the government holiday lists for BS 2081, 2082 and 2083.
const official = {
  2081: {
    "राम नवमी": ["वैशाख", 5], "बुद्ध जयन्ती": ["जेठ", 10], "जनै पूर्णिमा": ["भदौ", 3], "गाईजात्रा": ["भदौ", 4],
    "श्रीकृष्ण जन्माष्टमी": ["भदौ", 10], "हरितालिका तीज": ["भदौ", 21], "इन्द्रजात्रा": ["आश्विन", 1], "घटस्थापना": ["आश्विन", 17],
    "फूलपाती": ["आश्विन", 24], "लक्ष्मी पूजा": ["कार्तिक", 15], "छठ पर्व": ["कार्तिक", 22], "गुरु नानक जयन्ती": ["कार्तिक", 30],
    "योमरी पुन्हि": ["मंसिर", 30], "सोनाम ल्होसार": ["माघ", 17], "महाशिवरात्रि": ["फागुन", 14], "ग्याल्पो ल्होसार": ["फागुन", 16],
    "फागु पूर्णिमा": ["फागुन", 29], "तराई होली": ["चैत", 1], "घोडे जात्रा": ["चैत", 16]
  },
  2082: {
    "बुद्ध जयन्ती": ["वैशाख", 29], "जनै पूर्णिमा": ["साउन", 24], "गाईजात्रा": ["साउन", 25], "श्रीकृष्ण जन्माष्टमी": ["साउन", 31],
    "हरितालिका तीज": ["भदौ", 10], "इन्द्रजात्रा": ["भदौ", 21], "घटस्थापना": ["आश्विन", 6], "फूलपाती": ["आश्विन", 13],
    "लक्ष्मी पूजा": ["कार्तिक", 3], "छठ पर्व": ["कार्तिक", 10], "योमरी पुन्हि": ["मंसिर", 18], "सोनाम ल्होसार": ["माघ", 5],
    "श्रीपञ्चमी": ["माघ", 9], "महाशिवरात्रि": ["फागुन", 3], "ग्याल्पो ल्होसार": ["फागुन", 6], "फागु पूर्णिमा": ["फागुन", 18],
    "घोडे जात्रा": ["चैत", 4]
  },
  2083: {
    "बुद्ध जयन्ती": ["वैशाख", 18], "जनै पूर्णिमा": ["भदौ", 12], "गाईजात्रा": ["भदौ", 13], "श्रीकृष्ण जन्माष्टमी": ["भदौ", 19],
    "हरितालिका तीज": ["भदौ", 29], "इन्द्रजात्रा": ["आश्विन", 9], "घटस्थापना": ["आश्विन", 25], "फूलपाती": ["आश्विन", 31],
    "लक्ष्मी पूजा": ["कार्तिक", 22], "छठ पर्व": ["कार्तिक", 29], "योमरी पुन्हि": ["पुष", 9], "सोनाम ल्होसार": ["माघ", 24],
    "श्रीपञ्चमी": ["माघ", 28], "महाशिवरात्रि": ["फागुन", 22], "ग्याल्पो ल्होसार": ["फागुन", 25], "फागु पूर्णिमा": ["चैत", 7],
    "तराई होली": ["चैत", 8], "घोडे जात्रा": ["चैत", 23]
  }
};

function validateFestivalRules() {
  Object.entries(official).forEach(([year, dates]) => {
    const found = festivalDates(Number(year));
    Object.entries(dates).forEach(([title, date]) => {
      assert.deepEqual(bsLabel(Number(year), found.get(title)), date, `${title} in BS ${year}`);
    });
  });
}

const gregorianDays = {
  "मजदुर दिवस": "05-01", "विश्व रेडक्रस दिवस": "05-08", "जैविक विविधता दिवस": "05-22", "विश्व वातावरण दिवस": "06-05",
  "विश्व रक्तदाता दिवस": "06-14", "योग दिवस": "06-21", "विश्व फोटोग्राफी दिवस": "08-19", "विश्व साक्षरता दिवस": "09-08",
  "विश्व शान्ति दिवस": "09-21", "विश्व फार्मासिस्ट दिवस": "09-25", "विश्व पर्यटन दिवस": "09-27", "अन्तर्राष्ट्रिय अपाङ्गता दिवस": "12-03",
  "मानव अधिकार दिवस": "12-10", "क्रिसमस डे": "12-25", "अन्तर्राष्ट्रिय शिक्षा दिवस": "01-24", "विश्व सिमसार दिवस": "02-02",
  "विश्व क्यान्सर दिवस": "02-04", "नारी दिवस": "03-08"
};

function validateCalendarEvents(months) {
  for (const year of [2083, 2084]) {
    const inYear = months.filter((month) => month.year === year);
    assert.deepEqual(inYear.map((month) => month.name), bsMonths, `BS ${year} must have all twelve months in order`);
    assert.ok(inYear.every((month) => Boolean(month.provisional) === (year === 2084)), "only BS 2084 dates are provisional");
    const titles = new Map();
    inYear.forEach((month, index) => Object.entries(month.events).forEach(([day, title]) => {
      assert.ok(Number(day) >= 1 && Number(day) <= month.days, `${title} is outside ${month.name} ${year}`);
      title.split(" / ").forEach((part) => titles.set(part, [...(titles.get(part) || []), bsToUtc(year, index + 1, Number(day))]));
    }));
    festivalDates(year).forEach((utc, title) => {
      assert.deepEqual(titles.get(title)?.map(dateKey), [dateKey(utc)], `${title} in the BS ${year} calendar`);
    });
    Object.entries(gregorianDays).forEach(([title, date]) => {
      assert.deepEqual(titles.get(title)?.map((utc) => dateKey(utc).slice(5)), [date], `${title} in the BS ${year} calendar`);
    });
  }
}

validateDailyValues();
validateWindows();
validateFestivalRules();
validateCalendarEvents(loadMonths());
console.log("Calendar checks passed");
