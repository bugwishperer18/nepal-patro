const { _electron: electron } = require("@playwright/test");

async function main() {
  const executablePath = process.argv[2];
  if (!executablePath) {
    throw new Error("Usage: node scripts/check-macos-app.cjs <path to app executable>");
  }

  const app = await electron.launch({ executablePath, timeout: 60000 });
  try {
    const page = await app.firstWindow();
    const cells = page.locator("#calendarGrid [role='gridcell']");
    await cells.first().waitFor({ state: "visible", timeout: 30000 });
    const count = await cells.count();
    if (count < 35 || count > 42) {
      throw new Error(`Calendar shows ${count} days, expected 35 to 42`);
    }
    await page.screenshot({ path: "test-results/macos-app.png" });
    console.log(`macOS app opened with ${count} calendar days`);
  } finally {
    await app.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
