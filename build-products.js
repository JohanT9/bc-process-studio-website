// Bygger produktsidorna (processdokument, tester, felrapporter, go-live) från products/*.js:  node build-products.js
// Som guiderna skrivs varje text på svenska och engelska sida vid sida. Svenskan hamnar i sidan,
// engelskan i window.GUIDE_EN, och guide.js byter språk. Stilen finns i guide.css och produkt.css.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const nav = require("./site-nav");

function helpers() {
  let n = 0;
  const en = {};
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, "&amp;");
  const t = (sv, eng, tag = "span", attrs = "") => {
    const key = "p" + (++n);
    en[key] = eng;
    return `<${tag}${attrs ? " " + attrs : ""} data-i18n="${key}">${esc(sv)}</${tag}>`;
  };
  // [X] och liknande platshållare i exempelbilden.
  const ph = (sv = "[X]", eng = sv) => t(sv, eng, "span", 'class="ph"');
  return { en, t, ph };
}

const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

// Kontaktformuläret på kontakt.html. Skickas till contact.php av kontakt.js.
function contactForm(h) {
  const { t } = h;
  const field = (name, sv, en, input, extra = "") =>
    `<div class="c-field${extra}">${t(sv, en, "label", `for="c-${name}"`)}${input}</div>`;
  return `<div class="c-wrap">
    <form class="c-form" id="contact-form" action="contact.php" method="post" novalidate>
      <fieldset class="c-topics">
        ${t("Vad gäller det?", "What is it about?", "legend")}
        <label><input type="radio" name="topic" value="demo" checked>${t("Boka en demo", "Book a demo")}</label>
        <label><input type="radio" name="topic" value="question">${t("Fråga", "Question")}</label>
        <label><input type="radio" name="topic" value="license">${t("Licens", "License")}</label>
      </fieldset>
      <div class="c-row">
        ${field("name", "Namn", "Name", '<input id="c-name" name="name" type="text" autocomplete="name" required maxlength="120">')}
        ${field("email", "E-post", "Email", '<input id="c-email" name="email" type="email" autocomplete="email" required maxlength="200">')}
      </div>
      ${field("company", "Företag (valfritt)", "Company (optional)", '<input id="c-company" name="company" type="text" autocomplete="organization" maxlength="160">')}
      ${field("message", "Meddelande", "Message", '<textarea id="c-message" name="message" rows="6" required maxlength="5000"></textarea>')}
      <div class="c-hp" aria-hidden="true"><label for="c-website">Webbplats</label><input id="c-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="elapsed" value="0">
      <input type="hidden" name="lang" value="sv">
      <div class="c-send">
        ${t("Skicka", "Send", "button", 'type="submit" class="btn btn-primary"')}
        <p class="c-status" role="status" aria-live="polite"></p>
      </div>
      ${t("Fyll i namn, en giltig e-postadress och ett meddelande.", "Fill in your name, a valid email address and a message.", "span", 'hidden data-msg="invalid"')}
      ${t("Skickar …", "Sending …", "span", 'hidden data-msg="sending"')}
      ${t("Tack! Vi har fått ditt meddelande och svarar så snart vi kan.", "Thank you! We have received your message and will reply as soon as we can.", "span", 'hidden data-msg="ok"')}
      ${t("Meddelandet kunde inte skickas. Mejla oss på info@bc-process-studio.com i stället.", "The message could not be sent. Email us at info@bc-process-studio.com instead.", "span", 'hidden data-msg="error"')}
    </form>
    <aside class="c-aside">
      ${t("Mejla oss direkt", "Email us directly", "h3")}
      <p><a href="mailto:info@bc-process-studio.com">info@bc-process-studio.com</a></p>
      ${t("Skriv på svenska eller engelska.", "Write in Swedish or English.", "p")}
      ${t("Vill du prova själv?", "Want to try it yourself?", "h3")}
      ${t("Installera tillägget och prova i 14 dagar.", "Install the extension and try it for 14 days.", "p")}
      ${t("Kom igång →", "Get started →", "a", 'class="more" href="kom-igang.html"')}
    </aside>
  </div>`;
}

function block(b, h) {
  const { t } = h;
  const head = b.title ? `<div class="head">${t(b.title[0], b.title[1], "h2")}${b.lead ? t(b.lead[0], b.lead[1], "p") : ""}</div>` : "";
  let inner = "";
  if (b.type === "steps") {
    inner = `<ol class="p-steps">${b.items.map(([tSv, tEn, pSv, pEn], i) =>
      `<li><span class="n" aria-hidden="true">${b.check ? CHECK : i + 1}</span>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</li>`).join("")}</ol>`;
  } else if (b.type === "two") {
    inner = `<div class="p-two">${b.items.map(([tSv, tEn, pSv, pEn]) => `<div>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</div>`).join("")}</div>`;
  } else if (b.type === "feats") {
    inner = `<div class="p-feats">${b.items.map(([tSv, tEn, pSv, pEn]) => `<div>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</div>`).join("")}</div>`;
  } else if (b.type === "form") {
    inner = contactForm(h);
  } else if (b.type === "quote") {
    inner = t(b.text[0], b.text[1], "p", 'class="p-quote"');
  }
  return `<section class="p-sec${b.alt ? " alt" : ""}"${b.id ? ` id="${b.id}"` : ""}>
  <div class="wrap">
    ${head}${inner}
  </div>
</section>`;
}

function page(g, h) {
  const { t } = h;
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${g.title[0]} – BC Process Studio</title>
<meta name="description" content="${g.desc[0]}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect x='4' y='4' width='120' height='120' rx='26' fill='%2300838a'/%3E%3Ctext x='67' y='85' fill='%23fff' font-family='Segoe UI,Arial,sans-serif' font-size='64' font-weight='700' text-anchor='middle'%3EB%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="guide.css">
<link rel="stylesheet" href="site-nav.css">
<link rel="stylesheet" href="produkt.css">
</head>
<body class="${g.cls}">
<!-- Byggd av build-products.js från products/${g.src}. Ändra där och kör node build-products.js. -->
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="BC Process Studio">
      <svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="lg" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse"><stop stop-color="#00a6a6"/><stop offset="1" stop-color="#006b70"/></linearGradient></defs><rect x="4" y="4" width="120" height="120" rx="26" fill="url(#lg)"/><text x="67" y="85" fill="#fff" font-family="Segoe UI,Arial,sans-serif" font-size="64" font-weight="700" text-anchor="middle">B</text></svg>
      <span>BC Process Studio</span>
    </a>
    ${nav(g.current)}
    <div class="lang" role="group" aria-label="Språk / Language">
      <button type="button" data-lang="sv" aria-pressed="true">SV</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
  </div>
</header>

<main>
<section class="hero p-hero${g.example ? "" : " p-hero-solo"}">
  <div class="wrap">
    ${t(g.eyebrow[0], g.eyebrow[1], "p", 'class="eyebrow"')}
    ${t(g.h1[0], g.h1[1], "h1")}
    ${t(g.lead[0], g.lead[1], "p", 'class="lead"')}
    ${g.guide ? `<div class="row">
      ${t("Prova gratis", "Try it free", "a", 'class="btn btn-primary" href="kom-igang.html"')}
      ${t(g.guide[1], g.guide[2], "a", `class="btn btn-ghost" href="${g.guide[0]}"`)}
    </div>` : ""}
  </div>
</section>

${g.example ? `<div class="wrap p-shot">
  <figure class="p-frame" style="margin:0">
    <div class="p-ex" role="img" data-i18n-attr="aria-label:ex_label" aria-label="${g.exLabel[0]}">
      ${t("Exempel", "Example", "span", 'class="ex"')}
      ${g.example}
    </div>
    ${t("Förenklad exempelbild. [X] står för det som visas från era egna processer.", "Simplified example. [X] stands for what is shown from your own processes.", "figcaption", 'class="p-cap"')}
  </figure>
</div>` : ""}

${g.blocks.map(b => block(b, h)).join("\n\n")}

${g.next ? `<section class="p-sec" style="padding-top:0">
  <div class="wrap">
    <div class="p-next">
      <div>${t(g.next.title[0], g.next.title[1], "h2")}${t(g.next.text[0], g.next.text[1], "p")}</div>
      ${t(g.next.label[0], g.next.label[1], "a", `class="btn btn-line" href="${g.next.href}"`)}
    </div>
  </div>
</section>` : ""}

${g.noFinal ? "" : `<section class="final" style="margin-top:0">
  <div class="wrap">
    ${t("Se det med era egna processer", "See it with your own processes", "h2")}
    ${t("Installera tillägget och prova i 14 dagar, eller hör av dig så visar vi.", "Install the extension and try it for 14 days, or get in touch and we will show you.", "p", 'class="lead"')}
    <div class="row">
      ${t("Kom igång", "Get started", "a", 'class="btn btn-primary" href="kom-igang.html"')}
      ${t("Kontakta oss", "Contact us", "a", 'class="btn btn-ghost" href="kontakt.html?amne=question"')}
    </div>
  </div>
</section>`}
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
    _title: g.title[1] + " – BC Process Studio", _desc: g.desc[1],
    nav_label: "Site", ex_label: g.exLabel ? g.exLabel[1] : ""
  }, h.en), null, 0).replace(/</g, "\\u003c")};
</script>
<script src="guide.js"></script>
<script src="site-menu.js"></script>${g.script ? `\n<script src="${g.script}"></script>` : ""}
</body>
</html>
`;
}

const dir = path.join(root, "products");
const built = [];
for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) {
  const h = helpers();
  const g = require(path.join(dir, file))(h);
  g.src = file;
  fs.writeFileSync(path.join(root, g.file), page(g, h), "utf8");
  built.push(g.file);
}
console.log("Byggde " + built.length + " produktsidor: " + built.join(", "));

// Ge CSS- och JS-länkarna en ny version så att webbläsarna inte visar gamla filer ur cachen.
require("./stamp-assets");
