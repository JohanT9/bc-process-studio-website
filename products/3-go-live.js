// Produktsidan Go-live. Begrepp som i tillägget (goLive.* i src/ui/i18n.js, se guides/14-go-live.js).
module.exports = ({ t, ring, meter, units }) => {
  const part = (sv, en, n, of) => `<li>${t(sv, en)}<b>${of ? `${n} / ${of}` : n}</b>${of ? meter(n, of) : ""}</li>`;
  const area = (sv, en, done, total) => `<li>${t(sv, en)}${t(`${done} av ${total}`, `${done} of ${total}`, "small")}${units(done, total)}</li>`;
  const row = (title, ten, chk, cen, act, aen) =>
    `<li><span>${t(title, ten, "b")}${t(chk, cen, "small")}</span>${t(act, aen, "span", 'class="ex-act"')}</li>`;
  return {
    file: "go-live.html", cls: "p-live", current: "golive",
    seo: ["Go-live i Business Central: är ni redo?", "Business Central go-live: are you ready?"],
    title: ["Go-live", "Go-live"], strings: { pace_alt: "Line chart: 12 of 20 processes have passed today, and a dashed line shows the pace towards go-live." },
    desc: ["Go-live-analysen i BC Process Studio visar vilka processer i Business Central som är granskade, testade och utan öppna felrapporter.",
      "The go-live analysis in BC Process Studio shows which Business Central processes are reviewed, tested and free of open bug reports."],
    eyebrow: ["Go-live i Business Central", "Business Central go-live"],
    h1: ["Se vilka processer som är redo för go-live", "See which processes are ready for go-live"],
    lead: ["Granskning, tester och felrapporter samlade i ett svar. Du ser vad som återstår och vad du gör härnäst.",
      "Reviews, tests and bug reports gathered in one answer. You see what is left and what to do next."],
    guide: ["guide-go-live.html", "Läs guiden", "Read the guide"],
    exLabel: ["Exempel på go-live-analysen med svaret, en ring och vad som återstår", "Example of the go-live analysis with the answer, a ring and what is left"],
    example: `<div class="ex-ans">${ring(11, 14)}<div>
        <h3>${t("11 av 14 processer är klara för go‑live", "11 of 14 processes are ready for go‑live")}</h3>
        <p class="sub">${t("Bedöm mot", "Assess against")}: UAT · Business Central 28.0 · ${t("testsviter: 2", "test suites: 2")}</p>
        <ul>
          ${part("Granskade", "Reviewed", 13, 14)}
          ${part("Testade och godkända", "Tested and passed", 12, 14)}
          ${part("Öppna felrapporter", "Open bug reports", 1).replace("<li>", '<li class="bad">')}
        </ul>
      </div></div>
      <div class="ex-groups">
        ${t("Rätta fel", "Fix failures", "h4")}
        <ul>${row("Skapa och bokföra försäljningsorder", "Create and post a sales order", "Öppen felrapport: Bokföring av försäljningsorder 1043 stoppas", "Open bug report: Posting sales order 1043 stops", "Öppna testet", "Open the test")}</ul>
        ${t("Testa", "Test", "h4")}
        <ul>${row("Kreditnota till kund", "Credit memo to customer", "Inte testad i UAT", "Not tested in UAT", "Kör test", "Run test")}</ul>
        ${t("Slutför granskningen", "Complete the review", "h4")}
        <ul>${row("Inleverans till lagerplats", "Receipt to bin", "Granskningen är inte slutförd: 5 av 7 steg godkända", "Review not completed: 5 of 7 steps approved", "Öppna dokumentet", "Open the document")}</ul>
      </div>`,
    blocks: [
      { type: "steps", check: true, title: ["En process är redo när tre saker stämmer", "A process is ready when three things are true"],
        lead: ["Samma definition för alla processer, så att svaret går att lita på.", "The same definition for every process, so you can trust the answer."], items: [
        ["Granskad", "Reviewed", "Granskningen av dokumentet är klar.", "The review of the document is complete."],
        ["Testad och godkänd", "Tested and passed", "Det senaste testet i den version ni bedömer gick igenom.", "The latest test in the version you are assessing passed."],
        ["Inga öppna felrapporter", "No open bug reports", "Inga felrapporter från processens tester är fortfarande öppna.", "No bug reports from the process's tests are still open."]
      ] },
      { type: "html", id: "takt", title: ["Hinner ni till go‑live?", "Will you make it to go‑live?"],
        lead: ["Se var det återstår arbete, och om takten räcker till det datum ni har satt.", "See where there is work left, and whether the pace is enough for the date you have set."],
        html: `<div class="g-two">
          <div class="g-card" data-draw>
            ${t("Läget per område", "Status by area", "h3")}
            ${t("En ruta per process. Ifylld är redo.", "One box per process. Filled means ready.", "p")}
            <ul class="areas">
              ${area("Försäljning", "Sales", 3, 5)}
              ${area("Inköp", "Purchasing", 3, 3)}
              ${area("Lager", "Inventory", 2, 3)}
              ${area("Ekonomi", "Finance", 3, 3)}
            </ul>
          </div>
          <div class="g-card pace" id="pace">
            ${t("Takten fram till go‑live", "The pace towards go‑live", "h3")}
            ${t("Dra i datumet och se när Översikt säger till.", "Drag the date and see when Overview tells you.", "p")}
            <svg role="img" data-i18n-attr="aria-label:pace_alt" aria-label="Linjediagram: 12 av 20 processer är godkända i dag, och en streckad linje visar takten fram till go-live."></svg>
            <label for="pace-days">${t("Datum för go‑live", "Go‑live date")}<span data-days></span></label>
            <input id="pace-days" type="range" min="4" max="21" value="7">
            <output for="pace-days"></output>
          </div>
        </div>
        ${t("Påhittade exempeldata. Från nästa version visar Översikt i BC Process Studio en liknande kurva, och analysen visar läget per område.",
          "Made-up sample data. From the next version, Overview in BC Process Studio shows a similar curve, and the analysis shows the status by area.", "p", 'class="g-cap"')}` },
      { type: "feats", alt: true, title: ["Från läge till nästa steg", "From status to next step"], items: [
        ["Vad återstår", "What is left", "Processerna grupperas efter vad som ska göras, med knappar för nästa steg.", "The processes are grouped by what needs doing, with buttons for the next step."],
        ["Per område", "By area", "Se hur många som är redo inom försäljning, inköp, lager och andra områden.", "See how many are ready in sales, purchasing, inventory and other areas."],
        ["Kritiska processer först", "Critical processes first", "Markera processer som kritiska eller som inte behövs för go-live.", "Mark processes as critical or as not needed for go-live."],
        ["Luckor i testningen", "Gaps in the testing", "Processer som ingen testsvit täcker visas, och kan läggas till med ett klick.", "Processes no test suite covers are shown, and can be added with one click."],
        ["Rapport att dela", "A report to share", "Rapporten börjar med svaret och säger vad som ska göras för varje process som inte är klar. Skriv ut eller spara som PDF.", "The report starts with the answer and says what to do for each process that is not ready. Print it or save it as PDF."],
        ["Ett ärligt svar", "An honest answer", "Arkiverade processer räknas inte bort i tysthet, och ett gammalt test räknas inte som klart.", "Archived processes are not quietly left out, and an old test does not count as done."]
      ] },
      { type: "feats", title: ["Översikten håller ihop projektet", "Overview keeps the project together"],
        lead: ["Den första sidan i biblioteket säger vad som väntar på dig och hur långt ni har kommit.", "The first page of the library says what is waiting for you and how far you have come."], items: [
        ["Det som väntar på dig", "What is waiting for you", "Testet du höll på med, tester som är tilldelade dig och dokument att granska, med en knapp till varje.", "The test you were working on, tests assigned to you and documents to review, with a button for each.", "waiting"],
        ["Datum för go-live", "A go-live date", "Ange datumet och se hur många dagar som är kvar. Översikten säger till om ni inte hinner testa allt i den takt ni har.", "Set the date and see how many days are left. Overview tells you if you will not have time to test everything at your current pace.", "date"],
        ["Påminn den ni väntar på", "Remind the person you are waiting for", "Översikten visar vem ni väntar på. Påminn öppnar ett färdigt mejl med personens tester, som du skickar själv.", "Overview shows who you are waiting for. Remind opens a finished email with that person's tests, which you send yourself.", "remind"]
      ] },
      { type: "quote", text: ["Analysen visar läget. Beslutet att gå live fattar ni.", "The analysis shows where you stand. The decision to go live is yours."] }
    ],
    next: { title: ["Börja med testerna", "Start with the tests"],
      text: ["Go-live-analysen bygger på testerna ni kör i BC Process Studio.", "The go-live analysis builds on the tests you run in BC Process Studio."],
      href: "tester.html", label: ["Läs om tester →", "Read about tests →"] }
  };
};
