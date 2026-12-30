// Bygger guidesidorna från guides/*.js:  node build-guides.js
// Varje guide skrivs med svensk och engelsk text sida vid sida. Skriptet ger varje text en nyckel,
// lägger svenskan i sidan och engelskan i window.GUIDE_EN, och guide.js byter språk.
// Bilderna ritas i guide-shots.js av delarna i guide-ui.js.
// guide-spela-in.html är handskriven: där byts bara bilderna och deras engelska text.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const nav = require("./site-nav");

// Det som hör till versionen efter 5.0.4 märks med "Nästa version" (soon) tills Edge Add-ons har den
// (storeVersion i news-gate.json). Vid nästa bygge efter det försvinner märkningen av sig själv.
// Det som kom efter 5.1.0 märks på samma sätt med "Kommande version" (coming). Gränserna står i guides/lib/release.js.
const { next: released, coming: comingReleased } = require("./guides/lib/release");

const CATS = {
  doc: ["Dokumentera", "Document"],
  test: ["Testa", "Test"],
  train: ["Utbilda", "Train"],
  bug: ["Rapportera fel", "Report issues"],
  admin: ["Inställningar och IT", "Settings and IT"]
};

// Bilder som visar en hel sida i programmet får hela spaltens bredd.
const WIDE = new Set(["granska-oversikt", "granska-bild", "mallar-redigera", "bibliotek-lista", "sviter-oversikt", "golive-svar", "kunder-oversikt", "oversikt-vantar", "oversikt-datum", "interaktiv-steg", "interaktiv-meny", "visa-mig-ring", "testa-panel", "varden-kor", "spela-in-arbeta", "utbildning-folj", "utbildning-din", "utbildning-visa"]);
const used = new Set();
function mock(h, shot) {
  h.shots = h.shots || require("./guide-shots")(h);
  if (!h.shots[shot]) throw new Error("Bilden finns inte i guide-shots.js: " + shot);
  used.add(shot);
  return `<div class="mock" aria-hidden="true">${h.shots[shot]()}</div>`;
}

function helpers(prefix = "k") {
  let n = 0;
  const en = {};
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, "&amp;");
  const t = (sv, eng, tag = "span", attrs = "") => {
    const key = prefix + (++n);
    en[key] = eng;
    return `<${tag}${attrs ? " " + attrs : ""} data-i18n="${key}">${esc(sv)}</${tag}>`;
  };
  const h = {
    en, t, released,
    p: (sv, eng) => t(sv, eng, "p"),
    b: (sv, eng) => t(sv, eng, "b"),
    steps: list => `<ol class="do">${list.map(([sv, eng]) => t(sv, eng, "li")).join("")}</ol>`,
    note: (sv, eng, warn) => `<div class="note${warn ? " warn" : ""}">${warn
      ? '<svg viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>'
      : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>'}${t(sv, eng, "p")}</div>`,
    soon: (sv, eng) => released ? "" : `<div class="note soon">${t("Nästa version", "Next version", "span", 'class="soon-tag"')}${t(sv, eng, "p")}</div>`,
    coming: (sv, eng) => comingReleased ? "" : `<div class="note soon">${t("Kommande version", "Upcoming version", "span", 'class="soon-tag coming"')}${t(sv, eng, "p")}</div>`,
    // Hur det heter i 5.1.0 och äldre. Försvinner tillsammans med märkningen "Kommande version".
    older: text => comingReleased ? "" : text,
    txt: (...parts) => `<div class="txt">${parts.join("")}</div>`,
    duo: (a, b) => `<div class="duo">${a}${b}</div>`,
    // Bilden själv ritas i guide-shots.js.
    fig: (shot, capSv, capEn) =>
      `<figure class="shot${WIDE.has(shot) ? " wide" : ""}" data-shot="${shot}">${mock(h, shot)}${t(capSv, capEn, "figcaption")}</figure>`,
    chrome: (url = "businesscentral.dynamics.com", ext = "") =>
      `<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url">${url}</span>${ext}</div>`,
    extIcon: (pin) => `<span class="ext hot${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""}><svg viewBox="0 0 128 128"><rect x="4" y="4" width="120" height="120" rx="26" fill="#00838a"/><text x="67" y="85" fill="#fff" font-family="Segoe UI,Arial" font-size="64" font-weight="700" text-anchor="middle">B</text></svg></span>`,
    pin: n => `class="pin" data-pin="${n}"`,
    icon: {
      doc: '<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
      bug: '<svg viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>',
      test: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6z"/><path d="M9 9l2 2 4-4M9 16l2 2 4-4"/></svg>',
      folder: '<svg viewBox="0 0 24 24"><path d="M3 7h7l2 2h9v10H3z"/></svg>',
      list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/></svg>'
    }
  };
  return h;
}

const LEARN_ICONS = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h16"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7"/></svg>'
];

function page(g, h) {
  const { t } = h;
  const [catSv, catEn] = CATS[g.cat];
  const numbered = g.sections.filter(s => !s.plain);
  let i = 0;
  const sections = g.sections.map(s => {
    const num = s.plain ? "" : `<span class="n">${++i}</span>`;
    return `<section id="${s.id}" class="g-sec"><h2>${num}${t(s.title[0], s.title[1])}</h2>${s.body}</section>`;
  }).join("\n");
  const toc = [...g.sections.map(s => [s.id, s.toc || s.title]),
    ...(g.tips ? [["tips", ["Tips", "Tips"]]] : []),
    ...(g.faq ? [["problem", ["Fungerar det inte?", "Not working?"]]] : [])]
    .map(([id, [sv, en]]) => t(sv, en, "a", `href="#${id}"`)).join("");
  const learn = g.learn ? `<div class="learn">${g.learn.map(([tSv, tEn, pSv, pEn], k) =>
    `<div>${LEARN_ICONS[k % 3]}<p>${t(tSv, tEn, "b")}${t(pSv, pEn)}</p></div>`).join("")}</div>` : "";
  const tips = g.tips ? `<section id="tips" class="g-sec"><h2>${t("Tips", "Tips")}</h2><div class="tips">${g.tips.map(([a, b, c, d]) =>
    `<div>${t(a, b, "h3")}${t(c, d, "p")}</div>`).join("")}</div></section>` : "";
  const faq = g.faq ? `<section id="problem" class="g-sec"><h2>${t("Fungerar det inte?", "Not working?")}</h2><div class="faq">${g.faq.map(f =>
    `<details>${t(f.q[0], f.q[1], "summary")}<div>${f.says ? t(f.says[0], f.says[1], "p", 'class="says"') : ""}${t(f.a[0], f.a[1], "p")}</div></details>`).join("")}</div></section>` : "";
  const next = g.next ? `<section class="g-sec"><h2>${t("Nästa steg", "Next steps")}</h2><div class="next">${g.next.map(([href, tSv, tEn, pSv, pEn]) =>
    `<a href="${href}">${t("Guide", "Guide", "small")}${t(tSv, tEn, "b")}${t(pSv, pEn)}</a>`).join("")}</div></section>` : "";
  const chip = (svg, [sv, en]) => `<span class="chip">${svg}${t(sv, en)}</span>`;

  const body = `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${(g.seo || g.title)[0]} – BC Process Studio</title>
<meta name="description" content="${g.desc[0]}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/favicon-96.png" sizes="96x96">
<link rel="stylesheet" href="guide.css">
<link rel="stylesheet" href="guide-bilder.css">
<link rel="stylesheet" href="site-nav.css">
</head>
<body>
<!-- Byggd av build-guides.js från guides/${g.src}. Ändra där och kör node build-guides.js. -->
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="BC Process Studio">
      <svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="lg" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse"><stop stop-color="#00a6a6"/><stop offset="1" stop-color="#006b70"/></linearGradient></defs><rect x="4" y="4" width="120" height="120" rx="26" fill="url(#lg)"/><text x="67" y="85" fill="#fff" font-family="Segoe UI,Arial,sans-serif" font-size="64" font-weight="700" text-anchor="middle">B</text></svg>
      <span>BC Process Studio</span>
    </a>
    ${nav(g.file === "guide-integritet.html" ? "privacy" : "guides")}
    <div class="lang" role="group" aria-label="Språk / Language">
      <button type="button" data-lang="sv" aria-pressed="true">SV</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
  </div>
</header>

<main>
<section class="hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Du är här" data-i18n-attr="aria-label:cr_label">${t("Guider", "Guides", "a", 'href="guider.html"')}<span aria-hidden="true">›</span>${t(catSv, catEn)}</nav>
    ${t("Guide · " + catSv, "Guide · " + catEn, "p", 'class="eyebrow"')}
    ${t(g.title[0], g.title[1], "h1")}
    ${t(g.lead[0], g.lead[1], "p", 'class="lead"')}
    <div class="chips">
      ${chip('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', g.time)}
      ${chip('<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 4.5-6.5 8-6.5s6.5 2 8 6.5"/></svg>', g.who)}
      ${g.need ? chip('<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>', g.need) : ""}
    </div>
  </div>
</section>

<div class="wrap g-body">
  <div class="g-layout">
    <nav class="toc" aria-label="Innehåll" data-i18n-attr="aria-label:toc_label">${t("Innehåll", "Contents", "p")}${toc}</nav>
    <div class="g-main">
${g.soon ? h.soon(...g.soon) : ""}${g.coming ? h.coming(...g.coming) : ""}
${learn}
${sections}
${tips}
${faq}
${next}
    </div>
  </div>
</div>

<section class="final">
  <div class="wrap">
    ${t("Fastnade du någonstans?", "Stuck somewhere?", "h2")}
    ${t("Skriv till oss, så hjälper vi dig vidare.", "Write to us and we will help you on.", "p", 'class="lead"')}
    <div class="row">
      ${t("Kontakta oss", "Contact us", "a", 'class="btn btn-primary" href="kontakt.html?amne=question"')}
      ${t("Till alla guider", "To all guides", "a", 'class="btn btn-ghost" href="guider.html"')}
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    ${t("BC Process Studio är en fristående produkt och är inte knuten till Microsoft. Microsoft, Dynamics 365, Business Central, Entra och Edge är varumärken som tillhör Microsoft-koncernen.",
      "BC Process Studio is an independent product and is not affiliated with Microsoft. Microsoft, Dynamics 365, Business Central, Entra and Edge are trademarks of the Microsoft group of companies.", "p")}
    <p>© <span id="yr"></span> BC Process Studio</p>
  </div>
</footer>

<script>
window.GUIDE_EN = ${JSON.stringify(Object.assign({
    _title: (g.seo || g.title)[1] + " – BC Process Studio", _desc: g.desc[1],
    nav_label: "Site", cr_label: "You are here", toc_label: "Contents"
  }, h.en), null, 0).replace(/</g, "\\u003c")};
</script>
<script src="sprak.js"></script>
<script src="guide.js"></script>
<script src="site-menu.js"></script>
</body>
</html>
`;
  return body;
}

const dir = path.join(root, "guides");
const built = [];
for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) {
  const h = helpers();
  const g = require(path.join(dir, file))(h);
  g.src = file;
  const out = path.join(root, g.file);
  fs.writeFileSync(out, page(g, h), "utf8");
  built.push(g.file);
}
// Bilderna i guide-spela-in.html. Texten i bilderna har nycklarna m_1, m_2 och så vidare.
{
  const file = path.join(root, "guide-spela-in.html");
  const h = helpers("m_");
  const page = fs.readFileSync(file, "utf8")
    .replace(/(<figure class="shot)(?: wide)?(" data-shot="([^"]+)">)[\s\S]*?(\s*<figcaption)/g, (all, open, rest, shot, end) =>
      open + (WIDE.has(shot) ? " wide" : "") + rest + mock(h, shot) + end)
    .replace(/(\/\/ Bilderna, från build-guides\.js\n)[^\n]*/, (all, head) => head + JSON.stringify(h.en).slice(1, -1).replace(/</g, "\\u003c"));
  fs.writeFileSync(file, page, "utf8");
}
const unused = Object.keys(require("./guide-shots")(helpers())).filter(shot => !used.has(shot));
if (unused.length) console.warn("Bilder som ingen guide använder: " + unused.join(", "));
// Märkningen på korten i guider.html och på startsidan.
for (const [done, cls] of [[released, "soon-tag"], [comingReleased, "soon-tag coming"]]) {
  if (!done) continue;
  for (const file of ["guider.html", "index.html"]) {
    const index = path.join(root, file);
    fs.writeFileSync(index, fs.readFileSync(index, "utf8").replace(new RegExp(`<span class="${cls}"[^>]*>[^<]*</span>`, "g"), ""), "utf8");
  }
}
console.log("Byggde " + built.length + " guider: " + built.join(", "));

// Ge CSS- och JS-länkarna en ny version så att webbläsarna inte visar gamla filer ur cachen.
require("./stamp-assets");
