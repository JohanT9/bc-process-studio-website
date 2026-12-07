// Produktsidan Tester. Knappnamn och statusar som i tillägget (test.* i src/ui/i18n.js).
module.exports = ({ t, ph }) => {
  const step = (n, cls, sv, en) =>
    `<li><span class="n">${n}</span>${ph("[Steg från dokumentet]", "[Step from the document]")}${t(sv, en, "span", `class="st ${cls}"`)}</li>`;
  return {
    file: "tester.html", cls: "p-test", current: "tests",
    title: ["Tester", "Tests"],
    desc: ["Gör processdokumenten i Business Central till tester. Kör dem bredvid Business Central efter varje uppgradering och få ett testprotokoll.",
      "Turn your Business Central process documents into tests. Run them beside Business Central after every upgrade and get a test protocol."],
    eyebrow: ["Tester", "Tests"],
    h1: ["Testa processerna ni redan har dokumenterat", "Test the processes you have already documented"],
    lead: ["Gör ett processdokument till ett test med ett klick. Kör det igen efter varje uppgradering och få ett testprotokoll.",
      "Turn a process document into a test with one click. Run it again after every upgrade and get a test protocol."],
    guide: ["guide-testa.html", "Läs guiden", "Read the guide"],
    exLabel: ["Exempel på en testkörning med stegen och deras resultat", "Example of a test run with the steps and their results"],
    example: `<h3>${t("Test:", "Test:")} ${ph("[Processnamn]", "[Process name]")}</h3>
      <p class="sub">${ph("[Miljö]", "[Environment]")} · ${ph("[Version]", "[Version]")} · ${t("Testade steg:", "Steps tested:")} ${ph()} ${t("av", "of")} ${ph()}</p>
      <div class="ex-bar"><i></i></div>
      <ol class="ex-steps">
        ${step(1, "ok", "Godkänt", "Passed")}
        ${step(2, "ok", "Godkänt", "Passed")}
        ${step(3, "no", "Underkänt", "Failed")}
        ${step(4, "skip", "Överhoppat", "Skipped")}
        ${step(5, "todo", "Ej testat", "Not run")}
      </ol>`,
    blocks: [
      { type: "steps", title: ["Från dokument till testprotokoll", "From document to test protocol"], items: [
        ["Skapa testet", "Create the test", "Välj Kör test på ett dokument. Stegen och förväntat resultat följer med.",
          "Choose Run test on a document. The steps and the expected result come along."],
        ["Kör steg för steg", "Run step by step", "Markera varje steg som godkänt, underkänt eller överhoppat, med kommentar.",
          "Mark each step as passed, failed or skipped, with a comment."],
        ["Få protokollet", "Get the protocol", "Testprotokollet visar resultatet. Skriv ut det, spara som PDF eller exportera till Excel eller Markdown.",
          "The test protocol shows the result. Print it, save it as PDF or export it to Excel or Markdown."]
      ] },
      { type: "feats", alt: true, title: ["Allt för acceptanstest och regressionstest", "Everything for acceptance and regression testing"], items: [
        ["Kör bredvid Business Central", "Run beside Business Central", "Testet visas i en panel bredvid, steg för steg, medan du testar.",
          "The test is shown in a panel beside it, step by step, while you test."],
        ["Uppspelning med Player", "Playback with Player", "Låt BC Process Studio Player spela upp testet åt dig.",
          "Let BC Process Studio Player play the test back for you."],
        ["Testsviter och testomgångar", "Test suites and test rounds", "Samla tester i sviter och kör en ny omgång efter varje uppgradering.",
          "Gather tests in suites and run a new round after every upgrade."],
        ["Förutsättningar och testdata", "Prerequisites and test data", "Ange vad som måste finnas på plats och vilka kunder eller artiklar testet använder.",
          "State what must be in place and which customers or items the test uses."],
        ["Kör igen", "Run again", "Starta en ny körning med samma steg och förväntade resultat.",
          "Start a new run with the same steps and expected results."],
        ["Vidare till go-live", "On to go-live", "Testresultaten visas i go-live-analysen tillsammans med granskning och felrapporter.",
          "The test results show in the go-live analysis together with reviews and bug reports."]
      ] }
    ],
    next: { title: ["Hittade testet ett fel?", "Did the test find a bug?"],
      text: ["Skapa en felrapport med felmeddelande, tekniska detaljer och skärmbilder.", "Create a bug report with the error message, technical details and screenshots."],
      href: "felrapporter.html", label: ["Läs om felrapporter →", "Read about bug reports →"] }
  };
};
