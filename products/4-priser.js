// Prissidan. Priserna ska stämma med villkor.html (products/41-villkor.js), partnersidan och
// licensadministrationens prislista (services/licensing/prices.js i produktrepot).
// Svenska i kronor, engelska i euro (1 € = 10 kr). Direkt av oss säljs bara månadsabonnemang;
// årspriset (1 500 i stället för 1 800 kr per månad, 12 månader) finns bara via partner (beslut 2026-12-09).
const person = i => `<svg viewBox="0 0 24 30" style="--n:${i}" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M1 30c0-8 4.500-13 11-13s11 5 11 13z"/></svg>`;
// Priserna som räknaren använder, i kronor per månad. Euro är en tiondel.
const PRICE = { direct: 1800, directExtra: 600, partner: 1500, partnerExtra: 500 };
const { coming: released } = require("../guides/lib/release"); // Utbildning och roller, se guides/lib/release.js.
module.exports = ({ t }) => ({
  file: "priser.html", cls: "p-doc", current: "pricing",
  seo: ["Priser och licens", "Pricing and license"],
  title: ["Priser", "Pricing"],
  desc: ["Priser för BC Process Studio: en licens per Business Central-tenant med alla användare, månadsvis direkt eller per år via partner.",
    "BC Process Studio pricing: one license per Business Central tenant with every user included, monthly direct or yearly through a partner."],
  eyebrow: ["Priser", "Pricing"],
  h1: ["Ett pris per företag, alla användare ingår", "One price per company, every user included"],
  lead: ["Licensen gäller hela er Business Central-tenant. Köper ni direkt av oss är det ett månadsabonnemang som betalas med kort och kan sägas upp varje månad. Köper ni via er Business Central-partner får ni årspriset, 300 kr lägre per månad. Alla priser är exklusive moms.",
    "The license covers your whole Business Central tenant. Bought directly from us, it is a monthly subscription paid by card that you can cancel every month. Bought through your Business Central partner, you get the yearly price, €30 lower per month. All prices exclude VAT."],
  guide: ["#exempel", "Räkna ut ert pris", "Work out your price"],
  blocks: [
    { type: "prices", items: [
      ["Kundlicens", "Customer license", "1 800 kr", "€180", "per månad med kort, direkt av oss", "per month by card, directly from us",
        "Via partner: 1 500 kr per månad med 12 månaders licens", "Through a partner: €150 per month with a 12-month license",
        "Alla användare och företag i er Business Central-tenant, med den första produktionsmiljön.",
        "Every user and company in your Business Central tenant, with the first production environment."],
      ["Extra produktionsmiljö", "Extra production environment", "600 kr", "€60", "per månad med kort, direkt av oss", "per month by card, directly from us",
        "Via partner: 500 kr per månad med 12 månaders licens", "Through a partner: €50 per month with a 12-month license",
        "Till exempel ett bolag i ett annat land med en egen produktionsmiljö i samma tenant. Sandlådor och testmiljöer kostar inget.",
        "For example a company in another country with its own production environment in the same tenant. Sandboxes and test environments are free."],
      ["Konsultlicens", "Consultant license", "480 kr", "€48", "per konsult och månad med kort", "per consultant and month by card",
        "Gratis för konsulter hos våra partner", "Free for consultants at our partners",
        "För konsulter som arbetar i flera kunders Business Central: spela in och dokumentera hos alla kunder. Tester körs med konsultlicensen i ert eget företags tenant; hos en kund krävs kundens egen licens eller provperiod. Partner får den gratis, se <a href=\"partner.html\">partnerprogrammet</a>.",
        "For consultants who work in several customers' Business Central: record and document at every customer. Tests run with the consultant license in your own company's tenant; at a customer, the customer's own license or trial is needed. Partners get it free, see <a href=\"partner.html\">the partner program</a>."]
    ] },
    { type: "html", id: "licensen", alt: true, title: ["Det här täcker kundlicensen", "What the customer license covers"],
      lead: ["Ingen kostnad per användare. Alla i tenanten kan spela in, granska och testa.", "No cost per user. Everyone in the tenant can record, review and test."],
      html: `<div class="tenant" data-draw>
        ${t("Er Business Central-tenant", "Your Business Central tenant", "p", 'class="tn-name"')}
        <div class="tn-ppl">${Array.from({ length: 36 }, (_, i) => person(i)).join("")}</div>
        <div class="tn-all">${t("Alla användare och företag", "Every user and company", "h3")}${t("Ingår", "Included", "span", 'class="st ok"')}</div>
        <div class="tn-envs">
          <div>${t("Första produktionsmiljön", "The first production environment", "h3")}${t("Ingår", "Included", "span", 'class="st ok"')}</div>
          <div>${t("Sandlådor och testmiljöer", "Sandboxes and test environments", "h3")}${t("Ingår", "Included", "span", 'class="st ok"')}</div>
          <div class="extra">${t("Extra produktionsmiljö", "Extra production environment", "h3")}${t("+ 600 kr per månad direkt av oss", "+ €60 per month directly from us", "span", 'class="st todo"')}</div>
        </div>
      </div>
      <div class="tn-foot">
        <p>${t("Alla funktioner.", "Every feature.", "b")} ${t("Processdokument, tester och testsviter, felrapporter och go-live-analys." + (released ? " Utbildning och roller ingår." : " Utbildning och roller ingår när de kommer."), "Process documents, tests and test suites, bug reports and go-live analysis." + (released ? " Training and roles are included." : " Training and roles are included when they arrive."))}</p>
        <p>${t("Nya versioner.", "New versions.", "b")} ${t("Nya versioner av tillägget kommer automatiskt.", "New versions of the extension arrive automatically.")}</p>
      </div>` },
    { type: "html", id: "exempel", title: ["Räkna ut ert pris", "Work out your price"],
      lead: ["Det enda som ändrar priset är hur många produktionsmiljöer ni har i tenanten. Ju fler som använder programmet, desto mindre kostar det per person.", "The only thing that changes the price is how many production environments you have in the tenant. The more people use it, the less it costs per person."],
      html: `<div class="g-card calc" id="calc" data-prices='${JSON.stringify(PRICE)}'>
        <div class="calc-in">
          <div>${t("Produktionsmiljöer", "Production environments", "label", 'for="calc-envs"')}
            <input id="calc-envs" type="range" min="1" max="8" value="2"><output for="calc-envs" data-envs></output></div>
          <div>${t("Användare", "Users", "label", 'for="calc-users"')}
            <input id="calc-users" type="range" min="5" max="500" step="5" value="50"><output for="calc-users" data-users></output></div>
        </div>
        <div class="calc-out" aria-live="polite">
          <div>${t("Direkt av oss, månadsvis med kort", "Directly from us, monthly by card", "h3")}<p class="calc-sum" data-direct></p><p class="calc-per" data-direct-per></p><span class="meter"><i data-direct-bar></i></span><p data-direct-how></p></div>
          <div class="best">${t("Via partner, med 12 månaders licens", "Through a partner, with a 12-month license", "h3")}<p class="calc-sum" data-partner></p><p class="calc-per" data-partner-per></p><span class="meter"><i data-partner-bar></i></span><p data-partner-how></p></div>
        </div>
      </div>
      ${t("Ni betalar per produktionsmiljö, inte per användare. Kostnaden per användare är månadspriset delat med antalet användare. Priserna är exklusive moms. Sandlådor och testmiljöer räknas inte.", "You pay per production environment, not per user. The cost per user is the monthly price divided by the number of users. Prices exclude VAT. Sandboxes and test environments do not count.", "p", 'class="g-cap"')}` },
    { type: "faq", alt: true, title: ["Vanliga frågor", "Common questions"], items: [
      ["Direkt eller via partner?", "Direct or through a partner?", "Direkt av oss köper ni ett månadsabonnemang som dras från ert kort varje månad och kan sägas upp när som helst. Vill ni ha årspriset, 300 kr lägre per månad för kundlicensen, köper ni licensen för 12 månader i taget via er Business Central-partner, som också hjälper er att komma igång. Har ni ingen partner, eller är er partner inte med ännu, <a href=\"kontakt.html?amne=license\">kontakta oss</a> så hjälper vi er.",
        "Directly from us you buy a monthly subscription that is charged to your card every month and can be cancelled at any time. For the yearly price, €30 lower per month for the customer license, buy the license 12 months at a time through your Business Central partner, who also helps you get started. If you have no partner, or your partner is not on board yet, <a href=\"kontakt.html?amne=license\">contact us</a> and we will help."],
      ["Vad räknas som produktionsmiljö?", "What counts as a production environment?", "En miljö som Business Central anger som produktion. Sandlådor räknas inte. Har ni flera tenanter behöver varje tenant en egen licens.",
        "An environment Business Central marks as production. Sandboxes do not count. If you have several tenants, each tenant needs its own license."],
      ["Vad ingår i provperioden?", "What does the trial include?", "Inspelning, granskning, tester, felrapporter och go-live-analys i 14 dagar. Era egna dokument exporteras som PDF, interaktiv guide eller lathund med vattenstämpel under tiden. Word-filen, Dela länk och PDF utan vattenstämpel ingår i licensen. Exempeldokumenten kan ni exportera till Word redan nu, så att ni ser hur filen blir.",
        "Recording, review, tests, bug reports and the go-live analysis for 14 days. Your own documents are exported as PDF, interactive guide or quick card with a watermark meanwhile. The Word file, Share link and PDF without a watermark are included in the license. You can export the example documents to Word right away, to see what the file looks like."],
      ["Hur köper vi?", "How do we buy?", "Prova i 14 dagar med Starta 14-dagars trial i tillägget, och <a href=\"kontakt.html?amne=license\">kontakta oss</a> när ni vill fortsätta, så får ni en länk där ni betalar månadsabonnemanget med kort. Eller fråga er Business Central-partner om licens för 12 månader till årspriset.",
        "Try it for 14 days with Start 14-day trial in the extension, and <a href=\"kontakt.html?amne=license\">contact us</a> when you want to continue, and you get a link where you pay the monthly subscription by card. Or ask your Business Central partner for a 12-month license at the yearly price."],
      ["Villkor", "Terms", "Allt om abonnemang, betalning och uppsägning står i <a href=\"villkor.html\">licensvillkoren</a>.",
        "Everything about subscriptions, payment and cancellation is in the <a href=\"villkor.html\">license terms</a>."]
    ] }
  ]
});
