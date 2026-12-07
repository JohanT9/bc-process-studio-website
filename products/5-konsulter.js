// För vem: konsulter och partner. Bygger på guiderna Arbeta med flera kunder, Dokumentmallar och Ny version.
module.exports = () => ({
  file: "konsulter.html", cls: "p-doc", current: "who1",
  title: ["Konsulter och partner", "Consultants and partners"],
  desc: ["BC Process Studio för Business Central-konsulter och partner: dokumentation, tester och felrapporter till varje kund, i ett eget bibliotek per kund.",
    "BC Process Studio for Business Central consultants and partners: documentation, tests and bug reports for every customer, in a separate library per customer."],
  eyebrow: ["För konsulter och partner", "For consultants and partners"],
  h1: ["Leverera dokumentation och tester utan extra timmar", "Deliver documentation and tests without extra hours"],
  lead: ["Spela in processen när du ändå sätter upp den hos kunden. Varje kund får ett eget bibliotek med dokument, tester och felrapporter.",
    "Record the process while you set it up for the customer anyway. Every customer gets its own library with documents, tests and bug reports."],
  guide: ["guide-kunder.html", "Läs guiden om flera kunder", "Read the guide on several customers"],
  blocks: [
    { type: "steps", title: ["Så passar det i uppdraget", "How it fits the assignment"], items: [
      ["Sätt upp och spela in", "Set up and record", "Arbeta i kundens Business Central som vanligt. Inspelningen blir ett dokument med steg och skärmbilder.",
        "Work in the customer's Business Central as usual. The recording becomes a document with steps and screenshots."],
      ["Leverera dokumentationen", "Deliver the documentation", "Exportera till Word med en dokumentmall med logotyp, färg och sidfot, eller dela dokumentet som länk.",
        "Export to Word with a document template with logo, colour and footer, or share the document as a link."],
      ["Testa inför go-live", "Test before go-live", "Gör dokumenten till tester, samla dem i en testsvit och lämna över testprotokollet.",
        "Turn the documents into tests, gather them in a test suite and hand over the test protocol."]
    ] },
    { type: "feats", alt: true, title: ["Byggt för flera kunder samtidigt", "Built for several customers at once"], items: [
      ["Ett bibliotek per kund", "One library per customer", "Dokument, inspelningar, tester, testsviter, felrapporter och synkmapp hålls isär. Byt kund med ett val.",
        "Documents, recordings, tests, test suites, bug reports and the sync folder are kept apart. Switch customer with one choice."],
      ["Dela med projektet", "Share with the project", "Välj en delad mapp per kund, till exempel kundens projektmapp i OneDrive eller SharePoint, så ser kollegorna samma dokument och testsviter.",
        "Choose a shared folder per customer, for example the customer's project folder in OneDrive or SharePoint, so colleagues see the same documents and test suites."],
      ["Felrapporter till leverantören", "Bug reports to the vendor", "Felmeddelande, tekniska detaljer och steg följer med, så att leverantören slipper fråga efter dem.",
        "The error message, technical details and steps come along, so the vendor doesn't have to ask for them."],
      ["Dokument på kundens språk", "Documents in the customer's language", "Skriv om dokumentet på ett annat språk, med de namn Business Central själv använder.",
        "Rewrite the document in another language, with the names Business Central itself uses."],
      ["Nya versioner", "New versions", "När processen ändras ger du ut en ny version, med versionsnummer och versionshistorik i Word-filen.",
        "When the process changes you publish a new version, with a version number and version history in the Word file."],
      ["Konsultlicens", "Consultant license", "Arbetar du i flera kunders miljöer finns personliga konsultlicenser.",
        "If you work in several customers' environments, personal consultant licenses are available."]
    ] }
  ],
  next: { title: ["Inför go-live", "Before go-live"],
    text: ["Go-live-analysen visar kunden vilka processer som är granskade, testade och klara.", "The go-live analysis shows the customer which processes are reviewed, tested and ready."],
    href: "go-live.html", label: ["Läs om go-live →", "Read about go-live →"] }
});
