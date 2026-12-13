// Partnerprogrammet: villkor, nivåer och anmälan (formuläret byggs av partnerForm i build-products.js,
// skickas av partner.js till partner.php). Nivåerna och reglerna ska stämma med licenstjänstens
// services/licensing/partners.js i produktrepot.
module.exports = () => ({
  file: "partner.html", cls: "p-doc", current: "partner", noFinal: true, script: "partner.js",
  title: ["Partnerprogram", "Partner program"],
  desc: ["Partnerprogrammet för Business Central-konsulter som säljer BC Process Studio vidare: gratis konsultlicens och partnerrabatt på kundernas licenser.",
    "The partner program for Business Central consultants who resell BC Process Studio: a free consultant license and a partner discount on your customers' licenses."],
  eyebrow: ["Partnerprogram", "Partner program"],
  h1: ["Sälj BC Process Studio till dina kunder", "Sell BC Process Studio to your customers"],
  lead: ["Som partner använder hela ert konsultföretag BC Process Studio gratis hos alla kunder, och ni köper era kunders licenser med partnerrabatt och fakturerar dem själva till ert eget pris.",
    "As a partner, your whole consulting company uses BC Process Studio free of charge at every customer, and you buy your customers' licenses at a partner discount and invoice them yourselves at your own price."],
  blocks: [
    { type: "feats", title: ["Det här får ni", "What you get"], items: [
      ["Gratis konsultlicens", "Free consultant license", "Alla konsulter i ert företag får konsultlicensen gratis de första 6 månaderna, och sedan så länge ni har minst en betalande kund. Med den dokumenterar ni hos alla kunder och kör tester i er egen tenant; tester hos kunden kör ni med kundens licens, som ni säljer med partnerrabatt.",
        "Every consultant in your company gets the consultant license free for the first 6 months, and after that for as long as you have at least one paying customer. With it you document at every customer and run tests in your own tenant; tests at the customer run on the customer's license, which you sell with a partner discount."],
      ["Partnerrabatt på kundernas licenser", "Partner discount on your customers' licenses", "Vi fakturerar er listpriset minus er rabatt, och ni fakturerar kunden till det pris ni själva bestämmer.",
        "We invoice you the list price minus your discount, and you invoice the customer at the price you decide."],
      ["Ingen kod för kunden", "Nothing for the customer to enter", "Kunden kopplas till er när era konsulter arbetar hos kunden med BC Process Studio. Vi bekräftar kopplingen när kundens licens aktiveras.",
        "The customer is linked to you when your consultants work at the customer with BC Process Studio. We confirm the link when the customer's license is activated."]
    ] },
    { type: "levels", alt: true, title: ["Nivåer", "Levels"],
      lead: ["Nivån och rabatten beror på hur många betalande kunder ni har. En ny rabatt gäller befintliga kunder från deras nästa förnyelse och nya kunder direkt.",
        "The level and discount depend on how many paying customers you have. A new discount applies to existing customers from their next renewal and to new customers straight away."],
      items: [
        ["Partner", "Partner", "1–5 betalande kunder", "1–5 paying customers", "10 %"],
        ["Premiumpartner", "Premium partner", "6–10 betalande kunder", "6–10 paying customers", "20 %"],
        ["Elitpartner", "Elite partner", "11 eller fler betalande kunder", "11 or more paying customers", "25 %"]
      ] },
    { type: "steps", title: ["Så blir ni partner", "How to become a partner"], items: [
      ["Anmäl ert företag", "Sign up your company", "Fyll i formuläret nedan. Vi går igenom anmälan och hör av oss.",
        "Fill in the form below. We review the application and get in touch."],
      ["Logga in med konsultlicens", "Sign in with a consultant license", "Installera tillägget och logga in med konsultlicens med ert Microsoft-arbetskonto. Då vet vi vilken organisation som är er.",
        "Install the extension and sign in with a consultant license using your Microsoft work account. That tells us which organization is yours."],
      ["Vi aktiverar er som partner", "We activate you as a partner", "När vi godkänt anmälan blir konsultlicensen aktiv för hela företaget, och ni ser er partnernivå på licenssidan i tillägget.",
        "Once we approve the application the consultant license becomes active for the whole company, and you see your partner level on the extension's license page."]
    ] },
    { type: "two", alt: true, title: ["Villkor i korthet", "Terms in brief"], items: [
      ["Betalande kund", "Paying customer", "En kund med en aktiv ordinarie licens, inte en testlicens. Ert eget företag räknas inte, och varje kund hör till en partner.",
        "A customer with an active standard license, not a trial. Your own company does not count, and each customer belongs to one partner."],
      ["Fakturering", "Invoicing", "Kundlicenser via partner gäller 12 månader, och årspriset finns bara via partner; direkt av oss kan kunden bara köpa månadsvis till ett högre pris. Vi fakturerar er vid varje förnyelse: <a href=\"priser.html\">listpriset</a> för årsabonnemang utan moms, inklusive extra produktionsmiljöer, minus er rabatt. Ni fakturerar kunden själva.",
        "Customer licenses through a partner run for 12 months, and the yearly price is only available through a partner; directly from us the customer can only buy monthly at a higher price. We invoice you at each renewal: the yearly <a href=\"priser.html\">list price</a> excluding VAT, including extra production environments, minus your discount. You invoice the customer yourselves."],
      ["Utan betalande kund", "Without a paying customer", "Har ni ingen betalande kund efter startperioden har ni 60 dagar på er. Därefter blir konsultlicensen betald. Den stängs inte av utan att vi hör av oss.",
        "If you have no paying customer after the start period you have 60 days. After that the consultant license becomes paid. It is not switched off without us contacting you."],
      ["Partneravtal", "Partner agreement", "De fullständiga villkoren får ni i partneravtalet när vi godkänt anmälan.",
        "You receive the full terms in the partner agreement once we approve the application."]
    ] },
    { type: "partnerForm", id: "anmalan", title: ["Anmäl ert företag", "Sign up your company"],
      lead: ["Vi svarar omgående.", "We reply promptly."] }
  ]
});
