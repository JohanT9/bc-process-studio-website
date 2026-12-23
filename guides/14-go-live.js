// Förbered go-live. Etiketter från goLive.*, suite.* och testHistory.* i src/ui/i18n.js (BC Process Studio 5.0.1).
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig, soon } = h;
  const tile = (n, sv, en) => `<div class="xs info" style="flex:1;flex-direction:column;gap:2px">${t(n, n.replace(" av ", " of "), "b", 'style="font-size:15px"')}${t(sv, en, "span")}</div>`;
  return {
    file: "guide-go-live.html", cat: "test",
    title: ["Förbered go-live", "Prepare for go-live"],
    desc: ["Guide: se vilka processer som är granskade, testade och utan öppna felrapporter inför go-live, och få en go-live-analys att visa styrgruppen.",
      "Guide: see which processes are reviewed, tested and free of open bug reports before go-live, and get a go-live analysis to show the steering group."],
    lead: ["Inför go-live vill alla veta samma sak: är processerna klara? Go-live-analysen svarar på det för varje process, visar vad som återstår och ger en rapport att visa projektet.",
      "Before go-live everyone wants to know the same thing: are the processes ready? The go-live analysis answers that for each process, shows what is left and gives a report to show the project."],
    time: ["ca 5 minuter att läsa", "about 5 minutes to read"],
    who: ["För projektledare och testansvariga", "For project managers and test leads"],
    need: ["Kräver: dokumenterade processer och gärna en testsvit", "Requires: documented processes and preferably a test suite"],
    learn: [["Svaret", "The answer", "Hur många processer är klara, och är de kritiska klara?", "How many processes are ready, and are the critical ones ready?"],
      ["Det som återstår", "What is left", "Granska, testa, testa klart eller rätta fel, med knappen som tar dig dit.", "Review, test, finish testing or fix failures, with the button that takes you there."],
      ["Rapporten", "The report", "En go-live-analys att skriva ut eller spara som PDF.", "A go-live analysis to print or save as PDF."]],
    sections: [
      { id: "klar", title: ["Vad betyder klar?", "What does ready mean?"], body:
        txt(p("En process är klar för go-live när tre saker stämmer:", "A process is ready for go-live when three things are true:"),
          steps([
            ["<b>Granskad:</b> granskningen av dokumentet är slutförd.", "<b>Reviewed:</b> the review of the document is completed."],
            ["<b>Testad:</b> det senaste testet av processen är godkänt.", "<b>Tested:</b> the latest test of the process passed."],
            ["<b>Inga öppna fel:</b> ingen felrapport från processens tester har status Öppen.", "<b>No open bugs:</b> no bug report from the process's tests has the status Open."]
          ])) +
        note("Godkänt betyder att testaren godkände varje steg. Det visar vad som har testats, inte att alla lägen fungerar. Beslutet om go-live tar ni.",
          "Passed means the tester passed every step. It shows what has been tested, not that every case works. The decision to go live is yours.")
      },
      { id: "oppna", title: ["Öppna go-live-analysen", "Open the go-live analysis"], body:
        duo(txt(steps([
            ["Öppna <b>Dokumentbiblioteket</b> från BC Process Studio-knappen och välj <span class=\"ui\">Översikt</span> högst upp.", "Open the <b>Document Library</b> from the BC Process Studio button and choose <span class=\"ui\">Overview</span> at the top."],
            ["Under läget i projektet väljer du <span class=\"ui\">Visa hela analysen</span>. Den delen visas när det finns en testsvit eller ett påbörjat test.", "Under the project's status, choose <span class=\"ui\">Show the whole analysis</span>. That part appears once there is a test suite or a started test."],
            ["Under <span class=\"ui\">Bedöm mot</span> väljer du vilka tester som räknas: ett projekt, testsviterna för en miljö och version, eller <span class=\"ui\">Senaste testet, oavsett version</span>.", "Under <span class=\"ui\">Assess against</span> you choose which tests count: a project, the test suites for an environment and version, or <span class=\"ui\">Latest test, any version</span>."],
            ["Under <span class=\"ui\">Omfattning</span> väljer du vilka processer som bedöms: <span class=\"ui\">Hela biblioteket</span>, <span class=\"ui\">Processerna i testsviterna</span> eller ett område, alltså en av bibliotekets mappar.", "Under <span class=\"ui\">Scope</span> you choose which processes are assessed: <span class=\"ui\">The whole library</span>, <span class=\"ui\">The processes in the test suites</span> or an area, that is, one of the library's folders."]
          ])),
          fig("golive-svar", `<div class="xp"><div class="xp-body">
            <span class="xf">${t("Bedöm mot", "Assess against")}<i>${t("Projektet Go-live Kund AB", "Project Go-live Contoso")} ▾</i></span>
            <div class="xs warn"><b>${t("14 av 20 processer är klara för go-live", "14 of 20 processes are ready for go-live")}</b></div>
            <div style="display:flex;gap:6px">${tile("18 av 20", "Granskade", "Reviewed")}${tile("15 av 20", "Testade och godkända", "Tested and passed")}${tile("2", "Öppna felrapporter", "Open bug reports")}</div>
            </div></div>`,
            "Svaret högst upp, och rutor som visar var det brister.", "The answer at the top, and tiles that show where it falls short.")) +
        soon("Översikt kommer med nästa version av BC Process Studio. I version 5.0.4 öppnar du i stället <span class=\"ui\">Tester</span> högst upp i biblioteket; fliken <span class=\"ui\">Go-live-analys</span> öppnas först.",
          "Overview comes with the next version of BC Process Studio. In version 5.0.4, open <span class=\"ui\">Tests</span> at the top of the library instead; the <span class=\"ui\">Go-live analysis</span> tab opens first.") +
        note("I Översikt kan du också sätta datum för go-live och påminna den ni väntar på. Se guiden <a href=\"guide-oversikt.html\">Översikt</a>.",
          "In Overview you can also set a go-live date and remind the person you are waiting for. See the guide <a href=\"guide-oversikt.html\">Overview</a>.")
      },
      { id: "prioritet", title: ["Markera det som är kritiskt", "Mark what is critical"], body:
        txt(p("Alla processer är inte lika viktiga på dag ett. Ge varje process en <span class=\"ui\">Prioritet för go-live</span>:",
            "Not every process matters as much on day one. Give each process a <span class=\"ui\">Priority for go-live</span>:"),
          steps([
            ["<span class=\"ui\">Kritisk</span>: måste fungera. Kritiska processer visas först, och svaret säger när alla kritiska är klara.", "<span class=\"ui\">Critical</span>: must work. Critical processes are shown first, and the answer says when all critical ones are ready."],
            ["<span class=\"ui\">Normal</span>: ska vara klar, men stoppar inte go-live.", "<span class=\"ui\">Normal</span>: should be ready, but does not stop go-live."],
            ["<span class=\"ui\">Behövs inte</span>: räknas inte i svaret. Ändra prioriteten för att ta med processen igen.", "<span class=\"ui\">Not needed</span>: not counted in the answer. Change the priority to include the process again."]
          ]),
          p("När allt kritiskt är klart säger analysen <em>De kritiska processerna är klara för go-live</em>, även om det finns normala processer kvar.",
            "When everything critical is ready, the analysis says <em>The critical processes are ready for go-live</em>, even if normal processes are left."))
      },
      { id: "aterstar", title: ["Gör det som återstår", "Do what is left"], body:
        duo(txt(p("Under <span class=\"ui\">Det här återstår</span> är arbetet uppdelat i fyra grupper. Varje rad har knappen som tar dig till nästa steg:",
            "Under <span class=\"ui\">What is left</span> the work is split into four groups. Each line has the button that takes you to the next step:"),
          steps([
            ["<b>Slutför granskningen</b>: <span class=\"ui\">Öppna dokumentet</span> och godkänn de steg som är kvar.", "<b>Complete the review</b>: <span class=\"ui\">Open document</span> and approve the steps that are left."],
            ["<b>Testa</b>: <span class=\"ui\">Kör test</span>, eller <span class=\"ui\">Lägg till i testsvit</span> om processen ska testas med de andra.", "<b>Test</b>: <span class=\"ui\">Run test</span>, or <span class=\"ui\">Add to test suite</span> if the process should be tested with the others."],
            ["<b>Testa klart</b>: <span class=\"ui\">Fortsätt test</span> där testaren slutade.", "<b>Finish testing</b>: <span class=\"ui\">Continue test</span> where the tester stopped."],
            ["<b>Rätta fel</b>: <span class=\"ui\">Öppna felrapport</span>. När felet är åtgärdat sätter du rapportens status till Löst och testar igen.", "<b>Fix failures</b>: <span class=\"ui\">Open bug report</span>. When the problem is fixed, set the report's status to Resolved and test again."]
          ])),
          fig("golive-aterstar", `<div class="xp"><div class="xp-body">
            ${t("Det här återstår", "What is left", "b", 'style="font-size:12px"')}
            <div class="xtbl"><div>${t("Process", "Process", "span")}${t("Återstår", "Left", "span")}<span></span></div>
              <div>${t("Bokför inköpsfaktura", "Post purchase invoice", "span")}${t("Underkänd", "Failed", "span", 'class="xt bad"')}${t("Öppna felrapport", "Open bug report", "span", 'class="xt info"')}</div>
              <div>${t("Plocka lagerorder", "Pick warehouse order", "span")}${t("Inte testad", "Not tested", "span", 'class="xt"')}${t("Kör test", "Run test", "span", 'class="xt info"')}</div>
              <div>${t("Skapa kreditnota", "Create credit memo", "span")}${t("Inte granskad", "Not reviewed", "span", 'class="xt warn"')}${t("Öppna dokumentet", "Open document", "span", 'class="xt info"')}</div></div>
            </div></div>`,
            "Varje rad säger vad som saknas och har knappen dit.", "Each line says what is missing and has the button to get there.")) +
        note("Är processerna ordnade i mappar i biblioteket, till exempel Inköp och Lager, visar <span class=\"ui\">Per område</span> hur långt varje område har kommit. Välj ett område för att se bara det.",
          "If the processes are arranged in folders in the library, for example Purchasing and Warehouse, <span class=\"ui\">By area</span> shows how far each area has come. Choose an area to see only that one.")
      },
      { id: "rapport", title: ["Visa läget för projektet", "Show the status to the project"], body:
        txt(p("Välj <span class=\"ui\">Skapa go-live-analys</span>. Rapporten öppnas i en ny flik och börjar med svaret: hur många processer som är klara och hur många som återstår att rätta, testa eller granska. En tabell säger under <b>Att göra</b> vad som ska göras för varje process som inte är klar, och sist står vad svaret bygger på. Välj Skriv ut, eller Spara som PDF i utskriftsdialogen, och skicka den till styrgruppen.",
          "Choose <span class=\"ui\">Create go-live analysis</span>. The report opens in a new tab and starts with the answer: how many processes are ready and how many are left to fix, test or review. A table says under <b>What to do</b> what each process that is not ready needs, and last comes what the answer rests on. Choose Print, or Save as PDF in the print dialog, and send it to the steering group."),
          p("Skapa en ny analys inför varje avstämning. Den räknas fram från testerna och felrapporterna som de ser ut just då.",
            "Create a new analysis before each check-in. It is counted from the tests and bug reports as they are at that moment."))
      }
    ],
    tips: [
      ["Ett projektnamn per projekt", "One project name per project", "Ge testsviterna samma projektnamn, till exempel Go-live Kund AB, när du skapar dem. Då kan analysen bedömas mot just det projektet, med alla omgångar.", "Give the test suites the same project name, for example Go-live Contoso, when you create them. Then the analysis can be assessed against just that project, with every round."],
      ["Markera kritiskt tidigt", "Mark critical early", "Bestäm prioriteterna med verksamheten innan testerna börjar. Då vet alla vad som måste vara klart.", "Agree the priorities with the business before testing starts. Then everyone knows what must be ready."],
      ["Stäng lösta fel", "Close fixed bugs", "En felrapport räknas tills dess status är Löst. Glöm inte att ändra den när felet är åtgärdat.", "A bug report counts until its status is Resolved. Remember to change it when the problem is fixed."]
    ],
    faq: [
      { q: ["Det finns inga processer att bedöma", "There are no processes to assess"], says: ["Analysen visar: ”Det finns inga processer att bedöma.”", "The analysis shows: “There are no processes to assess.”"],
        a: ["Omfattningen är för snäv, eller så finns inga dokument än. Välj Hela biblioteket under Omfattning, eller spela in en process.", "The scope is too narrow, or there are no documents yet. Choose The whole library under Scope, or record a process."] },
      { q: ["En process räknas inte", "A process is not counted"], says: ["Analysen visar: ”1 process i samma områden finns inte i någon testsvit.”", "The analysis shows: “1 process in the same areas is in no test suite.”"],
        a: ["Processen ligger i samma mapp men inte i testsviterna du bedömer mot. Välj Lägg till i testsvit om den ska testas, eller Behövs inte. Arkiverade dokument räknas inte heller; välj Återställ om processen ska med.", "The process is in the same folder but not in the test suites you assess against. Choose Add to test suite if it should be tested, or Not needed. Archived documents are not counted either; choose Restore if the process belongs in the go-live."] },
      { q: ["Testet är godkänt men processen är inte klar", "The test passed but the process is not ready"],
        a: ["Titta på raden under Det här återstår. Oftast är granskningen inte slutförd, eller så finns en felrapport som fortfarande är Öppen.", "Look at the line under What is left. Usually the review is not completed, or a bug report is still Open."] }
    ],
    next: [
      ["guide-oversikt.html", "Översikt", "Overview", "Vad som väntar på dig, datum och påminnelser.", "What is waiting for you, dates and reminders."],
      ["guide-testsviter.html", "Testsviter efter en uppdatering", "Test suites after an update", "Samla testerna och fördela dem i teamet.", "Gather the tests and spread them across the team."],
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Rapportera det som inte fungerade.", "Report what did not work."]
    ]
  };
};
