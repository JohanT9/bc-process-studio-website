// Skapar delningsbilden og-image.png (1200 × 630) av startsidans hero på svenska.
// Den visas när någon delar en länk till sajten på LinkedIn, Teams, Slack osv.
// Kör efter större ändringar i startsidans hero:  node og-image.js   (kräver Playwright)
const path = require("path");
const { spawn } = require("child_process");
const { chromium } = require("playwright");
const port = 4199;
(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, "serve.js")], { env: { ...process.env, PORT: port } });
  await new Promise(r => server.stdout.once("data", r));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, locale: "sv-SE" });
    await page.goto(`http://localhost:${port}/index.html`);
    await page.evaluate(() => { try { localStorage.setItem("lang", "sv"); } catch (e) {} });
    const sv = page.locator('.lang [data-lang="sv"]');
    if (await sv.count()) await sv.first().click();
    await page.addStyleTag({ content: `
      header.top nav, header.top .lang, header.top .burger, .hero .cta-row { display: none !important; }
      header.top { position: absolute !important; background: transparent !important; box-shadow: none !important; border: 0 !important; }
      .hero { min-height: 630px; display: flex; align-items: center; }` });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(__dirname, "og-image.png") });
    console.log("Skapade og-image.png");
  } finally {
    await browser.close();
    server.kill();
  }
})();
