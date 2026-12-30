// Produktsidan Tester. Knappnamn och statusar som i tillägget (test.* i src/ui/i18n.js).
module.exports = ({ t }) => {
  const step = (n, cls, sv, en, ssv, sen, how = "", note = "") =>
    `<li><span class="n">${n}</span><span class="ex-stxt">${t(ssv, sen)}${how}${note}</span>${t(sv, en, "span", `class="st ${cls}"`)}</li>`;
  const play = t("Vid uppspelningen", "In playback", "small", 'class="ex-how"');
  return {
    file: "tester.html", cls: "p-test", current: "tests",
    seo: ["Testa Business Central: acceptanstest och regressionstest", "Business Central testing: UAT and regression tests"],
    title: ["Tester", "Tests"],
    desc: ["Testa Business Central före go-live och efter varje uppdatering. Gör processdokument till acceptanstest och regressionstest som spelas upp åt dig, med testprotokoll.",
      "Test Business Central before go-live and after every update. Turn process documents into acceptance and regression tests that are played for you, with a test protocol."],
    eyebrow: ["Testa Business Central", "Business Central testing"],
    h1: ["Testa processerna ni redan har dokumenterat", "Test the processes you have already documented"],
    lead: ["Gör ett processdokument till ett test med ett klick och låt BC Process Studio Player spela upp det åt dig i Business Central. Kör det igen efter varje uppgradering och få ett testprotokoll.",
      "Turn a process document into a test with one click and let BC Process Studio Player play it for you in Business Central. Run it again after every upgrade and get a test protocol."],
    guide: ["guide-testa.html", "Läs guiden", "Read the guide"],
    exLabel: ["Exempel på en testkörning med stegen och deras resultat", "Example of a test run with the steps and their results"],
    example: `<h3>${t("Test: Skapa och bokföra försäljningsorder", "Test: Create and post a sales order")}</h3>
      <p class="sub">UAT · Business Central 28.0 · ${t("Testade steg: 4 av 5", "Steps tested: 4 of 5")}</p>
      <div class="ex-bar"><i></i></div>
      <ol class="ex-steps">
        ${step(1, "ok", "Godkänt", "Passed", "Öppna sidan <b>Försäljningsorder</b> och välj <b>Ny</b>.", "Open the <b>Sales Orders</b> page and choose <b>New</b>.", play)}
        ${step(2, "ok", "Godkänt", "Passed", "Ange kunden i fältet <b>Kundnamn</b>.", "Enter the customer in the <b>Customer Name</b> field.", play)}
        ${step(3, "ok", "Godkänt", "Passed", "Ange <b>Artikelnr</b> och <b>Antal</b> på raden.", "Enter the <b>Item No.</b> and <b>Quantity</b> on the line.", play)}
        ${step(4, "no", "Underkänt", "Failed", "Välj <b>Bokför…</b> och sedan <b>Leverera och fakturera</b>.", "Choose <b>Post…</b> and then <b>Ship and Invoice</b>.", play, t("Business Central: Lagerställekod måste ha ett värde i Försäljningsrad.", "Business Central: Location Code must have a value in Sales Line.", "small", 'class="ex-note"'))}
        ${step(5, "todo", "Ej testat", "Not run", "Öppna den bokförda fakturan och kontrollera beloppet.", "Open the posted invoice and check the amount.")}
      </ol>`,
    blocks: [
      { type: "steps", title: ["Från dokument till testprotokoll", "From document to test protocol"], items: [
        ["Skapa testet", "Create the test", "Välj Kör test på ett dokument. Stegen och förväntat resultat följer med.",
          "Choose Run test on a document. The steps and the expected result come along.", "maketest"],
        ["Spela upp testet", "Play the test", "Player gör stegen i Business Central och ger varje steg ett resultat och en skärmbild. Steg du gör själv markerar du som godkända, underkända eller överhoppade.",
          "Player does the steps in Business Central and gives each step a result and a screenshot. Steps you do yourself you mark as passed, failed or skipped.", "play"],
        ["Få protokollet", "Get the protocol", "Protokollet börjar med svaret: hur det gick, vad som inte fungerade och plats för underskrift. Skriv ut det, spara som PDF eller exportera till Excel eller Markdown.",
          "The protocol starts with the answer: how it went, what did not work and room for signatures. Print it, save it as PDF or export it to Excel or Markdown.", "protocol"]
      ] },
      { type: "html", id: "omgangar", alt: true, title: ["Se direkt vad en uppdatering ändrade", "See at once what an update changed"],
        lead: ["Kör sviten igen och jämför med förra omgången. Välj en omgång för att se vad som är nytt fel och vad som är åtgärdat.",
          "Run the suite again and compare with the previous round. Choose a round to see what is a new failure and what is fixed."],
        html: `<div class="g-card">
          <div class="rkey"><span><i></i>${t("Godkänt test", "Passed test")}</span><span><i class="no">✕</i>${t("Underkänt test", "Failed test")}</span></div>
          <div class="rounds" id="rounds"></div>
          <div class="rdet" id="round-detail" aria-live="polite"></div>
        </div>
        ${t("Påhittade exempeldata: 22 tester i fyra omgångar. Diagrammet är ritat för den här sidan. I BC Process Studio visas jämförelsen med förra omgången som en lista.",
          "Made-up sample data: 22 tests in four rounds. The chart is drawn for this page. In BC Process Studio the comparison with the previous round is shown as a list.", "p", 'class="g-cap"')}` },
      { type: "html", id: "fler-varden", title: ["Samma test, med flera värden", "The same test, with several values"],
        lead: ["Fungerar processen för alla era leverantörer, kunder och artiklar? Skriv värdena direkt i steget, så körs testet en gång per värde och allt hamnar i ett protokoll.",
          "Does the process work for all your vendors, customers and items? Type the values right in the step, and the test runs once per value, with everything in one protocol."],
        html: `<div class="p-ex ex-vals" role="group">
          ${t("Exempel", "Example", "span", 'class="ex"')}
          <h3>${t("2 av 3 godkända. 30000 föll på steg 4.", "2 of 3 passed. 30000 failed at step 4.")}</h3>
          <p class="sub">${t("Testprotokoll · Skapa och släppa inköpsorder", "Test protocol · Create and release a purchase order")}</p>
          <div class="ex-vt"><table>
            <thead><tr>${t("Steg", "Step", "th")}<th>10000</th><th>20000</th><th>30000</th></tr></thead>
            <tbody>${[
              ["Öppna sidan <b>Inköpsorder</b> och välj <b>Ny</b>.", "Open the <b>Purchase Orders</b> page and choose <b>New</b>.", 1],
              ["Ange leverantören i <b>Leverantörsnr</b>.", "Enter the vendor in <b>Vendor No.</b>", 1],
              ["Ange <b>5</b> i <b>Antal</b>.", "Enter <b>5</b> in <b>Quantity</b>.", 1],
              ["Välj <b>Släpp</b>.", "Choose <b>Release</b>.", 0]
            ].map(([sv, en, ok], i) => `<tr><td>${i + 1}. ${t(sv, en)}</td>${[1, 1, ok].map(r => `<td>${r ? t("✓ Godkänd", "✓ Passed", "span", 'class="st ok"') : t("✕ Underkänd", "✕ Failed", "span", 'class="st no"')}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>` },
      { type: "feats", alt: true, title: ["Allt för acceptanstest och regressionstest", "Everything for acceptance and regression testing"], items: [
        ["Uppspelning med BC Process Studio Player", "Playback with BC Process Studio Player", "Player fyller i fält, klickar och svarar på frågor, ett steg i taget eller alla i följd, och väntar tills Business Central är klart. Den stannar före bokföring om du vill.",
          "Player fills in fields, clicks and answers questions, one step at a time or all in a row, and waits until Business Central is ready. It stops before posting if you want."],
        ["Kör bredvid Business Central", "Run beside Business Central", "Testet visas i en panel bredvid, steg för steg, och steg som Player inte kan göra gör du själv där.",
          "The test is shown in a panel beside it, step by step, and steps Player cannot do you do yourself there."],
        ["Testsviter och testomgångar", "Test suites and test rounds", "Samla tester i sviter och kör en ny omgång efter varje uppgradering.",
          "Gather tests in suites and run a new round after every upgrade."],
        ["Förutsättningar och testdata", "Prerequisites and test data", "Ange vad som måste finnas på plats, och testa med fler kunder, leverantörer eller artiklar direkt i steget.",
          "State what must be in place, and test with more customers, vendors or items right in the step."],
        ["Page Scripting som alternativ", "Page Scripting as an alternative", "Spara testet som ett Page Scripting-test och spela upp det i Business Central, till exempel där Player inte kan installeras.",
          "Save the test as a Page Scripting test and play it back in Business Central, for example where Player cannot be installed."],
        ["Vidare till go-live", "On to go-live", "Testresultaten visas i go-live-analysen tillsammans med granskning och felrapporter.",
          "The test results show in the go-live analysis together with reviews and bug reports."]
      ] },
      { type: "two", id: "page-scripting", title: ["Varför inte bara Page Scripting?", "Why not just Page Scripting?"],
        lead: ["Page Scripting är Microsofts eget verktyg i Business Central. Det spelar in steg och spelar upp dem igen. Med BC Process Studio ger samma inspelning även dokumentet, testprotokollet och felrapporten.",
          "Page Scripting is Microsoft's own tool in Business Central. It records steps and replays them. With BC Process Studio the same recording also gives you the document, the test protocol and the bug report."],
        items: [
          ["Page Scripting räcker", "Page Scripting is enough",
            "När ni bara vill spela upp steg igen, eller köra tester obemannat i en pipeline. Resultatet visar vilka steg som gick bra och vilka som stoppade.",
            "When you only want to replay steps, or run tests unattended in a pipeline. The result shows which steps worked and which stopped."],
          ["Välj BC Process Studio", "Choose BC Process Studio",
            "När ni också behöver instruktioner med skärmbilder, tester att tilldela kollegor, protokoll att skriva under, felrapporter och svar på om ni är redo för go-live. Testerna kan ni ändå <a href=\"guide-page-scripting.html\">spara till Page Scripting</a>.",
            "When you also need instructions with screenshots, tests to assign to colleagues, protocols to sign, bug reports and an answer to whether you are ready for go-live. You can still <a href=\"guide-page-scripting.html\">save the tests to Page Scripting</a>."]
        ] }
    ],
    next: { title: ["Hittade testet ett fel?", "Did the test find a bug?"],
      text: ["Skapa en felrapport med felmeddelande, tekniska detaljer och skärmbilder.", "Create a bug report with the error message, technical details and screenshots."],
      href: "felrapporter.html", label: ["Läs om felrapporter →", "Read about bug reports →"] }
  };
};
