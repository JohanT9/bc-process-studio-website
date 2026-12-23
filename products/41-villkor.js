// Licensvillkoren för kunder som köper direkt av oss. Priserna står på priser.html (products/4-priser.js).
// Direkt av oss finns bara månadsabonnemang. Partner har ett eget återförsäljaravtal; kunder som köper
// via partner har 12 månaders licens till årspriset.
module.exports = () => ({
  file: "villkor.html", cls: "p-doc", current: "pricing", noFinal: true,
  title: ["Licensvillkor", "License terms"],
  desc: ["Licensvillkor för BC Process Studio: vad licensen omfattar, månadsabonnemang, kortbetalning och uppsägning.",
    "BC Process Studio license terms: what the license covers, the monthly subscription, card payment and cancellation."],
  eyebrow: ["Licensvillkor", "License terms"],
  h1: ["Villkor för BC Process Studio", "Terms for BC Process Studio"],
  lead: ["Gäller från 9 december 2026 när ni köper en licens direkt av oss. Priserna står på <a href=\"priser.html\">prissidan</a>.",
    "Apply from 9 December 2026 when you buy a license directly from us. The prices are on the <a href=\"priser.html\">pricing page</a>."],
  blocks: [
    { type: "two", title: ["Licensen", "The license"], items: [
      ["1. Parter", "1. Parties", "Villkoren gäller mellan er som kund och oss, Johan Johansson, Sverige (”vi”). Köper ni licensen genom en partner gäller i stället ert avtal med partnern, och licensen gäller då 12 månader i taget till årspriset.",
        "These terms apply between you as the customer and us, Johan Johansson, Sweden (“we”). If you buy the license through a partner, your agreement with the partner applies instead, and the license then runs 12 months at a time at the yearly price."],
      ["2. Vad licensen omfattar", "2. What the license covers", "En licens gäller en Business Central-tenant: alla användare och alla företag i tenanten, och den första produktionsmiljön. Varje ytterligare produktionsmiljö kostar enligt prislistan. Sandlådor och testmiljöer ingår. En produktionsmiljö är en miljö som Business Central anger som produktion.",
        "A license covers one Business Central tenant: every user and every company in the tenant, and the first production environment. Each additional production environment costs according to the price list. Sandboxes and test environments are included. A production environment is an environment Business Central marks as production."],
      ["3. Testperiod", "3. Trial", "Varje tenant kan en gång prova BC Process Studio gratis i 14 dagar. Testperioden upphör av sig själv och blir aldrig ett betalt abonnemang utan att ni beställer.",
        "Each tenant can try BC Process Studio free of charge once for 14 days. The trial ends by itself and never becomes a paid subscription unless you order one."],
      ["4. Konsultlicens", "4. Consultant license", "En konsultlicens gäller per konsult och ger rätt att spela in, skapa och exportera dokument med BC Process Studio i de kunders Business Central där konsulten arbetar. Tester (uppspelning, testkörningar, testprotokoll och go-live-rapporter) får köras med konsultlicensen bara i konsultföretagets egen Business Central-tenant; hos en kund krävs kundens egen licens eller testperiod. Konsultlicensen ersätter inte kundens egen licens när kunden själv använder produkten.",
        "A consultant license applies per consultant and allows recording, creating and exporting documents with BC Process Studio in the Business Central of the customers the consultant works for. Tests (playback, test runs, test protocols and go-live reports) may be run with the consultant license only in the consulting company's own Business Central tenant; at a customer, the customer's own license or trial is needed. The consultant license does not replace the customer's own license when the customer uses the product."]
    ] },
    { type: "two", alt: true, title: ["Abonnemang och betalning", "Subscriptions and payment"], items: [
      ["5. Månadsabonnemang", "5. Monthly subscription", "Köper ni direkt av oss är licensen ett månadsabonnemang. Det betalas med kort i förskott, dras automatiskt varje månad och förlängs en månad i taget tills ni säger upp det. Kvitto skickas med e-post. Vi skickar inga fakturor till kunder som köper direkt.",
        "When you buy directly from us, the license is a monthly subscription. It is paid by card in advance, charged automatically every month and renews one month at a time until you cancel it. A receipt is sent by email. We do not send invoices to customers who buy directly."],
      ["6. Årslicens via partner", "6. Yearly license through a partner", "Årspriset, som för kundlicensen är 300 kr lägre per månad, finns bara när ni köper licensen för 12 månader i taget via en Business Central-partner. Ni kan när som helst gå över till en partner; månadsabonnemanget hos oss upphör då vid slutet av den betalda månaden.",
        "The yearly price, which for the customer license is €30 lower per month, is only available when you buy the license 12 months at a time through a Business Central partner. You can move to a partner at any time; the monthly subscription with us then ends at the end of the paid month."],
      ["7. Priser och betalning", "7. Prices and payment", "Priserna på prissidan gäller och är exklusive moms. Ni betalar med kort i kronor eller euro. Ändrar vi priserna meddelar vi det minst 60 dagar i förväg, och det nya priset gäller från nästa period.",
        "The prices on the pricing page apply and exclude VAT. You pay by card in Swedish kronor or euros. If we change the prices we tell you at least 60 days in advance, and the new price applies from the next period."],
      ["8. Fler produktionsmiljöer", "8. More production environments", "Licenstjänsten visar vilka miljöer licensen används i. Tillkommer en produktionsmiljö hör vi av oss, och den ingår i dragningen från nästa månad. Licensen stängs inte av för det.",
        "The license service shows which environments the license is used in. If a production environment is added we get in touch, and it is included in the charge from the next month. The license is not switched off because of it."],
      ["9. Utebliven betalning", "9. Failed payment", "Går en kortdragning inte igenom meddelar vi er och försöker igen. Är månaden fortfarande obetald 14 dagar efter meddelandet kan vi spärra licensen tills den är betald. Era inspelningar och dokument finns kvar i er webbläsare.",
        "If a card charge fails we tell you and try again. If the month is still unpaid 14 days after that notice we may block the license until it is paid. Your recordings and documents remain in your browser."],
      ["10. Uppsägning", "10. Cancellation", "Säg upp abonnemanget när som helst genom att mejla <a href=\"mailto:info@bc-process-studio.com\">info@bc-process-studio.com</a>. Det upphör vid slutet av den månad som är betald, och vi bekräftar när licensen upphör. Betalda månader återbetalas inte.",
        "Cancel the subscription at any time by emailing <a href=\"mailto:info@bc-process-studio.com\">info@bc-process-studio.com</a>. It ends at the end of the month that is paid, and we confirm when the license ends. Paid months are not refunded."]
    ] },
    { type: "two", title: ["Övrigt", "Other"], items: [
      ["11. Data", "11. Data", "Inspelningar, skärmbilder och dokument stannar i er webbläsare. Vad licenstjänsten tar emot och hur länge det sparas står i <a href=\"privacy.html\">integritetspolicyn</a>.",
        "Recordings, screenshots and documents stay in your browser. What the license service receives and how long it is kept is described in the <a href=\"privacy.html\">privacy policy</a>."],
      ["12. Ansvar", "12. Liability", "BC Process Studio tillhandahålls i befintligt skick. Vi ansvarar inte för indirekta skador eller förlorad data, och vårt ansvar är begränsat till vad ni har betalat för licensen de senaste 12 månaderna.",
        "BC Process Studio is provided as is. We are not liable for indirect damage or lost data, and our liability is limited to what you have paid for the license in the last 12 months."],
      ["13. Ändrade villkor", "13. Changes to the terms", "Ändrar vi villkoren meddelar vi det minst 60 dagar i förväg. De nya villkoren gäller från nästa period.",
        "If we change the terms we tell you at least 60 days in advance. The new terms apply from the next period."],
      ["14. Lag och tvist", "14. Law and disputes", "Svensk lag gäller. Tvister avgörs av allmän domstol med Stockholms tingsrätt som första instans.",
        "Swedish law applies. Disputes are settled by the Swedish general courts with Stockholm District Court as the first instance."]
    ] }
  ]
});
