// Takes the app screenshots in raw/ (needs puppeteer-core, Chrome and cwebp):
//   PUPPETEER=/path/to/node_modules/puppeteer-core node Docs/project-images/raw.cjs hitseer|scraper|appshelf ...
// hitseer is the live site. The other two must run locally with their built-in demo data first, never with real data:
//   scraper:  DATABASE_PATH=/tmp/demo.db python scripts/seed_demo.py, then streamlit run app.py --server.port 8599
//   appshelf: API with scripts/seed_demo_data.py on an empty database, web app on port 3099
const path = require("path");
const fs = require("fs");
const { execFileSync } = require("child_process");
const puppeteer = require(process.env.PUPPETEER || "puppeteer-core");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const shots = {
  hitseer: { url: "https://hitseer-ai.web.app/", size: [1400, 900], ready: () => document.body.innerText.length > 900 && !/Loading…/.test(document.body.innerText) },
  scraper: { url: "http://localhost:8599/results", size: [1500, 1100], ready: () => !!document.querySelector('[data-testid="stSidebar"]') && !document.querySelector('[data-testid="stStatusWidget"]') && document.body.innerText.length > 300 },
  appshelf: { url: "http://localhost:3099/?content_type=both", size: [1180, 760], ready: () => document.body.innerText.length > 300 },
};

(async () => {
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
  for (const name of process.argv.slice(2)) {
    const { url, size, ready } = shots[name];
    const page = await browser.newPage();
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
    await page.setViewport({ width: size[0], height: size[1], deviceScaleFactor: 2 });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(ready, { timeout: 60000 });
    const seen = () => [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight).every((i) => i.complete && i.naturalWidth);
    await page.waitForFunction(seen, { timeout: 20000 }).catch(() => console.log(name + ": some pictures did not load"));
    await wait(3000);
    const png = path.join(__dirname, "raw", name + ".png");
    await page.screenshot({ path: png });
    execFileSync("cwebp", ["-quiet", "-q", "90", png, "-o", png.replace(".png", ".webp")]);
    fs.unlinkSync(png);
    await page.close();
  }
  await browser.close();
})();
