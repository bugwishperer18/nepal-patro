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
