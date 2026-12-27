// För vem: nyckelanvändare. Bygger på guiderna Guidning i Business Central, Dela, Bibliotek och Språk.
const { coming: released } = require("../guides/lib/release"); // Utbildning och roller, se guides/lib/release.js.
module.exports = ({ t }) => ({
  file: "nyckelanvandare.html", cls: "p-doc", current: "who2",
  seo: ["För nyckelanvändare i Business Central", "For Business Central key users"],
  title: ["Nyckelanvändare", "Key users"],
  desc: ["BC Process Studio för nyckelanvändare i Business Central: dokumentera hur ni arbetar och låt dokumentet guida kollegor steg för steg.",
    "BC Process Studio for Business Central key users: document how you work and let the document guide colleagues step by step."],
  eyebrow: ["För nyckelanvändare", "For key users"],
  h1: ["Lär kollegor era egna processer", "Teach colleagues your own processes"],
  lead: ["Dokumentera hur ni faktiskt arbetar i Business Central och låt dokumentet visa kollegan vägen, steg för steg.",
    "Document how you actually work in Business Central and let the document show a colleague the way, step by step."],
  guide: ["guide-visa-mig.html", "Läs guiden om guidning", "Read the guide on guidance"],
  exLabel: ["Exempel på guidning: fältet Kundnamn är inringat i Business Central och en ruta säger vad du ska göra", "Example of guidance: the Customer Name field is circled in Business Central and a box says what to do"],
  example: `<div class="lead-bc"><div class="bf">
        <div class="bf-bar">Dynamics 365 Business Central</div>
        <div class="bf-body">
          <p class="bf-title">${t("Försäljningsorder · Ny", "Sales Order · New")}</p>
          <div class="bf-acts"><span>${t("Bokför", "Post")}</span><span>${t("Släpp", "Release")}</span><span>${t("Fler alternativ", "More options")}</span></div>
          <p class="bf-sec">${t("Allmänt", "General")}</p>
          <div class="bf-f"><span>${t("Kundnr", "Customer No.")}</span><i></i></div>
          <div class="bf-f ringed"><span>${t("Kundnamn", "Customer Name")}</span><i></i></div>
          <div class="bf-f"><span>${t("Orderdatum", "Order Date")}</span><i>2026-12-09</i></div>
        </div></div>
        <div class="lead-tip"><small>${t("Steg 2 av 4", "Step 2 of 4")}</small><span>${t("Ange kunden i fältet <b>Kundnamn</b>.", "Enter the customer in the <b>Customer Name</b> field.")}</span><div class="lead-dots"><i class="on"></i><i class="on"></i><i></i><i></i></div></div>
      </div>`,
  blocks: [
    { type: "steps", title: ["Från ert arbetssätt till en guide", "From the way you work to a guide"], items: [
      ["Spela in hur ni gör", "Record how you do it", "Gör processen en gång i Business Central. Stegen skrivs med skärmbilder medan du arbetar.",
        "Do the process once in Business Central. The steps are written with screenshots while you work.", "record"],
      ["Granska och godkänn", "Review and approve", "Skriv om det som behövs, rita på skärmbilderna och godkänn varje steg.",
        "Rewrite what is needed, draw on the screenshots and approve each step.", "review"],
      ["Visa vägen", "Show the way", "Starta guidningen. Fältet eller knappen för varje steg ringas in, och guiden går vidare när steget är gjort.",
        "Start the guidance. The field or button for each step is circled, and the guide moves on when the step is done.", "lead"]
    ] },
    { type: "feats", alt: true, title: ["Allt för att lära upp kollegor", "Everything for training colleagues"], items: [
      ["Utbildning för nya medarbetare", "Training for new employees", "Samla processerna en roll ska kunna. Den nya ser dem, övar och gör dem sedan själv i ett testföretag." + (released ? "" : " Kommer i en kommande version.") + " <a href=\"utbildning.html\">Läs om utbildning</a>.",
        "Gather the processes a role should know. The new employee sees them, practises and then does them in a test company." + (released ? "" : " Comes in an upcoming version.") + " <a href=\"utbildning.html\">Read about training</a>."],
      ["Guidning i Business Central", "Guidance in Business Central", "Dokumentet leder kollegan genom processen inne i Business Central.",
        "The document leads a colleague through the process inside Business Central."],
      ["Interaktiv guide att öva i", "Interactive guide to practise in", "Kollegan klickar och skriver i skärmbilderna och ser hur det gick, utan att röra Business Central.",
        "The colleague clicks and types in the screenshots and sees how it went, without touching Business Central."],
      ["Lathund att skriva ut", "Quick card to print", "Stegen på en A4-sida, med bild till varje steg.",
        "The steps on one A4 page, with a picture for each step."],
      ["Dela som länk", "Share as a link", "Kollegor läser dokumentet i webbläsaren via OneDrive, utan BC Process Studio.",
        "Colleagues read the document in the browser through OneDrive, without BC Process Studio."],
      ["Gemensamt bibliotek", "Shared library", "Synka biblioteket via en gemensam mapp, så att alla ser samma dokument.",
        "Sync the library through a shared folder, so everyone sees the same documents."],
      ["Åtta språk", "Eight languages", "Arbeta på svenska och skriv dokument på engelska, eller tvärtom.",
        "Work in Swedish and write documents in English, or the other way round."],
      ["Nya versioner", "New versions", "När processen ändras ger du ut en ny version, så vet alla vilken som gäller.",
        "When the process changes you publish a new version, so everyone knows which one applies."],
      ["Felrapporter", "Bug reports", "Visa felet en gång och skicka en rapport med felmeddelande och steg till den som ska rätta det.",
        "Show the error once and send a report with the error message and steps to whoever will fix it."],
      ["Roller", "Roles", "Bestäm vem som får ändra dokument och vem som bara läser, testar och utbildas." + (released ? "" : " Kommer i en kommande version.") + " <a href=\"guide-anvandare.html\">Läs om roller</a>.",
        "Decide who may change documents and who only reads, tests and learns." + (released ? "" : " Comes in an upcoming version.") + " <a href=\"guide-anvandare.html\">Read about roles</a>."]
    ] }
  ],
  next: { title: ["Testa efter uppdateringen", "Test after the update"],
    text: ["Samma dokument blir ett test som visar om processen fortfarande fungerar.", "The same document becomes a test that shows whether the process still works."],
    href: "tester.html", label: ["Läs om tester →", "Read about tests →"] }
});
