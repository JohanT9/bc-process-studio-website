// Prissidan. Priserna ska stämma med villkor.html (products/41-villkor.js), partnersidan och
// licensadministrationens prislista (services/licensing/prices.js i produktrepot).
// Svenska i kronor, engelska i euro (1 € = 10 kr). Månadsabonnemang kostar 20 % mer.
module.exports = () => ({
  file: "priser.html", cls: "p-doc", current: "pricing",
  title: ["Priser", "Pricing"],
  desc: ["Priser för BC Process Studio: en licens per Business Central-tenant med alla användare, årsvis eller månadsvis.",
    "BC Process Studio pricing: one license per Business Central tenant with every user included, yearly or monthly."],
  eyebrow: ["Priser", "Pricing"],
  h1: ["Ett pris per företag, alla användare ingår", "One price per company, every user included"],
  lead: ["Licensen gäller hela er Business Central-tenant. Välj årsabonnemang, eller månadsabonnemang som ni kan säga upp varje månad. Alla priser är exklusive moms.",
    "The license covers your whole Business Central tenant. Choose a yearly subscription, or a monthly one you can cancel every month. All prices exclude VAT."],
  guide: ["#exempel", "Se ett räkneexempel", "See an example"],
  blocks: [
    { type: "prices", items: [
      ["Kundlicens", "Customer license", "1 500 kr", "€150", "per månad, faktureras årsvis (18 000 kr per år)", "per month, billed yearly (€1,800 per year)",
        "Månadsvis: 1 800 kr per månad", "Monthly: €180 per month",
        "Alla användare och företag i er Business Central-tenant, med den första produktionsmiljön.",
        "Every user and company in your Business Central tenant, with the first production environment."],
      ["Extra produktionsmiljö", "Extra production environment", "500 kr", "€50", "per månad, faktureras årsvis (6 000 kr per år)", "per month, billed yearly (€600 per year)",
        "Månadsvis: 600 kr per månad", "Monthly: €60 per month",
        "Till exempel ett bolag i ett annat land med en egen produktionsmiljö i samma tenant. Sandlådor och testmiljöer kostar inget.",
        "For example a company in another country with its own production environment in the same tenant. Sandboxes and test environments are free."],
      ["Konsultlicens", "Consultant license", "400 kr", "€40", "per konsult och månad, faktureras årsvis (4 800 kr per år)", "per consultant and month, billed yearly (€480 per year)",
        "Månadsvis: 480 kr per konsult och månad", "Monthly: €48 per consultant and month",
        "För konsulter som arbetar i flera kunders Business Central. Partner får den gratis, se <a href=\"partner.html\">partnerprogrammet</a>.",
        "For consultants who work in several customers' Business Central. Partners get it free, see <a href=\"partner.html\">the partner program</a>."]
    ] },
    { type: "feats", alt: true, title: ["Det här ingår alltid", "Always included"], items: [
      ["Alla användare", "Every user", "Ingen kostnad per användare. Alla i tenanten kan spela in, granska och testa.",
        "No cost per user. Everyone in the tenant can record, review and test."],
      ["Alla funktioner", "Every feature", "Processdokument, tester och testsviter, felrapporter och go-live-analys.",
        "Process documents, tests and test suites, bug reports and go-live analysis."],
      ["Sandlådor och nya versioner", "Sandboxes and new versions", "Sandlådor och testmiljöer ingår, och nya versioner av tillägget kommer automatiskt.",
        "Sandboxes and test environments are included, and new versions of the extension arrive automatically."]
    ] },
    { type: "two", id: "exempel", title: ["Räkneexempel", "Example"], items: [
      ["Ett land", "One country", "Ett företag med en produktionsmiljö betalar 1 500 kr per månad med årsabonnemang (18 000 kr per år), eller 1 800 kr per månad månadsvis.",
        "A company with one production environment pays €150 per month on a yearly subscription (€1,800 per year), or €180 per month monthly."],
      ["Två länder", "Two countries", "Med produktion i Sverige och Norge i samma tenant blir det 1 500 + 500 = 2 000 kr per månad med årsabonnemang (24 000 kr per år), eller 2 400 kr per månad månadsvis.",
        "With production in Sweden and Norway in the same tenant it is €150 + €50 = €200 per month on a yearly subscription (€2,400 per year), or €240 per month monthly."]
    ] },
    { type: "two", alt: true, title: ["Vanliga frågor", "Common questions"], items: [
      ["Årsvis eller månadsvis?", "Yearly or monthly?", "Årsabonnemanget är 20 % billigare och gäller 12 månader i taget. Månadsabonnemanget kan ni säga upp varje månad, och ni kan byta till årsabonnemang när ni vill.",
        "The yearly subscription is 20% cheaper and runs 12 months at a time. The monthly subscription can be cancelled every month, and you can switch to yearly whenever you like."],
      ["Vad räknas som produktionsmiljö?", "What counts as a production environment?", "En miljö som Business Central anger som produktion. Sandlådor räknas inte. Har ni flera tenanter behöver varje tenant en egen licens.",
        "An environment Business Central marks as production. Sandboxes do not count. If you have several tenants, each tenant needs its own license."],
      ["Hur köper vi?", "How do we buy?", "Prova i 14 dagar med Starta 14-dagars trial i tillägget, och <a href=\"kontakt.html?amne=license\">kontakta oss</a> när ni vill fortsätta. Arbetar ni med en Business Central-partner kan ni också köpa licensen genom partnern; då gäller den 12 månader i taget.",
        "Try it for 14 days with Start 14-day trial in the extension, and <a href=\"kontakt.html?amne=license\">contact us</a> when you want to continue. If you work with a Business Central partner, you can also buy the license through the partner; it then runs 12 months at a time."],
      ["Villkor", "Terms", "Allt om abonnemang, fakturering och uppsägning står i <a href=\"villkor.html\">licensvillkoren</a>.",
        "Everything about subscriptions, invoicing and cancellation is in the <a href=\"villkor.html\">license terms</a>."]
    ] }
  ]
});
