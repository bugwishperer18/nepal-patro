// Calculates daily panchang values and festival dates for Kathmandu with panchang-ts.
// scripts/generate-panchang.mjs writes the daily values, and scripts/validate-calendar.mjs
// checks both against the calendar in app.js and the official 2083 holiday list.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { getDailyPanchang } from "panchang-ts";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const bsMonths = ["वैशाख", "जेठ", "असार", "साउन", "भदौ", "आश्विन", "कार्तिक", "मंसिर", "पुष", "माघ", "फागुन", "चैत"];
export const karanaNames = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti", "Shakuni", "Chatushpada", "Naga", "Kimstughna"];

const dayMs = 86400000;
const nepalOffsetMs = 345 * 60000;
const kathmandu = { latitude: 27.7172, longitude: 85.324 };

const context = {};
vm.createContext(context);
vm.runInContext(`${fs.readFileSync(path.join(root, "vendor/remotemerge-nepali-date-converter/ndc-browser.js"), "utf8")}\nthis.DateConverter = DateConverter;`, context);

export function bsToUtc(year, month, day) {
  const ad = new context.DateConverter(`${year}-${month}-${day}`).toAd();
  return Date.UTC(ad.year, ad.month - 1, ad.date);
}

export function dateKey(utc) {
  return new Date(utc).toISOString().slice(0, 10);
}

function time(value) {
  return new Date(value).getTime();
}

function nepalMinutes(value) {
  return Math.round(((time(value) + nepalOffsetMs) % dayMs) / 60000);
}

const cache = new Map();

export function panchangFor(utc) {
  if (!cache.has(utc)) {
    cache.set(utc, getDailyPanchang(new Date(utc - nepalOffsetMs), kathmandu, { timezone: 345, region: "nepal" }));
  }
  return cache.get(utc);
}

function activeAt(items, moment) {
  return items.find((item) => time(item.startTime) <= moment && moment < time(item.endTime));
}

export function dayValues(utc) {
  const result = panchangFor(utc);
  const sunrise = time(result.sun.rise);
  return {
    tithi: activeAt(result.angas.tithis, sunrise).index,
    nakshatra: activeAt(result.angas.nakshatras, sunrise).index,
    yoga: activeAt(result.angas.yogas, sunrise).index,
    karana: karanaNames.indexOf(activeAt(result.angas.karanas, sunrise).name),
    rashi: result.moon.rashi.index,
    sunrise: nepalMinutes(result.sun.rise),
    sunset: nepalMinutes(result.sun.set)
  };
}

// The moment of the day that decides a festival. Some short tithis miss that moment, and then noon decides.
// The rules reproduce the official holiday dates of BS 2081, 2082 and 2083.
const moments = {
  sunrise: (day) => day.sunrise + 1000,
  noon: (day) => (day.sunrise + day.sunset) / 2,
  sunset: (day) => day.sunset,
  evening: (day) => day.sunset + 48 * 60000,
  midnight: (day) => (day.sunset + day.nextSunrise) / 2
};

// month: amanta lunar month, 0 = Chaitra. tithi: 0 to 14 waxing (14 = full moon), 15 to 29 waning (29 = new moon).
export const festivalRules = [
  { title: "राम नवमी", month: 0, tithi: 8, moment: "noon" },
  { title: "मातातीर्थ औंसी", month: 0, tithi: 29, moment: "sunrise" },
  { title: "बुद्ध जयन्ती", month: 1, tithi: 14, moment: "sunrise" },
  { title: "गुरु पूर्णिमा", month: 3, tithi: 14, moment: "sunrise" },
  { title: "नाग पञ्चमी", month: 4, tithi: 4, moment: "sunrise" },
  { title: "जनै पूर्णिमा", month: 4, tithi: 14, moment: "sunrise" },
  { title: "गाईजात्रा", month: 4, tithi: 15, moment: "sunrise" },
  { title: "श्रीकृष्ण जन्माष्टमी", month: 4, tithi: 22, moment: "sunrise" },
  { title: "कुशे औंसी", month: 4, tithi: 29, moment: "sunrise" },
  { title: "हरितालिका तीज", month: 5, tithi: 2, moment: "sunrise" },
  { title: "इन्द्रजात्रा", month: 5, tithi: 13, moment: "sunrise" },
  { title: "घटस्थापना", month: 6, tithi: 0, moment: "noon" },
  { title: "फूलपाती", month: 6, tithi: 6, moment: "noon" },
  { title: "महाअष्टमी", month: 6, tithi: 7, moment: "noon" },
  { title: "महानवमी", month: 6, tithi: 9, moment: "noon", offset: -1 },
  { title: "विजया दशमी", month: 6, tithi: 9, moment: "noon" },
  { title: "कोजाग्रत पूर्णिमा", month: 6, tithi: 14, moment: "midnight" },
  { title: "लक्ष्मी पूजा", month: 6, tithi: 29, moment: "evening" },
  { title: "गोवर्धन पूजा", month: 7, tithi: 0, moment: "sunrise" },
  { title: "भाइटीका", month: 7, tithi: 1, moment: "sunrise" },
  { title: "छठ पर्व", month: 7, tithi: 5, moment: "sunset" },
  { title: "गुरु नानक जयन्ती", month: 7, tithi: 14, moment: "sunrise" },
  { title: "योमरी पुन्हि", month: 8, tithi: 14, moment: "sunrise" },
  { title: "सोनाम ल्होसार", month: 10, tithi: 0, moment: "sunrise" },
  { title: "श्रीपञ्चमी", month: 10, tithi: 4, moment: "sunrise" },
  { title: "महाशिवरात्रि", month: 10, tithi: 28, moment: "midnight" },
  { title: "ग्याल्पो ल्होसार", month: 11, tithi: 0, moment: "sunrise" },
  { title: "फागु पूर्णिमा", month: 11, tithi: 14, moment: "evening" },
  { title: "तराई होली", month: 11, tithi: 14, moment: "evening", offset: 1 },
  { title: "घोडे जात्रा", month: 11, tithi: 29, moment: "noon" }
];

// Lunar month (0 = Chaitra) and leap flag of the lunar month that contains a moment.
function lunarMonthOf(day, tithi) {
  const calendar = day.result.calendar.chandramasa;
  const sunriseTithi = activeAt(day.result.angas.tithis, day.sunrise + 1000).index;
  let month = calendar.amantaIndex;
  if (sunriseTithi >= 28 && tithi <= 1) month = (month + 1) % 12;
  return { month, leap: calendar.isAdhika };
}

export function festivalDates(year) {
  const start = bsToUtc(year, 1, 1);
  const end = bsToUtc(year + 1, 1, 1);
  const days = [];
  for (let utc = start - 2 * dayMs; utc < end + 2 * dayMs; utc += dayMs) {
    const result = panchangFor(utc);
    days.push({ utc, result, sunrise: time(result.sun.rise), sunset: time(result.sun.set), nextSunrise: time(result.sun.nextRise) });
  }
  const tithiAt = (index, moment) => [index, index + 1, index - 1]
    .map((position) => days[position] && activeAt(days[position].result.angas.tithis, moment))
    .find(Boolean)?.index;
  const found = new Map();
  const search = (rule, moment) => {
    for (let index = 1; index < days.length - 1; index += 1) {
      const day = days[index];
      if (tithiAt(index, moments[moment](day)) !== rule.tithi) continue;
      const lunar = lunarMonthOf(day, rule.tithi);
      if (lunar.leap || lunar.month !== rule.month) continue;
      const utc = day.utc + (rule.offset || 0) * dayMs;
      if (utc >= start && utc < end) return utc;
    }
    return null;
  };
  festivalRules.forEach((rule) => {
    const utc = search(rule, rule.moment) ?? search(rule, "noon");
    if (utc !== null) found.set(rule.title, utc);
  });
  return found;
}
