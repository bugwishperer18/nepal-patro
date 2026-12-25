const path = require("path");
const { pathToFileURL } = require("url");
const { test, expect } = require("@playwright/test");

const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 }
];

for (const viewport of viewports) {
  test(`${viewport.name} calendar remains readable in light and dark themes`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/#calendar");
    await expect(page.locator("#calendar")).toBeVisible();
    const cellCount = await page.locator("#calendarGrid [role='gridcell']").count();
    expect(cellCount).toBeGreaterThanOrEqual(35);
    expect(cellCount).toBeLessThanOrEqual(42);

    for (const theme of ["light", "dark"]) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
        localStorage.setItem("nepalPatro:theme", value);
      }, theme);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
      await expect(page.locator("#monthLabel")).toBeVisible();
      await expect(page.locator("#calendarGrid")).toBeVisible();
    }
  });
}

for (const viewport of viewports) {
  test(`${viewport.name} day details close with the X`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.clock.setFixedTime(new Date("2026-12-23T08:00:00Z"));
    await page.goto("/#calendar");
    const dialog = page.locator("#modalBackdrop [role='dialog']");
    // An ordinary day, and one with a festival drawing beside its title.
    for (const day of [".today", ":not(.outside-month):has(.day-event)"]) {
      await page.locator(`#calendarGrid [role='gridcell']${day}`).first().click();
      await expect(dialog).toBeVisible();
      await page.locator("#closeModal").click();
      await expect(dialog).toBeHidden();
    }
  });
}

test("a long festival name keeps the X on a narrow phone's screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.clock.setFixedTime(new Date("2026-06-05T08:00:00Z"));
  await page.goto("/#calendar");
  await page.locator("#calendarGrid .today").click();
  await expect(page.locator("#modalTitle")).toHaveText("World Environment Day");
  await expect(page.locator("#closeModal")).toBeInViewport({ ratio: 1 });
  // The festival drawing sits beside the tabs and must not take their taps.
  const tab = page.locator("[data-tab='notes']");
  await tab.click({ position: { x: (await tab.boundingBox()).width - 3, y: 22 } });
  await expect(page.locator("#personalNote")).toBeVisible();
  await page.locator("#closeModal").click();
  await expect(page.locator("#modalBackdrop")).toBeHidden();
});

test("major tools navigate as dedicated pages", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const route of ["tools", "rates", "horoscope", "loan-calculator", "panchang", "shubha-sait"]) {
    await page.goto(`/#${route}`);
    await expect(page.locator(`#${route}`)).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  }
});

test("installed web shell opens without a network connection", async ({ page, context }) => {
  await page.goto("/#calendar");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#calendar")).toBeVisible();
  await expect(page.locator("#calendarGrid [role='gridcell']").first()).toBeVisible();
});

test("keyboard navigation reaches content and keeps dialog focus contained", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#mainContent")).toBeFocused();

  const day = page.locator("#calendarGrid [role='gridcell']:not(.outside-month)").first();
  await day.focus();
  await page.keyboard.press("Enter");
  const dialog = page.locator("#modalBackdrop [role='dialog']");
  await expect(dialog).toBeVisible();
  await expect(page.locator("#closeModal")).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(dialog.locator("button:visible, a[href]:visible, input:visible, select:visible, textarea:visible").last()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(day).toBeFocused();
});

test("visible interactive controls have an accessible label", async ({ page }) => {
  await page.goto("/#calendar");
  const unnamed = await page.locator("button:visible, a:visible, input:visible, select:visible, textarea:visible").evaluateAll((elements) => elements
    .filter((element) => {
      const labelledBy = element.getAttribute("aria-labelledby");
      const labelledText = labelledBy
        ? labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent || "").join(" ")
        : "";
      const ownText = element.textContent || "";
      const associatedLabel = element.id ? document.querySelector(`label[for="${CSS.escape(element.id)}"]`)?.textContent || "" : "";
      return ![element.getAttribute("aria-label"), labelledText, ownText, associatedLabel, element.getAttribute("title"), element.getAttribute("placeholder")]
        .some((value) => String(value || "").trim());
    })
    .map((element) => `${element.tagName.toLowerCase()}#${element.id}.${element.className}`));
  expect(unnamed).toEqual([]);
});

test("saved prices are labelled and rechecked after a source recovers", async ({ page }) => {
  let calls = 0;
  let recovered = false;
  await page.route("**/api/daily-data*", async (route) => {
    calls += 1;
    const data = structuredClone(require("../data/daily-data.json"));
    Object.values(data.sourceHealth).forEach((item) => { item.status = "live"; });
    if (!recovered) {
      data.sourceHealth.gold.status = "fallback";
    }
    data.sourceHealth.fuel.via = "Hamro Patro";
    await route.fulfill({ json: data });
  });

  await page.goto("/#gold-silver");
  await expect(page.locator("#fuelUpdatedText")).toContainText("via Hamro Patro");
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toHaveText("Saved prices, not live");
  await expect(page.locator("#fuelUpdatedText .saved-price-note")).toHaveCount(0);
  await expect.poll(() => calls).toBe(1);

  await page.reload();
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toBeVisible();
  expect(calls).toBe(1);

  recovered = true;
  await page.evaluate(() => {
    const key = "nepalPatro:dailyDataCache:v2";
    const cached = JSON.parse(localStorage.getItem(key));
    cached.savedAt -= 31 * 60 * 1000;
    localStorage.setItem(key, JSON.stringify(cached));
  });
  await page.reload();
  await expect.poll(() => calls).toBe(2);
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toHaveCount(0);

  await page.reload();
  await expect(page.locator("#fuelUpdatedText")).toContainText("via Hamro Patro");
  expect(calls).toBe(2);
});

test("loan and land calculators show correct results", async ({ page }) => {
  await page.goto("/#land-converter");
  await page.locator("[data-land-unit='ropani']").fill("2");
  await expect(page.locator("[data-land-unit='aana']")).toHaveValue("32");
  await expect(page.locator("#landSummary")).toContainText("10,952 sq.ft");

  await page.goto("/#loan-calculator");
  await expect(page.locator("#loan-calculator")).toContainText(/NPR [1-9]/);
});

test("calendar, day details and auspicious dates use calculated panchang", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date("2026-12-23T08:00:00Z"));
  await page.goto("/#calendar");
  const today = page.locator("#calendarGrid .today");
  await expect(today.locator(".tithi")).toHaveText("Shukla Chaturdashi");
  await today.click();
  await expect(page.locator("#modalRashi")).toHaveText("Taurus");
  await page.locator("[data-tab='panchang']").click();
  await expect(page.locator("#modalNakshatra")).toHaveText("Rohini");
  await expect(page.locator("#modalYoga")).toHaveText("Shubha");
  await page.locator("#closeModal").click();

  await page.goto("/#shubha-sait");
  await expect(page.locator("#saitCorrectionNotice")).toBeVisible();
  await expect(page.locator(".sait-result-card").first()).toContainText(/\d{2}:\d{2} - \d{2}:\d{2}/);
  await expect(page.locator("#saitRows")).toContainText("Rahu Kaal");
  expect(errors).toEqual([]);
});

test("BS 2084 shows a full year of expected events", async ({ page }) => {
  await page.goto("/#calendar");
  const months = page.locator("#monthSelect option");
  await expect(months).toHaveCount(24);
  await page.locator("#monthSelect").selectOption("17");
  await expect(page.locator("#calendarNotice")).toContainText("expected dates");
  await expect(page.locator("#calendarGrid")).toContainText("Vijaya Dashami");
  await expect(page.locator("#monthlyHolidayList")).toContainText("Expected date");
  await page.locator("#monthSelect").selectOption("23");
  await expect(page.locator("#calendarGrid [role='gridcell']:not(.outside-month)")).toHaveCount(31);
});

test("AD mode shows whole Gregorian months", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-25T03:28:00Z"));
  await page.goto("/#calendar");
  const label = page.locator("#monthLabel");
  const days = page.locator("#calendarGrid [role='gridcell']:not(.outside-month) .nepali-day");
  const range = (count) => Array.from({ length: count }, (_, index) => String(index + 1));
  const mode = (name) => page.locator(`[data-calendar-mode='${name}']`).click();

  await mode("ad");
  await expect(label).toHaveText("December 2026");
  await expect(page.locator("#monthSubLabel")).toHaveText("Mangsir to Poush 2083");
  await expect(days).toHaveText(range(31));
  await expect(page.locator("#calendarGrid .today .nepali-day")).toHaveText("25");
  await expect(page.locator("#monthSelect option:checked")).toHaveText("December 2026");
  await expect(page.locator("#monthlyHolidayTitle")).toHaveText("Festivals and holidays in December");
  await expect(page.locator("#monthlyHolidayList")).not.toContainText("January");

  await page.locator("#nextMonth").click();
  await expect(label).toHaveText("January 2027");
  await page.locator("#nextMonth").click();
  await expect(label).toHaveText("February 2027");
  await expect(days).toHaveText(range(28));
  await mode("bs");
  await expect(label).toHaveText("Falgun 2083");
  await mode("ad");
  await expect(label).toHaveText("February 2027");
  await page.locator("#todayButton").click();
  await expect(label).toHaveText("December 2026");
  await mode("bs");
  await expect(label).toHaveText("Poush 2083");
  await expect(days).toHaveText(range(30));

  // The first and last months reach outside the two listed BS years.
  await mode("ad");
  await expect(page.locator("#monthSelect option")).toHaveCount(25);
  await page.locator("#monthSelect").selectOption({ label: "April 2028" });
  await expect(days).toHaveText(range(30));
  await expect(page.locator("#calendarNotice")).toContainText("part of this month shows none");
  await expect(page.locator("#calendarGrid .tithi:empty")).toHaveCount(0);
  await page.locator("#calendarGrid [role='gridcell']", { hasText: /^29/ }).last().click();
  await page.locator("[data-tab='notes']").click();
  await page.locator("#personalNote").fill("Outside the listed years");
  await page.locator("#saveNote").click();
  await page.locator("#closeModal").click();
  await page.locator("#todayButton").click();
  await page.locator("#savedNotesList button").click();
  await expect(page.locator("#modalMonth")).toContainText("April 29, 2028");
  await page.locator("#closeModal").click();
  await expect(label).toHaveText("April 2028");
  await page.locator("#nextMonth").click();
  await expect(label).toHaveText("April 2026");
  await expect(days).toHaveText(range(30));
});

test("Nepali pages show no English from the live data", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-24T08:00:00Z"));
  await page.addInitScript(() => localStorage.setItem("nepalPatro:language", "ne"));
  await page.route("**/api/daily-data*", async (route) => {
    const data = structuredClone(require("../data/daily-data.json"));
    Object.values(data.sourceHealth).forEach((item) => { item.status = "live"; });
    data.sourceHealth.fuel.via = "Hamro Patro";
    data.horoscope.source = "Free Horoscope API";
    data.panchang = {
      ...data.panchang,
      date: "2026-12-24",
      tithiLine: "Margashirsha Purnima",
      components: { yoga: "Shukla", karana: "Bava", nakshatra: "Ardra", vara: "Thursday", paksha: "Shukla" },
      timings: { sunrise: "06:51", sunset: "17:14", moonrise: "17:30", moonset: "08:05" }
    };
    await route.fulfill({ json: data });
  });
  await page.goto("/#panchang");
  await expect(page.locator("#todayMoonTimes")).toHaveText("१७:३० / ०८:०५");

  // Names that stay in Latin letters: the language button, currency codes and two software names.
  const allowed = /^(EN|USD|CNY|EUR|GBP|JPY|AUD|CAD)$|API|panchang-ts|nepali-date-converter/;
  for (const route of ["calendar", "events", "tools", "rates", "gold-silver", "market", "fuel", "horoscope", "horoscope-detail", "date-converter", "land-converter", "loan-calculator", "panchang", "shubha-sait"]) {
    await page.evaluate((hash) => { window.location.hash = hash; }, route);
    await expect(page.locator(`#${route}`)).toBeVisible();
    const english = await page.evaluate(() => {
      const found = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const parent = walker.currentNode.parentElement;
        const text = walker.currentNode.textContent.trim();
        // The small Gregorian day in the calendar grid uses Latin digits on purpose.
        if (/[A-Za-z0-9]/.test(text) && !parent.matches(".english-day, script, style") && (parent.closest("select") || parent).checkVisibility()) found.push(text);
      }
      return found;
    });
    expect(english.filter((text) => !allowed.test(text)), route).toEqual([]);
  }
});

test("saved calculator results follow the chosen language", async ({ page }) => {
  await page.goto("/#loan-calculator");
  await page.locator("[data-i18n='saveCurrentSnapshot']").click();
  await expect(page.locator("#financeProfileSummary")).toContainText("NPR 49,919");
  await page.locator("[data-language='ne']").click();
  await expect(page.locator("#financeProfileSummary")).toContainText("रु ४९,९१९");
  await expect(page.locator("#financeProfileSummary")).not.toContainText(/[A-Za-z0-9]/);
});

test("English market page translates names and dates that only the live list has", async ({ page }) => {
  await page.route("**/api/daily-data*", async (route) => {
    const data = structuredClone(require("../data/daily-data.json"));
    data.market.updatedAt = "पुस ०९, २०८३";
    data.market.preview = [["Published", "पुस ०९, २०८३"], ["स्याउ(जुम्ला)", "के.जी · रू १८०.०० - २००.०० · औसत रू १९०.००"], ["रुख टमाटर", "केजी · रू ९०.०० - १००.०० · औसत रू ९५.००"]];
    await route.fulfill({ json: data });
  });
  await page.goto("/#market");
  await expect(page.locator("#marketUpdatedText")).toContainText("Poush 09, 2083");
  await expect(page.locator("#marketRows")).toContainText("Apple (Jumla)");
  await expect(page.locator("#marketRows")).toContainText("kg · Rs 180.00");
  await expect(page.locator("#marketRows")).not.toContainText(/[\u0900-\u097f]/);
});

test("BS dates convert to the right AD date west of Greenwich", async ({ browser }) => {
  const context = await browser.newContext({ timezoneId: "America/New_York", serviceWorkers: "block" });
  const page = await context.newPage();
  await page.goto("/#date-converter");
  await page.locator("#bsYearInput").fill("2083");
  await page.locator("#bsMonthInput").selectOption("9");
  await page.locator("#bsDayInput").fill("10");
  await expect(page.locator("#bsToAdResult")).toContainText("December 25, 2026");
  await context.close();
});

test("the Mac app keeps the last prices it read when offline", async ({ page }) => {
  let online = true;
  await page.route("https://nepal-patro.vercel.app/api/daily-data*", async (route) => {
    if (!online) {
      await route.abort("internetdisconnected");
      return;
    }
    const data = structuredClone(require("../data/daily-data.json"));
    data.updatedAt = "2026-12-24";
    data.gold.preview[0][1] = "Nrs. 111,222.00";
    data.horoscope.items = { mesh: { dailyEn: "Rashifal of 24 December" } };
    Object.values(data.sourceHealth).forEach((item) => { item.status = "live"; });
    await route.fulfill({ json: data, headers: { "Access-Control-Allow-Origin": "*" } });
  });

  // The Mac app opens the pages from disk.
  const appUrl = `${pathToFileURL(path.join(__dirname, "../index.html")).href}#gold-silver`;
  await page.clock.setFixedTime(new Date("2026-12-24T08:00:00Z"));
  await page.goto(appUrl);
  await expect(page.locator("#goldSilverRows")).toContainText("111,222");
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toHaveCount(0);

  online = false;
  for (const day of ["2026-12-25", "2026-12-26"]) {
    await page.clock.setFixedTime(new Date(`${day}T08:00:00Z`));
    await page.reload();
    await expect(page.locator("#goldUpdatedText .saved-price-note")).toHaveText("Saved prices, not live");
    await expect(page.locator("#goldSilverRows")).toContainText("111,222");
  }

  // An old rashifal would pass as today's.
  expect(await page.evaluate(() => horoscopeData.mesh.dailyEn)).not.toBe("Rashifal of 24 December");

  await page.evaluate(() => forceRefreshDailyData());
  await expect(page.locator("#refreshStatus")).toHaveText("Refresh failed. Showing saved data.");
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toBeVisible();
  await expect(page.locator("#goldSilverRows")).toContainText("111,222");

  online = true;
  await page.reload();
  await expect(page.locator("#goldUpdatedText .saved-price-note")).toHaveCount(0);
});

test("the Android app keeps an unsaved note when the day changes in Nepal", async ({ page }) => {
  const extras = require("node:fs").readFileSync(require.resolve("../android/app/src/main/assets/app-extras.js"), "utf8");
  await page.addInitScript(() => { window.NepalPatroApp = { looks() {}, widgets() {}, share() {}, save() {} }; });
  // What MainActivity does when a page has loaded, and when the person comes back to the app.
  const load = async () => {
    await page.evaluate(extras);
    await page.evaluate(() => { window.sameDay = true; });
  };
  const comeBack = () => page.evaluate("window.nepalPatroCheckDay && nepalPatroCheckDay()");
  const today = page.locator("#calendarGrid .today .english-day");

  // 23:50 on 24 December in Nepal.
  await page.clock.setFixedTime(new Date("2026-12-24T18:05:00Z"));
  await page.goto("/#calendar");
  await load();
  await expect(today).toHaveText("24");
  await page.locator("#calendarGrid .today").click();
  await page.locator("[data-tab='notes']").click();
  await page.locator("#personalNote").fill("Call the priest");

  // 00:10 on 25 December in Nepal.
  await page.clock.setFixedTime(new Date("2026-12-24T18:25:00Z"));
  await comeBack();
  await page.waitForTimeout(500);
  await expect(page.locator("#personalNote")).toBeVisible();
  await expect(page.locator("#personalNote")).toHaveValue("Call the priest");

  // Once the note is saved and its window closed, the page moves on to the new day by itself.
  await page.locator("#saveNote").click();
  await page.locator("#closeModal").click();
  await page.waitForFunction(() => !window.sameDay && document.readyState === "complete");
  await expect(today).toHaveText("25");
  await expect(page.locator("#savedNotesList")).toContainText("Call the priest");

  // With nothing unsaved, coming back on a new day still shows that day at once.
  await load();
  await page.locator("#calendarGrid .today").click();
  await page.clock.setFixedTime(new Date("2026-12-25T18:25:00Z"));
  await comeBack();
  await page.waitForFunction(() => !window.sameDay && document.readyState === "complete");
  await expect(today).toHaveText("26");
});
