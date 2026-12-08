// Renders cards.html to public/img/projects/<id>.webp (1200 x 750).
// Needs puppeteer-core, a local Chrome and cwebp:
//   PUPPETEER=/path/to/node_modules/puppeteer-core node Docs/project-images/render.cjs [id ...]
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const puppeteer = require(process.env.PUPPETEER || "puppeteer-core");

const out = path.join(__dirname, "../../public/img/projects");
const csv = fs.readFileSync(path.join(__dirname, "raw/benchmark-steady.csv"), "utf8").trim().split("\n").map((l) => l.split(","));
const ops = (system) => Number(csv.find((r) => r[0] === system && r[1] === "1000000" && r[2] === "8")[3]);
const bars = [
  { name: "PostgreSQL", note: "single node", value: ops("PostgreSQL") },
  { name: "Citus", note: "distributed", value: ops("Citus") },
  { name: "MongoDB", note: "sharded", value: ops("Mongo Sharded") },
];

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cards-"));
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 750, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(__dirname, "cards.html"), { waitUntil: "networkidle0" });
  await page.evaluate((b) => window.drawBars(b), bars);
  await page.evaluate(() => document.fonts.ready);
  for (const el of await page.$$(".shot")) {
    const id = await el.evaluate((n) => n.id);
    if (process.argv.length > 2 && !process.argv.includes(id)) continue;
    const png = path.join(tmp, id + ".png");
    await el.screenshot({ path: png });
    execFileSync("cwebp", ["-quiet", "-q", "84", "-m", "6", png, "-o", path.join(out, id + ".webp")]);
    console.log(id, Math.round(fs.statSync(path.join(out, id + ".webp")).size / 1024) + " KB");
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true });
})();
