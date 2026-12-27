// Bygger produktsidorna (processdokument, tester, felrapporter, go-live) från products/*.js:  node build-products.js
// Som guiderna skrivs varje text på svenska och engelska sida vid sida. Svenskan hamnar i sidan,
// engelskan i window.GUIDE_EN, och guide.js byter språk. Stilen finns i guide.css och produkt.css.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const nav = require("./site-nav");
const { coming: comingReleased } = require("./guides/lib/release");

function helpers() {
  let n = 0;
  const en = {};
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, "&amp;");
  const t = (sv, eng, tag = "span", attrs = "") => {
    const key = "p" + (++n);
    en[key] = eng;
    return `<${tag}${attrs ? " " + attrs : ""} data-i18n="${key}">${esc(sv)}</${tag}>`;
  };
  // Ring med ett tal i mitten: value av total. Fylls när den syns (grafik.js).
  const ring = (value, total) => `<div class="gring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" pathLength="100"/><circle class="v" cx="60" cy="60" r="52" pathLength="100" style="--v:${(100 * value / total).toFixed(1)}"/></svg><div><b data-count="${value}">${value}</b>${t(`av ${total}`, `of ${total}`)}</div></div>`;
  const meter = (value, total) => `<span class="meter"><i style="--w:${(100 * value / total).toFixed(1)}%"></i></span>`;
  // En ruta per sak: done fyllda, resten streckade.
  const units = (done, total) => `<span class="unit" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i style="--n:${i}"${i < done ? "" : ' class="left"'}></i>`).join("")}</span>`;
  // [X] och liknande platshållare i exempelbilden.
  const ph = (sv = "[X]", eng = sv) => t(sv, eng, "span", 'class="ph"');
  return { en, t, ph, ring, meter, units };
}

const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

// Frågeformuläret på vanliga-fragor.html: samma skript och mottagare som kontaktformuläret, men bara det som behövs för ett svar.
function questionForm(h) {
  const { t } = h;
  const field = (name, sv, en, input) =>
    `<div class="c-field">${t(sv, en, "label", `for="c-${name}"`)}${input}</div>`;
  return `<form class="c-form c-short" id="contact-form" action="contact.php" method="post" novalidate>
      ${field("message", "Din fråga", "Your question", '<textarea id="c-message" name="message" rows="4" required maxlength="5000"></textarea>')}
      <div class="c-row">
        ${field("name", "Namn", "Name", '<input id="c-name" name="name" type="text" autocomplete="name" required maxlength="120">')}
        ${field("email", "E-post", "Email", '<input id="c-email" name="email" type="email" autocomplete="email" required maxlength="200">')}
      </div>
      <div class="c-hp" aria-hidden="true"><label for="c-website">Webbplats</label><input id="c-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="topic" value="faq">
      <input type="hidden" name="elapsed" value="0">
      <input type="hidden" name="lang" value="sv">
      <div class="c-send">
        ${t("Skicka frågan", "Send question", "button", 'type="submit" class="btn btn-primary"')}
        <p class="c-status" role="status" aria-live="polite"></p>
      </div>
      ${t("Fyll i din fråga, ditt namn och en giltig e-postadress.", "Fill in your question, your name and a valid email address.", "span", 'hidden data-msg="invalid"')}
      ${t("Skickar …", "Sending …", "span", 'hidden data-msg="sending"')}
      ${t("Tack! Vi har fått din fråga och svarar så snart vi kan.", "Thank you! We have received your question and will reply as soon as we can.", "span", 'hidden data-msg="ok"')}
      ${t("Frågan kunde inte skickas. Mejla oss på info@bc-process-studio.com i stället.", "The question could not be sent. Email us at info@bc-process-studio.com instead.", "span", 'hidden data-msg="error"')}
    </form>`;
}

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

// Anmälan till partnerprogrammet på partner.html. Skickas till partner.php av partner.js.
function partnerForm(h) {
  const { t } = h;
  const field = (name, sv, en, input, extra = "") =>
    `<div class="c-field${extra}">${t(sv, en, "label", `for="pa-${name}"`)}${input}</div>`;
  return `<div class="c-wrap">
    <form class="c-form" id="partner-form" action="partner.php" method="post" novalidate>
      <div class="c-row">
        ${field("company", "Företag", "Company", '<input id="pa-company" name="company" type="text" autocomplete="organization" required maxlength="160">')}
        ${field("orgnr", "Organisationsnummer", "Company registration number", '<input id="pa-orgnr" name="orgnr" type="text" required maxlength="40">')}
      </div>
      <div class="c-row">
        ${field("country", "Land", "Country", '<input id="pa-country" name="country" type="text" autocomplete="country-name" required maxlength="80">')}
        ${field("consultants", "Antal Business Central-konsulter (valfritt)", "Number of Business Central consultants (optional)", '<input id="pa-consultants" name="consultants" type="number" min="1" max="100000" inputmode="numeric">')}
      </div>
      <div class="c-row">
        ${field("name", "Kontaktperson", "Contact person", '<input id="pa-name" name="name" type="text" autocomplete="name" required maxlength="120">')}
        ${field("phone", "Telefon (valfritt)", "Phone (optional)", '<input id="pa-phone" name="phone" type="tel" autocomplete="tel" maxlength="40">')}
      </div>
      ${field("email", "E-post på företagets domän", "Email on your company's domain", '<input id="pa-email" name="email" type="email" autocomplete="email" required maxlength="200" aria-describedby="pa-email-hint">')}
      ${t("Samma domän som era Microsoft-arbetskonton, så att vi kan känna igen er organisation.", "The same domain as your Microsoft work accounts, so that we can recognise your organization.", "p", 'id="pa-email-hint" class="c-hint"')}
      ${field("message", "Berätta gärna om era kunder (valfritt)", "Tell us about your customers (optional)", '<textarea id="pa-message" name="message" rows="4" maxlength="5000"></textarea>')}
      <label class="c-check"><input id="pa-terms" name="terms" type="checkbox" value="yes" required>${t("Jag har läst villkoren i korthet ovan och anmäler företaget till partnerprogrammet.", "I have read the terms in brief above and sign up the company for the partner program.")}</label>
      <div class="c-hp" aria-hidden="true"><label for="pa-website">Webbplats</label><input id="pa-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="elapsed" value="0">
      <input type="hidden" name="lang" value="sv">
      <div class="c-send">
        ${t("Skicka anmälan", "Send application", "button", 'type="submit" class="btn btn-primary"')}
        <p class="c-status" role="status" aria-live="polite"></p>
      </div>
      ${t("Fyll i företag, organisationsnummer, land, kontaktperson, en giltig e-postadress och godkänn villkoren.", "Fill in the company, registration number, country, contact person and a valid email address, and accept the terms.", "span", 'hidden data-msg="invalid"')}
      ${t("Skickar …", "Sending …", "span", 'hidden data-msg="sending"')}
      ${t("Tack! Vi har fått er anmälan. Installera gärna tillägget och logga in med konsultlicens under tiden.", "Thank you! We have received your application. Feel free to install the extension and sign in with a consultant license in the meantime.", "span", 'hidden data-msg="ok"')}
      ${t("Anmälan kunde inte skickas. Mejla oss på info@bc-process-studio.com i stället.", "The application could not be sent. Email us at info@bc-process-studio.com instead.", "span", 'hidden data-msg="error"')}
    </form>
    <aside class="c-aside">
      ${t("Frågor om programmet?", "Questions about the program?", "h3")}
      <p><a href="mailto:info@bc-process-studio.com">info@bc-process-studio.com</a></p>
      ${t("Skriv på svenska eller engelska.", "Write in Swedish or English.", "p")}
      ${t("Har ni inte provat än?", "Haven't tried it yet?", "h3")}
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
  } else if (b.type === "faq") {
    inner = `<div class="p-faq">${b.items.map(([qSv, qEn, aSv, aEn]) =>
      `<details>${t(qSv, qEn, "summary")}${t(aSv, aEn, "p")}</details>`).join("")}</div>`;
  } else if (b.type === "form") {
    inner = contactForm(h);
  } else if (b.type === "questionForm") {
    inner = questionForm(h);
  } else if (b.type === "partnerForm") {
    inner = partnerForm(h);
  } else if (b.type === "levels") {
    inner = `<div class="p-levels">${b.items.map(([nSv, nEn, cSv, cEn, rate]) =>
      `<div>${t(nSv, nEn, "h3")}<p class="rate">${rate}</p>${t(cSv, cEn, "p")}</div>`).join("")}</div>`;
  } else if (b.type === "prices") {
    // Pris per månad med årsabonnemang, vad det blir per år och priset månadsvis.
    inner = `<div class="p-levels p-prices">${b.items.map(([nSv, nEn, pSv, pEn, ySv, yEn, mSv, mEn, dSv, dEn]) =>
      `<div>${t(nSv, nEn, "h3")}${t(pSv, pEn, "p", 'class="rate"')}${t(ySv, yEn, "p", 'class="per"')}${t(mSv, mEn, "p", 'class="monthly"')}${t(dSv, dEn, "p")}</div>`).join("")}</div>`;
  } else if (b.type === "html") {
    inner = b.html;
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
<meta charset="utf-8">${g.base ? `\n<base href="${g.base}">` : ""}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${(g.seo || g.title)[0]} – BC Process Studio</title>
<meta name="description" content="${g.desc[0]}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/favicon-96.png" sizes="96x96">
<link rel="stylesheet" href="guide.css">
<link rel="stylesheet" href="site-nav.css">
<link rel="stylesheet" href="produkt.css">
<link rel="stylesheet" href="grafik.css">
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
    ${g.coming && !comingReleased ? `<p class="coming-line">${t("Kommande version", "Upcoming version", "span", 'class="soon-tag coming"')}${t("Finns snart i BC Process Studio.", "Soon in BC Process Studio.")}</p>` : ""}
    ${g.guide ? `<div class="row">
      ${g.primary ? t(g.primary[1], g.primary[2], "a", `class="btn btn-primary" href="${g.primary[0]}"`)
        : t("Prova gratis", "Try it free", "a", 'class="btn btn-primary" href="kom-igang.html"')}
      ${t(g.guide[1], g.guide[2], "a", `class="btn btn-ghost" href="${g.guide[0]}"`)}
    </div>` : ""}
  </div>
</section>

${g.example ? `<div class="wrap p-shot">
  <figure class="p-frame" style="margin:0">
    <div class="p-ex" data-draw role="img" data-i18n-attr="aria-label:ex_label" aria-label="${g.exLabel[0]}">
      ${t("Exempel", "Example", "span", 'class="ex"')}
      ${g.example}
    </div>
    ${/class="ph"/.test(g.example) ? t("Förenklad exempelbild. [X] står för det som visas från era egna processer.", "Simplified example. [X] stands for what is shown from your own processes.", "figcaption", 'class="p-cap"') : t("Förenklad exempelbild med påhittade exempeldata.", "Simplified example with made-up sample data.", "figcaption", 'class="p-cap"')}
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
    _title: (g.seo || g.title)[1] + " – BC Process Studio", _desc: g.desc[1],
    nav_label: "Site", ex_label: g.exLabel ? g.exLabel[1] : ""
  }, g.strings, h.en), null, 0).replace(/</g, "\\u003c")};
</script>
<script src="sprak.js"></script>
<script src="guide.js"></script>
<script src="site-menu.js"></script>
<script src="grafik.js"></script>${g.script ? `\n<script src="${g.script}"></script>` : ""}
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
