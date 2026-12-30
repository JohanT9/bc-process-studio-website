// Toppmenyn för alla sidor: Produkt, För vem och Resurser, plus Priser och knapparna Bli partner och Kom igång.
// Guider, FAQ och Kontakt ligger under Resurser, så att menyraden håller sig till sex val.
// Används av build-guides.js, build-news.js och build-products.js. index.html, guider.html,
// guide-spela-in.html och kom-igang.html är handskrivna och har en kopia: kör
// node site-nav.js > /tmp/nav.html för att få markeringen att klistra in.
// Stilen finns i site-nav.css. Engelska texter står i NAV_EN nedan och kopieras till guide.js
// (och till EN i index.html och kom-igang.html).
const MENUS = [
  ["nav_product", "Produkt", [
    ["doc", "processdokument.html", "nav_doc", "Processdokument", "nav_doc_d", "Spela in en gång, få ett färdigt dokument med skärmbilder."],
    ["tests", "tester.html", "nav_tests", "Tester", "nav_tests_d", "Gör dokument till tester, testsviter och testprotokoll."],
    ["bugs", "felrapporter.html", "nav_bugs", "Felrapporter", "nav_bugs_d", "Felmeddelande, tekniska detaljer och skärmbilder i en rapport."],
    ["golive", "go-live.html", "nav_golive", "Go-live-analys", "nav_golive_d", "Se vilka processer som är granskade, testade och klara."],
    ["training", "utbildning.html", "nav_training", "Utbildning", "nav_training_d", "Nya medarbetare lär sig era processer i egen takt."]
  ]],
  ["nav_who", "För vem", [
    ["who1", "konsulter.html", "nav_who1", "Konsulter och partner", "nav_who1_d", "Dokumentation och tester till varje kund."],
    ["who2", "nyckelanvandare.html", "nav_who2", "Nyckelanvändare", "nav_who2_d", "Lär kollegor era egna processer steg för steg."],
    ["who3", "projektledare.html", "nav_who3", "Test- och projektledare", "nav_who3_d", "Följ testläget och se när ni är redo för go-live."]
  ]],
  ["nav_res", "Resurser", [
    ["guides", "guider.html", "nav_guides", "Guider", "nav_guides_d", "Steg för steg för varje funktion."],
    ["faq", "vanliga-fragor.html", "nav_faq", "FAQ", "nav_faq_d", "Svar om licens, data, dokument och tester."],
    ["news", "nyheter.html", "nav_news", "Nyheter", "nav_news_d", "Vad som är nytt i varje version."],
    ["privacy", "guide-integritet.html", "nav_privacy", "Integritet", "nav_privacy_d", "Var dina data sparas och när de lämnar datorn."],
    ["contact", "kontakt.html", "nav_contact", "Kontakt", "nav_contact_d", "Boka en demo eller ställ en fråga."]
  ]]
];

const NAV_EN = {
  nav_label: "Site", nav_open: "Menu",
  nav_product: "Product", nav_who: "Who it's for", nav_res: "Resources", nav_cta: "Get started",
  nav_doc: "Process documents", nav_doc_d: "Record once, get a finished document with screenshots.",
  nav_tests: "Tests", nav_tests_d: "Turn documents into tests, test suites and test protocols.",
  nav_bugs: "Bug reports", nav_bugs_d: "Error message, technical details and screenshots in one report.",
  nav_golive: "Go-live analysis", nav_golive_d: "See which processes are reviewed, tested and ready.",
  nav_training: "Training", nav_training_d: "New employees learn your processes at their own pace.",
  nav_who1: "Consultants and partners", nav_who1_d: "Documentation and tests for every customer.",
  nav_who2: "Key users", nav_who2_d: "Teach colleagues your own processes step by step.",
  nav_who3: "Test and project managers", nav_who3_d: "Follow test status and see when you are ready for go-live.",
  nav_start: "Get started", nav_start_d: "Install and make your first recording.",
  nav_guides: "Guides", nav_guides_d: "Step by step for every feature.",
  nav_faq: "FAQ", nav_faq_d: "Answers about licensing, data, documents and tests.",
  nav_news: "What's new", nav_news_d: "What is new in each version.",
  nav_privacy: "Privacy", nav_privacy_d: "Where your data is stored and when it leaves your computer.",
  ft_tag: "From recorded process to go-live in Business Central.", ft_co: "Company", ft_policy: "Privacy policy", ft_terms: "Terms",
  nav_pricing: "Pricing", nav_contact: "Contact", nav_contact_d: "Book a demo or ask a question.", nav_partner: "Become a partner"
};

function nav(current) {
  const menus = MENUS.map(([key, sv, items]) => {
    const on = items.some(([id]) => id === current);
    const links = items.map(([id, href, k, label, dk, desc]) =>
      `<a href="${href}"${id === current ? ' aria-current="page"' : ""}><b data-i18n="${k}">${label}</b><small data-i18n="${dk}">${desc}</small></a>`
    ).join("\n          ");
    return `<details class="menu">
        <summary${on ? ' class="on"' : ""} data-i18n="${key}">${sv}</summary>
        <div class="menu-panel">
          ${links}
        </div>
      </details>`;
  }).join("\n      ");
  return `<button type="button" class="burger" aria-expanded="false" aria-controls="site-nav" data-i18n-attr="aria-label:nav_open" aria-label="Meny"><span></span><span></span><span></span></button>
    <nav id="site-nav" aria-label="Webbplats" data-i18n-attr="aria-label:nav_label">
      ${menus}
      <a class="nav-link" href="priser.html"${current === "pricing" ? ' aria-current="page"' : ""} data-i18n="nav_pricing">Priser</a>
      <a class="nav-partner" href="partner.html"${current === "partner" ? ' aria-current="page"' : ""} data-i18n="nav_partner">Bli partner</a>
      <a class="nav-cta" href="kom-igang.html"${current === "start" ? ' aria-current="page"' : ""} data-i18n="nav_cta">Kom igång</a>
    </nav>`;
}

// Sidfotens länkar. Samma på alla sidor; stilen finns i site-nav.css. legal är raderna längst ner.
// Handskrivna sidor har en kopia: node site-nav.js --footer
const FOOT = [
  ["nav_product", "Produkt", [["processdokument.html", "nav_doc", "Processdokument"], ["tester.html", "nav_tests", "Tester"], ["felrapporter.html", "nav_bugs", "Felrapporter"], ["go-live.html", "nav_golive", "Go-live-analys"], ["utbildning.html", "nav_training", "Utbildning"], ["priser.html", "nav_pricing", "Priser"]]],
  ["nav_res", "Resurser", [["kom-igang.html", "nav_start", "Kom igång"], ["guider.html", "nav_guides", "Guider"], ["vanliga-fragor.html", "nav_faq", "FAQ"], ["nyheter.html", "nav_news", "Nyheter"]]],
  ["ft_co", "Företag", [["kontakt.html", "nav_contact", "Kontakt"], ["partner.html", "nav_partner", "Bli partner"], ["guide-integritet.html", "nav_privacy", "Integritet"], ["privacy.html?lang=sv", "ft_policy", "Integritetspolicy"], ["villkor.html", "ft_terms", "Villkor"]]]
];

function footer(legal) {
  const cols = FOOT.map(([key, sv, links]) =>
    `<div><p class="foot-h" data-i18n="${key}">${sv}</p>${links.map(([href, k, label]) => `<a href="${href}" data-i18n="${k}">${label}</a>`).join("")}</div>`
  ).join("\n      ");
  return `<footer class="site-foot">
  <div class="wrap">
    <div class="foot-cols">
      <div class="foot-brand">
        <b>BC Process Studio</b>
        <p data-i18n="ft_tag">Från inspelad process till go-live i Business Central.</p>
      </div>
      ${cols}
    </div>
    <div class="foot-legal">
      ${legal}
    </div>
  </div>
</footer>`;
}

module.exports = nav;
module.exports.footer = footer;
module.exports.NAV_EN = NAV_EN;

if (require.main === module) console.log(process.argv[2] === "--footer" ? footer("") : nav(process.argv[2] || ""));
