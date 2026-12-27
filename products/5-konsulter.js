// För vem: konsulter och partner. Bygger på guiderna Arbeta med flera kunder, Dokumentmallar och Ny version.
const { coming: released } = require("../guides/lib/release"); // Utbildning och roller, se guides/lib/release.js.
module.exports = ({ t, meter }) => ({
  file: "konsulter.html", cls: "p-doc", current: "who1",
  seo: ["För Business Central-konsulter och partner", "For Business Central consultants and partners"],
  title: ["Konsulter och partner", "Consultants and partners"],
  desc: ["BC Process Studio för Business Central-konsulter och partner: dokumentation, tester och felrapporter till varje kund, i ett eget bibliotek per kund.",
    "BC Process Studio for Business Central consultants and partners: documentation, tests and bug reports for every customer, in a separate library per customer."],
  eyebrow: ["För konsulter och partner", "For consultants and partners"],
  h1: ["Leverera dokumentation och tester utan extra timmar", "Deliver documentation and tests without extra hours"],
  lead: ["Spela in processen när du ändå sätter upp den hos kunden. Varje kund får ett eget bibliotek med dokument, tester och felrapporter.",
    "Record the process while you set it up for the customer anyway. Every customer gets its own library with documents, tests and bug reports."],
  guide: ["guide-kunder.html", "Läs guiden om flera kunder", "Read the guide on several customers"],
  exLabel: ["Exempel på översikten med tre kunder och hur många processer som är klara hos varje", "Example of the overview with three customers and how many processes are ready at each"],
  example: `<h3>${t("1 kund har fel att rätta", "1 customer has errors to fix")}</h3>
      <p class="sub">${t("Översikt · Kunder", "Overview · Customers")}</p>
      <ul class="cust">${[["Demokund AB", 14, 16, 0, 2], ["Testbolaget AB", 6, 11, 2, 0], ["Exempelhandel AB", 9, 9, 0, 0]].map(([name, done, total, fix, mine]) =>
        `<li><b>${name}</b><span class="rd">${t(`${done} av ${total} klara för go‑live`, `${done} of ${total} ready for go‑live`)}${meter(done, total)}</span><span class="tags">${
          fix ? t(`${fix} fel att rätta`, `${fix} errors to fix`, "span", 'class="st no"') : ""}${mine ? t(`${mine} tester till dig`, `${mine} tests for you`, "span", 'class="st skip"') : ""}${
          fix || mine ? "" : t("✓ Allt klart", "✓ All ready", "span", 'class="st ok"')}</span></li>`).join("")}</ul>`,
  blocks: [
    { type: "steps", title: ["Så passar det i uppdraget", "How it fits the assignment"], items: [
      ["Sätt upp och spela in", "Set up and record", "Arbeta i kundens Business Central som vanligt. Inspelningen blir ett dokument med steg och skärmbilder.",
        "Work in the customer's Business Central as usual. The recording becomes a document with steps and screenshots.", "record"],
      ["Leverera dokumentationen", "Deliver the documentation", "Exportera till Word eller PDF med en dokumentmall med logotyp, färg och sidfot, eller dela dokumentet som länk.",
        "Export to Word or PDF with a document template with logo, colour and footer, or share the document as a link.", "share"],
      ["Testa inför go-live", "Test before go-live", "Gör dokumenten till tester, samla dem i en testsvit och lämna över testprotokollet.",
        "Turn the documents into tests, gather them in a test suite and hand over the test protocol.", "protocol"]
    ] },
    { type: "feats", alt: true, title: ["Byggt för flera kunder samtidigt", "Built for several customers at once"], items: [
      ["Ett bibliotek per kund", "One library per customer", "Dokument, inspelningar, tester, testsviter, felrapporter och synkmapp hålls isär. Byt kund med ett val.",
        "Documents, recordings, tests, test suites, bug reports and the sync folder are kept apart. Switch customer with one choice."],
      ["Dela med projektet", "Share with the project", "Välj en delad mapp per kund, till exempel kundens projektmapp i OneDrive eller SharePoint, så ser kollegorna samma dokument och testsviter. En guide hjälper dig att ansluta mappen och bjuda in de andra.",
        "Choose a shared folder per customer, for example the customer's project folder in OneDrive or SharePoint, so colleagues see the same documents and test suites. A guide helps you connect the folder and invite the others."],
      ["Alla kunder i en översikt", "Every customer in one overview", "Se hur många processer som är klara för go-live hos varje kund, vad som ska rättas och vad som väntar på dig.",
        "See how many processes are ready for go-live at each customer, what needs fixing and what is waiting for you."],
      ["Handbok till kunden", "A handbook for the customer", "Samla flera processer i en fil med innehållsförteckning och egen inledning, som Word, PDF eller interaktiv guide.",
        "Gather several processes in one file with a table of contents and your own introduction, as Word, PDF or an interactive guide."],
      ["Utbildning till kunden", "Training for the customer", "Lämna över en färdig utbildning per roll, byggd på dokumenten från projektet." + (released ? "" : " Kommer i en kommande version.") + " <a href=\"utbildning.html\">Läs om utbildning</a>.",
        "Hand over a finished training for each role, built on the documents from the project." + (released ? "" : " Comes in an upcoming version.") + " <a href=\"utbildning.html\">Read about training</a>."],
      ["Felrapporter till leverantören", "Bug reports to the vendor", "Felmeddelande, tekniska detaljer och steg följer med, så att leverantören slipper fråga efter dem.",
        "The error message, technical details and steps come along, so the vendor doesn't have to ask for them."],
      ["Dokument på kundens språk", "Documents in the customer's language", "Skriv om dokumentet på ett annat språk, med de namn Business Central själv använder.",
        "Rewrite the document in another language, with the names Business Central itself uses."],
      ["Nya versioner", "New versions", "När processen ändras ger du ut en ny version, med versionsnummer, versionshistorik och en tabell över vad som är nytt.",
        "When the process changes you publish a new version, with a version number, version history and a table of what is new."],
      ["Konsultlicens", "Consultant license", "Arbetar du i flera kunders miljöer finns konsultlicenser för 480 kr per konsult och månad, se <a href=\"priser.html\">priser</a>. Med den spelar du in och dokumenterar hos alla kunder, med Word och PDF utan vattenstämpel. Tester kör du med den i ert eget företags tenant; för att köra tester hos en kund behöver kunden en egen licens, eller sin kostnadsfria provperiod på 14 dagar. Säljer ni BC Process Studio till era kunder är den gratis i partnerprogrammet.",
        "If you work in several customers' environments, consultant licenses are available for €48 per consultant and month, see <a href=\"priser.html\">pricing</a>. With it you record and document at every customer, with Word and PDF without a watermark. You run tests with it in your own company's tenant; to run tests at a customer, the customer needs its own license, or its free 14-day trial. If you sell BC Process Studio to your customers, it is free in the partner program."]
    ] }
  ],
  next: { title: ["Bli partner", "Become a partner"],
    text: ["Gratis konsultlicens för hela företaget och partnerrabatt på kundernas licenser.", "A free consultant license for the whole company and a partner discount on your customers' licenses."],
    href: "partner.html", label: ["Läs om partnerprogrammet →", "Read about the partner program →"] }
});
