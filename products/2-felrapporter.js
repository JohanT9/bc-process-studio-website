// Produktsidan Felrapporter. Knappnamn som i tillägget (se guides/10-felrapport.js).
module.exports = ({ t, ph }) => ({
  file: "felrapporter.html", cls: "p-bug", current: "bugs",
  title: ["Felrapporter", "Bug reports"],
  desc: ["Felrapporter från Business Central med steg, felmeddelande, tekniska detaljer och skärmbilder. Skicka som PDF via Outlook eller dela i Teams.",
    "Bug reports from Business Central with steps, the error message, technical details and screenshots. Send as PDF through Outlook or share in Teams."],
  eyebrow: ["Felrapporter", "Bug reports"],
  h1: ["Felrapporter som går att agera på direkt", "Bug reports someone can act on right away"],
  lead: ["Visa felet en gång i Business Central. Rapporten får stegen, felmeddelandet, tekniska detaljer och skärmbilder.",
    "Show the error once in Business Central. The report gets the steps, the error message, technical details and screenshots."],
  guide: ["guide-felrapport.html", "Läs guiden", "Read the guide"],
  exLabel: ["Exempel på en felrapport med felmeddelande, steg och skärmbilder", "Example of a bug report with the error message, steps and screenshots"],
  example: `<h3>${t("Bokföring av försäljningsorder 1043 stoppas", "Posting sales order 1043 stops")}</h3>
      <p class="sub">${t("Försäljningsorder", "Sales Order")} · Testbolaget AB · UAT · Business Central 28.0 · 2026-12-09</p>
      <div class="ex-err">${t("Felmeddelande", "Error message", "b")}${t("Lokationskod måste ha ett värde i Försäljningsrad: Dokumenttyp=Order, Dokumentnr=1043, Radnr=10000. Det får inte vara noll eller tomt.", "Location Code must have a value in Sales Line: Document Type=Order, Document No.=1043, Line No.=10000. It cannot be zero or empty.")}</div>
      <div class="ex-cols">
        <div>${t("Steg för att återskapa", "Steps to reproduce", "h4")}<ol><li>${t("Öppna försäljningsorder 1043.", "Open sales order 1043.")}</li><li>${t("Välj <b>Bokför…</b> i åtgärdsfältet.", "Choose <b>Post…</b> in the action bar.")}</li><li>${t("Välj <b>Leverera och fakturera</b> och <b>OK</b>.", "Choose <b>Ship and Invoice</b> and <b>OK</b>.")}</li></ol>
          ${t("Tekniska detaljer", "Technical details", "h4", 'class="ex-h4b"')}<p class="ex-tech">${t("Sida 42 Försäljningsorder · Användare TESTARE1 · 10:42", "Page 42 Sales Order · User TESTER1 · 10:42")}</p></div>
        <div>${t("Skärmbilder", "Screenshots", "h4")}<div class="ex-pics" aria-hidden="true">
          <div class="bf"><div class="bf-bar">${t("Försäljningsorder", "Sales Order")}</div><div class="bf-body"><p class="bf-title">1043 · Demokund AB</p><div class="bf-acts"><span class="bf-hitbtn">${t("Bokför…", "Post…")}</span><span>${t("Släpp", "Release")}</span></div><div class="bf-f"><span>${t("Kundnamn", "Customer Name")}</span><i>Demokund AB</i></div><div class="bf-f"><span>Status</span><i>${t("Släppt", "Released")}</i></div></div></div>
          <div class="bf"><div class="bf-bar">${t("Försäljningsorder", "Sales Order")}</div><div class="bf-body"><p class="bf-title">1043 · Demokund AB</p><div class="bf-dlg"><div class="bf-err bf-hitbtn">${t("Lokationskod måste ha ett värde i Försäljningsrad.", "Location Code must have a value in Sales Line.")}</div><span class="bf-ok">OK</span></div></div></div>
        </div></div>
      </div>`,
  blocks: [
    { type: "two", title: ["Två sätt att rapportera", "Two ways to report"], items: [
      ["Spela in felet", "Record the bug", "Välj Rapportera ett problem och gör om det som gick fel. Inspelningen startar direkt och rapporten öppnas när du stoppar. Det fungerar även när Business Central inte visar något felmeddelande.",
        "Choose Report a problem and do again what went wrong. The recording starts right away and the report opens when you stop. It works even when Business Central shows no error message."],
      ["Rapportera felet som visas nu", "Report the error showing now", "Är felmeddelandet redan öppet? Rapportera det med ett klick, med meddelande, detaljer och skärmbild. Stegen skriver du själv.",
        "Is the error message already open? Report it with one click, with the message, details and a screenshot. You write the steps yourself."]
    ] },
    { type: "feats", alt: true, title: ["Allt utvecklaren behöver i en rapport", "Everything the developer needs in one report"], items: [
      ["Steg för att återskapa", "Steps to reproduce", "Stegen skrivs från inspelningen och går att redigera.", "The steps are written from the recording and can be edited."],
      ["Felmeddelande och detaljer", "Error message and details", "Business Centrals felmeddelande och tekniska detaljer följer med som de visades.",
        "Business Central's error message and technical details come along as they were shown."],
      ["Skärmbilder", "Screenshots", "Skärmbilder från varje steg, med felmeddelandet inramat i rött. Du kan maskera värden innan du skickar.", "Screenshots from every step, with the error message outlined in red. You can mask values before you send."],
      ["Vad borde ha hänt?", "What should have happened?", "Rapporten ber om det som saknas, så att inget viktigt glöms bort.", "The report asks for what is missing, so nothing important is forgotten."],
      ["PDF via Outlook eller Teams", "PDF through Outlook or Teams", "PDF:en börjar med vad som gick fel och skärmbilden på det. Skicka den via Outlook, dela i Teams eller exportera.",
        "The PDF starts with what went wrong and the screenshot of it. Send it through Outlook, share it in Teams or export it."],
      ["Sparas automatiskt", "Saved automatically", "Utkastet sparas medan du skriver, i din webbläsare.", "The draft is saved while you write, in your browser."]
    ] }
  ],
  next: { title: ["Se felen i helheten", "See the bugs in the big picture"],
    text: ["Go-live-analysen visar vilka processer som har öppna felrapporter.", "The go-live analysis shows which processes have open bug reports."],
    href: "go-live.html", label: ["Läs om go-live →", "Read about go-live →"] }
});
