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

const art = require("./products-art");
// Linjeikoner till funktionskorten, efter kortets engelska rubrik.
const LINES = {
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5", list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01", folder: "M3 6h6l2 2h10v11H3z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18", keep: "M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4M12 8v4l3 2",
  play: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 8.500v7l6-3.500z", panel: "M3 5h18v14H3zM15 5v14", layers: "M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5",
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4", code: "M8 7l-5 5 5 5M16 7l5 5-5 5", flag: "M5 21V4h13l-3 4 3 4H5", star: "M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", gap: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16v.5", share: "M12 15V3M8 7l4-4 4 4M5 12v8h14v-8", check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.500l3 3 5-6",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-8 16-8 16 0", people: "M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM2.500 20c0-7 13-7 13 0M16 5.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.500.8 3.500 2.700 3.500 5.500",
  lock: "M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3", swap: "M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4", book: "M12 6c-2-2-5-2-9-1.500V19c4-.5 7-.5 9 1.500 2-2 5-2 9-1.500V4.500C17 4 14 4 12 6zM12 6v14", cap: "M12 4L2 9l10 5 10-5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500",
  bug: "M12 4l9.500 16h-19zM12 10v4.500M12 17v.5", link: "M9 12h6M10 8H7.500a4 4 0 0 0 0 8H10M14 8h2.500a4 4 0 0 1 0 8H14", cursor: "M6 3l13 10-6.500.8 3.500 6.200-2.700 1.500-3.500-6.300L6 19z",
  card: "M4 4h16v16H4zM4 12h16M12 4v16", calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5", mail: "M3 6h18v13H3zM3 7l9 7 9-7", key: "M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12l8-8M16 7l3 3", percent: "M6 18L18 6M7.500 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM16.500 14a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"
};
const ICON = {
  "New since the previous version": "list", "Document library": "folder", "Draft or published": "check", "Eight languages": "globe", "The original is kept": "keep",
  "Playback with BC Process Studio Player": "play", "Run beside Business Central": "panel", "Test suites and test rounds": "layers", "Prerequisites and test data": "sliders", "Page Scripting as an alternative": "code", "On to go-live": "flag",
  "What is left": "list", "By area": "grid", "Critical processes first": "star", "Gaps in the testing": "gap", "A report to share": "share", "An honest answer": "check",
  "Nothing new to record": "doc", "People get the link right away": "mail", "See who needs help": "person", "When the process changes": "keep", "Safe to ask for help": "lock", "Easy to hand over": "swap", "Every user is included": "people",
  "One library per customer": "folder", "Share with the project": "people", "Every customer in one overview": "grid", "A handbook for the customer": "book", "Training for the customer": "cap", "Bug reports to the vendor": "bug", "Documents in the customer's language": "globe", "New versions": "layers", "Consultant license": "key",
  "Training for new employees": "cap", "Guidance in Business Central": "panel", "Interactive guide to practise in": "cursor", "Quick card to print": "card", "Share as a link": "link", "Shared library": "folder", "Bug reports": "bug", "Roles": "lock",
  "Test rounds": "layers", "Test protocols": "doc", "A go-live date": "calendar", "Reminders": "mail", "The whole team in one folder": "people", "Go-live report": "share",
  "Free consultant license": "key", "Partner discount on your customers' licenses": "percent", "Nothing for the customer to enter": "check"
};
const icon = title => {
  if (!ICON[title]) throw new Error(`Ikon saknas för "${title}" (ICON i build-products.js)`);
  return `<svg class="fi" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINES[ICON[title]]}"/></svg>`;
};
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
    inner = `<ol class="p-steps">${b.items.map(([tSv, tEn, pSv, pEn, pic], i) =>
      `<li${pic ? ' class="has-art"' : ""}>${pic ? art[pic] : ""}<span class="n" aria-hidden="true">${b.check ? CHECK : i + 1}</span>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</li>`).join("")}</ol>`;
  } else if (b.type === "two") {
    inner = `<div class="p-two">${b.items.map(([tSv, tEn, pSv, pEn, pic]) => `<div>${pic ? art[pic] : ""}${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</div>`).join("")}</div>`;
  } else if (b.type === "feats" && b.items.every(item => item[4])) {
    // Varje funktion har en egen bild.
    inner = `<div class="forms">${b.items.map(([tSv, tEn, pSv, pEn, pic]) => `<figure>${art[pic]}<figcaption>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</figcaption></figure>`).join("")}</div>`;
  } else if (b.type === "feats") {
    inner = `<div class="p-feats">${b.items.map(([tSv, tEn, pSv, pEn]) => `<div>${icon(tEn)}${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</div>`).join("")}</div>`;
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

${g.next ? `<section class="p-sec p-last">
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
