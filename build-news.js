// Bygger nyheter.html från tilläggets publika release notes:  node build-news.js [sökväg till release-notes.json]
// Standard är ../Thinknine-BC-Process-Intelligence/src/release-notes/release-notes.json.
// Bara versioner med "status": "published" visas. Utkast och den interna CHANGELOG används aldrig.
// news-gate.json spärrar dessutom nya versioner tills Edge Add-ons har certifierat dem: en version
// från och med gateFrom visas först när butikens version (storeVersion) är minst lika ny.
// Sidan har svenska och engelska, som resten av webbplatsen; guide.js byter språk.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const source = path.resolve(process.argv[2] ||
  path.join(root, "..", "Thinknine-BC-Process-Intelligence", "src", "release-notes", "release-notes.json"));

const data = JSON.parse(fs.readFileSync(source, "utf8"));
if (data.schemaVersion !== 1 || !Array.isArray(data.releases)) {
  console.error("Okänt format på release notes (schemaVersion " + data.schemaVersion + "). Inget byggdes.");
  process.exit(1);
}
const parseVersion = v => {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(v || "").trim());
  return m ? m.slice(1).map(Number) : null;
};
const compareVersions = (a, b) => {
  const x = parseVersion(a), y = parseVersion(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
};
const gate = JSON.parse(fs.readFileSync(path.join(root, "news-gate.json"), "utf8"));
if (!parseVersion(gate.gateFrom) || (gate.storeVersion != null && !parseVersion(gate.storeVersion))) {
  console.error("news-gate.json: gateFrom eller storeVersion är inte ett versionsnummer (x.y.z). Inget byggdes.");
  process.exit(1);
}
const certified = r => compareVersions(r.version, gate.gateFrom) < 0 ||
  (gate.storeVersion != null && compareVersions(r.version, gate.storeVersion) <= 0);
const approved = data.releases.filter(r => r.status === "published" && parseVersion(r.version));
const waiting = approved.filter(r => !certified(r));
const published = approved.filter(certified);
for (const release of published) {
  for (const item of release.items) {
    if (!item.text?.["sv-SE"] || !item.text?.["en-US"]) {
      console.error(`${release.version} ${item.id}: saknar svensk eller engelsk text. Inget byggdes.`);
      process.exit(1);
    }
  }
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const en = {};
let n = 0;
const t = (sv, eng, tag = "span", attrs = "") => {
  const key = "n" + (++n);
  en[key] = esc(eng);
  return `<${tag}${attrs ? " " + attrs : ""} data-i18n="${key}">${esc(sv)}</${tag}>`;
};
const date = (value, locale) => new Date(value + "T12:00:00Z")
  .toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const releases = published.length
  ? published.map(r => `<article class="news-release" id="v${esc(r.version)}">
      <h2>${t("Version " + r.version, "Version " + r.version)} <small>${t(date(r.date, "sv-SE"), date(r.date, "en-US"), "time", `datetime="${esc(r.date)}"`)}</small></h2>
      <ul>${r.items.map(i => t(i.text["sv-SE"], i.text["en-US"], "li")).join("")}</ul>
    </article>`).join("\n    ")
  : t("Inga nyheter är publicerade än. Titta in igen efter nästa version.",
      "No news has been published yet. Check back after the next version.", "p", 'class="news-empty"');

const html = `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nyheter – BC Process Studio</title>
<meta name="description" content="Det som är nytt i varje version av BC Process Studio.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect x='4' y='4' width='120' height='120' rx='26' fill='%2300838a'/%3E%3Ctext x='67' y='85' fill='%23fff' font-family='Segoe UI,Arial,sans-serif' font-size='64' font-weight='700' text-anchor='middle'%3EB%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="guide.css">
</head>
<body>
<!-- Genererad av build-news.js. Ändra i tilläggets src/release-notes/release-notes.json, inte här. -->

<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="BC Process Studio">
      <svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="lg" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse"><stop stop-color="#00a6a6"/><stop offset="1" stop-color="#006b70"/></linearGradient></defs><rect x="4" y="4" width="120" height="120" rx="26" fill="url(#lg)"/><text x="67" y="85" fill="#fff" font-family="Segoe UI,Arial,sans-serif" font-size="64" font-weight="700" text-anchor="middle">B</text></svg>
      <span>BC Process Studio</span>
    </a>
    <nav aria-label="Webbplats" data-i18n-attr="aria-label:nav_label">
      <a href="index.html" data-i18n="nav_home">Produkten</a>
      <a href="guider.html" data-i18n="nav_guides">Guider</a>
      <a href="nyheter.html" aria-current="page" data-i18n="nav_news">Nyheter</a>
    </nav>
    <div class="lang" role="group" aria-label="Språk / Language">
      <button type="button" data-lang="sv" aria-pressed="true">SV</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
  </div>
</header>

<main>
<section class="hero">
  <div class="wrap">
    <p class="eyebrow" data-i18n="h_eyebrow">Nyheter</p>
    <h1 data-i18n="h_title">Det här är nytt i BC Process Studio</h1>
    <p class="lead" data-i18n="h_lead">Tillägget uppdateras av sig självt i Edge. Här ser du vad varje version ger dig.</p>
  </div>
</section>
<section class="news">
  <div class="wrap">
    ${releases}
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <p data-i18n="foot">BC Process Studio är en fristående produkt och är inte knuten till Microsoft. Microsoft, Dynamics 365, Business Central, Entra och Edge är varumärken som tillhör Microsoft-koncernen.</p>
    <p>© <span id="yr"></span> BC Process Studio</p>
  </div>
</footer>

<script>
window.GUIDE_EN = ${JSON.stringify(Object.assign({
  _title: "What's new – BC Process Studio",
  _desc: "What is new in each version of BC Process Studio.",
  nav_label: "Site", nav_home: "Product", nav_guides: "Guides", nav_news: "What's new",
  h_eyebrow: "What's new", h_title: "What's new in BC Process Studio",
  h_lead: "The extension updates itself in Edge. Here you see what each version gives you.",
  foot: "BC Process Studio is an independent product and is not affiliated with Microsoft. Microsoft, Dynamics 365, Business Central, Entra and Edge are trademarks of the Microsoft group of companies."
}, en), null, 0).replace(/</g, "\\u003c")};
</script>
<script src="guide.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, "nyheter.html"), html, "utf8");
console.log(`Byggde nyheter.html med ${published.length} publicerade version(er).`);
if (waiting.length) {
  console.log(`Väntar på Edge-certifiering (butiken har ${gate.storeVersion || "ingen version än"}): ` +
    waiting.map(r => r.version).join(", "));
}
