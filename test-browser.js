/* Bangees hub browser test — serves site/ locally, blocks external requests.
   Run: node test-browser.js */
const http = require("http");
const fs = require("fs");
const path = require("path");
const puppeteer = require("/home/hatch/workspace/demo-video/node_modules/puppeteer");

const results = [];
function log(name, ok, extra) {
  results.push(ok);
  console.log((ok ? "PASS" : "FAIL") + " — " + name + (extra ? " :: " + extra : ""));
}
const MIME = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png",
  ".webmanifest": "application/manifest+json" };
const root = path.join(__dirname, "site");
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(root, p);
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end("nf"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "text/plain" });
    res.end(buf);
  });
});

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const url = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));
  await page.setRequestInterception(true);
  page.on("request", req => {
    if (req.url().startsWith("http://127.0.0.1")) req.continue();
    else req.abort();
  });

  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0" });

  log("title", (await page.title()).includes("Bangees"));
  log("40 cards rendered", await page.$$eval(".card", els => els.length) === 40);
  log("5 sections", await page.$$eval("#sections section", els => els.length) === 5);
  await page.waitForFunction(
    () => document.getElementById("stats").textContent.includes("40"),
    { timeout: 5000 }).catch(() => {});
  log("stats count up to 40 projects",
    (await page.$eval("#stats", el => el.textContent)).includes("40"));
  log("marquee has 80 name spans (40 x2 loop)",
    await page.$$eval("#marqueeTrack span", els => els.length) === 80);
  log("cards carry category accent attr",
    await page.$$eval(".card[data-cat]", els => els.length) === 40);
  log("aurora floaties present",
    await page.$$eval(".floaty", els => els.length) === 4);
  await page.waitForFunction(
    () => document.querySelectorAll(".card.reveal.in").length >= 4,
    { timeout: 5000 }).catch(() => {});
  log("reveal animation marks visible cards in",
    await page.$$eval(".card.reveal.in", els => els.length) >= 4);
  log("YouTube hero link present", await page.$$eval("#heroSocials a",
    els => els.some(a => a.href === "https://www.youtube.com/@iambangees")));
  log("7 hero socials", await page.$$eval("#heroSocials a", els => els.length) === 7);
  log("5 bot buttons", await page.$$eval(".card .bot", els => els.length) === 5);
  log("6 chips (All + 5)", await page.$$eval(".chip", els => els.length) === 6);

  /* Icon system: SVG everywhere, zero emoji in rendered DOM */
  log("every card has an SVG icon",
    await page.$$eval(".card .icon svg.ic", els => els.length) === 40);
  log("chips + headings + socials carry SVG icons",
    await page.$$eval(".chip svg.ic, h2 svg.ic, .social svg.ic, .contact svg.ic",
      els => els.length) >= 6 + 5 + 7 + 7);
  log("zero emoji in rendered page text", await page.evaluate(() => {
    const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
    return !EMOJI.test(document.body.innerText) &&
      !EMOJI.test(document.getElementById("search").placeholder);
  }));
  log("no horizontal overflow desktop", await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-desktop.png") });

  /* Category filter */
  await page.$$eval(".chip", els => els.find(e => e.dataset.cat === "Games").click());
  log("Games filter -> 5 cards", await page.$$eval(".card", els => els.length) === 5);
  log("Games filter -> 1 section",
    await page.$$eval("#sections section", els => els.length) === 1);

  /* Search */
  await page.$$eval(".chip", els => els.find(e => e.dataset.cat === "All").click());
  await page.type("#search", "jamb");
  log("search jamb -> 1 card (PrepNaija)",
    await page.$$eval(".card h3", els => els.map(e => e.textContent).join()) === "PrepNaija");
  await page.$eval("#search", el => { el.value = ""; el.dispatchEvent(new Event("input")); });
  await page.type("#search", "zzzznope");
  log("no-match shows empty state",
    await page.$eval("#empty", el => el.style.display) === "block");
  await page.$eval("#search", el => { el.value = ""; el.dispatchEvent(new Event("input")); });
  log("clearing search restores 40", await page.$$eval(".card", els => els.length) === 40);

  /* About/contact */
  log("contact grid has 7 entries",
    await page.$$eval("#contactGrid .contact", els => els.length) === 7);
  log("footer mentions Built by Bangees",
    (await page.$eval("footer", el => el.textContent)).includes("Built by Bangees"));

  /* Mobile viewport + screenshot */
  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await page.reload({ waitUntil: "networkidle0" });
  log("mobile still 40 cards", await page.$$eval(".card", els => els.length) === 40);
  log("no horizontal overflow at 360px", await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-mobile.png") });

  log("zero console errors", errors.length === 0, errors.join(" | "));

  await browser.close();
  server.close();
  const passed = results.filter(Boolean).length;
  console.log("\n" + passed + "/" + results.length + " browser tests passed");
  process.exit(passed === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
