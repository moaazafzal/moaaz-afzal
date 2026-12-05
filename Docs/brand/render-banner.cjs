// Renders linkedin-banner.html to linkedin-banner.png (1584 x 396).
// Needs puppeteer-core and a local Chrome: CHROME=/path/to/chrome node Docs/brand/render-banner.cjs
const path = require("path");
const puppeteer = require(process.env.PUPPETEER || "puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1584, height: 396, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(__dirname, "linkedin-banner.html"), { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  const el = await page.$("#banner");
  await el.screenshot({ path: path.join(__dirname, "linkedin-banner.png") });
  await browser.close();
})();
