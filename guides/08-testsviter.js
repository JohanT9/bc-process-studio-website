// Testsviter. Etiketter från suite.*, testOverview.* och testHistory.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-testsviter.html", cat: "test",
    title: ["Testsviter efter en uppdatering", "Test suites after an update"],
    desc: ["Guide: samla tester i en testsvit, fördela dem till kollegor och se vad som slutade fungera efter en uppdatering av Business Central.",
      "Guide: collect tests in a test suite, assign them to colleagues and see what stopped working after a Business Central update."],
    lead: ["När Business Central uppdateras vill du veta vad som slutade fungera. En testsvit samlar processerna som ska testas, fördelar dem i teamet och jämför med förra omgången.",
      "When Business Central is updated, you want to know what stopped working. A test suite gathers the processes to test, spreads them across the team and compares with the previous round."],
    time: ["ca 6 minuter att läsa", "about 6 minutes to read"],
    who: ["För den som leder test och uppgraderingar", "For whoever leads testing and upgrades"],
    need: ["Kräver: dokument för processerna som ska testas", "Requires: documents for the processes to test"],
    sections: [
      { id: "skapa", title: ["Skapa en testsvit", "Create a test suite"], body:
        duo(txt(steps([
            ["Öppna <b>Tester</b> i biblioteket och fliken <b>Processer</b>. Där ser du senaste resultatet för varje process.", "Open <b>Tests</b> in the library and the <b>Processes</b> tab. There you see the latest result for each process."],
            ["Markera processerna som ska testas och välj <span class=\"ui\">Skapa testsvit</span>.", "Select the processes to test and choose <span class=\"ui\">Create test suite</span>."],
            ["Fyll i <b>Miljö</b> och <b>Business Central-version</b>, till exempel BC 28. Namnet föreslås från dem. Lägg gärna sviten i en <b>Testmapp</b>, till exempel Go-live Kund AB, så hålls projektets omgångar ihop.", "Fill in <b>Environment</b> and <b>Business Central version</b>, for example BC 28. The name is suggested from them. Put the suite in a <b>Test folder</b> if you like, for example Go-live Contoso, so the project's rounds stay together."],
            ["Välj <span class=\"ui\">Skapa</span>. Ett test skapas för varje process.", "Choose <span class=\"ui\">Create</span>. A test is created for each process."]
          ])),
          fig("sviter-skapa", `<div class="xp"><div class="xd" style="margin:12px">${t("Skapa testsvit", "Create test suite", "h4")}
            ${t("Ett test skapas för varje valt dokument. Sviten samlar testerna med miljön och versionen som testas.", "A test is created for each selected document. The suite groups the tests with the environment and version being tested.", "p")}
            <span class="xf">${t("Miljö", "Environment")}<i>Sandbox UAT</i></span>
            <span class="xf">${t("Business Central-version", "Business Central version")}<i>BC 28</i></span>
            <span class="xf">${t("Namn", "Name")}<i>Sandbox UAT · BC 28</i>${t("Föreslås från miljö och version. Du kan ändra det.", "Suggested from the environment and version. You can change it.", "small")}</span>
            <div class="xbtns">${t("Avbryt", "Cancel", "span", 'class="xb"')}${t("Skapa", "Create", "span", 'class="xb pri"')}</div></div></div>`,
            "Miljö och version gör det lätt att jämföra omgångar.", "Environment and version make rounds easy to compare."))
      },
      { id: "tilldela", title: ["Fördela testerna", "Assign the tests"], body:
        txt(steps([
          ["Öppna sviten och välj <span class=\"ui\">Tilldela tester</span>.", "Open the suite and choose <span class=\"ui\">Assign tests</span>."],
          ["Välj testerna och personen. En ny person anges med namn och e-post, och känns igen på kontot hen loggar in med.", "Choose the tests and the person. A new person is entered with name and email, and is recognised by the account they sign in with."],
          ["Bocka i <span class=\"ui\">Skicka ett e-postmeddelande till personen</span> så får hen en lista med sina tester från ditt Outlook.", "Tick <span class=\"ui\">Email the person</span> and they get a list of their tests from your Outlook."]
        ]), p("Var och en väljer <span class=\"ui\">Visa bara mina tester</span> och ser vad som är kvar att göra.", "Everyone can choose <span class=\"ui\">Show only my tests</span> and see what is left to do.")) +
        note("Kollegor ser sviten när ni delar biblioteket via en synkad mapp. Se <a href=\"guide-bibliotek.html#synka\">Dela biblioteket med teamet</a>.", "Colleagues see the suite when you share the library through a synced folder. See <a href=\"guide-bibliotek.html#synka\">Share the library with the team</a>.")
      },
      { id: "folj", title: ["Följ upp", "Follow up"], body:
        duo(txt(p("Sviten visar hur många tester som är körda och hur många som är underkända. Kolumnen <b>Jämfört med förra omgången</b> visar vad som är nytt.",
            "The suite shows how many tests have been run and how many failed. The column <b>Compared with the previous round</b> shows what is new."),
          steps([
            ["<b>Nytt fel sedan förra körningen:</b> det här är troligen uppdateringens fel.", "<b>New failure since the previous run:</b> this is probably the update's fault."],
            ["<b>Underkänt även förra gången:</b> ett känt problem.", "<b>Failed last time too:</b> a known problem."],
            ["<b>Godkänt nu men underkänt förra gången:</b> något har rättats.", "<b>Passed now but failed last time:</b> something was fixed."]
          ])),
          fig("sviter-oversikt", `<div class="xp"><div class="xp-top">${t("Sandbox UAT · BC 28", "Sandbox UAT · BC 28", "b")}<span class="sp"></span>${t("Omgång 2", "Round 2", "small")}</div>
            <div class="xp-body"><div class="xprog"><i style="width:70%"></i></div>${t("Körda tester: 7 av 10 · Underkända: 1", "Tests run: 7 of 10 · Failed: 1", "small", 'style="font-size:11px;color:#526273"')}
            <div class="xtbl"><div>${t("Process", "Process", "span")}${t("Resultat", "Result", "span")}${t("Ändring", "Change", "span")}</div>
              <div>${t("Inköpsorder", "Purchase order", "span")}${t("Underkänd", "Failed", "span", 'class="xt bad"')}${t("Nytt fel", "New failure", "span", 'class="xt warn"')}</div>
              <div>${t("Försäljningsorder", "Sales order", "span")}${t("Godkänd", "Passed", "span", 'class="xt ok"')}<span></span></div>
              <div>${t("Lagerplockning", "Warehouse pick", "span")}${t("Ej testad", "Not tested", "span", 'class="xt"')}<span></span></div></div></div></div>`,
            "Nya fel sticker ut, så du vet var du ska börja.", "New failures stand out, so you know where to start."))
      },
      { id: "omgang", title: ["Nästa uppdatering: ny omgång", "Next update: a new round"], body:
        txt(p("Välj <span class=\"ui\">Ny omgång</span> på sviten. Samma tester körs igen i en ny svit, alla steg börjar som ej testade, och det du skrev om förväntat resultat följer med. Jämförelsen med förra omgången kommer av sig själv.",
          "Choose <span class=\"ui\">New round</span> on the suite. The same tests run again in a new suite, every step starts as not tested, and what you wrote about expected results comes along. The comparison with the previous round comes by itself."),
          p("Färdiga sviter kan arkiveras. Svitens testprotokoll finns som <b>Sammanfattning</b>, några sidor med resultatet och bara de underkända stegen, eller <b>Detaljerad</b>, med varje test. <span class=\"ui\">Kopiera</span> gör en ny svit med samma processer, till exempel för en annan kund.",
            "Finished suites can be archived. The suite's test protocol comes as a <b>Summary</b>, a few pages with the result and only the failed steps, or <b>Detailed</b>, with every test. <span class=\"ui\">Copy</span> makes a new suite with the same processes, for example for another customer."))
      }
    ],
    tips: [
      ["Börja med det som kostar mest", "Start with what costs most", "Ta med de processer som stoppar fakturering, leverans eller bokslut om de slutar fungera.", "Include the processes that stop invoicing, delivery or closing if they stop working."],
      ["Samma miljö varje gång", "The same environment every time", "Jämförelsen blir tydligast när omgångarna körs i samma miljö med samma testdata.", "The comparison is clearest when the rounds run in the same environment with the same test data."],
      ["Felrapport direkt", "Bug report right away", "Gör en felrapport från det underkända steget medan du har felet framför dig.", "Make a bug report from the failed step while the error is in front of you."]
    ],
    faq: [
      { q: ["Kollegan ser inte sviten", "The colleague does not see the suite"], says: ["BC Process Studio visar: ”Testsviten har inte kommit till den här datorn ännu.”", "BC Process Studio shows: “The test suite has not reached this computer yet.”"],
        a: ["Sviten kommer via den delade mappen. Kollegan väljer Synka i biblioteket, så öppnas sviten så fort den har kommit.", "The suite comes through the shared folder. The colleague chooses Sync in the library, and the suite opens as soon as it has arrived."] },
      { q: ["Alla dokument blev inte tester", "Not every document became a test"],
        a: ["Felrapporter och dokument utan steg kan inte bli tester. Sviten säger vilka som inte togs med.", "Bug reports and documents without steps cannot become tests. The suite says which ones were left out."] },
      { q: ["Det är oklart om e-posten skickades", "It is unclear whether the email was sent"],
        a: ["Tilldelningen är sparad. Titta i Skickat i Outlook innan du försöker igen, så får kollegan inte två mejl.", "The assignment is saved. Look in Sent in Outlook before you try again, so the colleague does not get two emails."] }
    ],
    next: [
      ["guide-testa.html", "Testa en process", "Test a process", "Så går ett enskilt test till.", "How a single test works."],
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Rapportera det som slutade fungera.", "Report what stopped working."],
      ["guide-go-live.html", "Förbered go-live", "Prepare for go-live", "Se vilka processer som är klara.", "See which processes are ready."]
    ]
  };
};
