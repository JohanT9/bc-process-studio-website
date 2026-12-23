// Kör samma test med flera värden. Etiketter från test.testMore, test.addValue, test.runAgain*, test.variableNow och
// test.series* i src/ui/i18n.js. Kommer med versionen efter 5.0.4.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-fler-varden.html", cat: "test",
    title: ["Kör samma test med flera värden", "Run the same test with several values"],
    desc: ["Guide: testa en process i Business Central med till exempel tre leverantörer i samma test, och få ett protokoll som visar vilka som fungerade.",
      "Guide: test a process in Business Central with, for example, three vendors in the same test, and get a protocol that shows which ones worked."],
    lead: ["En inköpsorder kan fungera för en leverantör men inte för en annan, till exempel för att valuta eller moms skiljer. Lägg in flera värden i testet i stället för att göra ett test för varje.",
      "A purchase order can work for one vendor but not for another, for example because the currency or VAT differs. Put several values in the test instead of making one test for each."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För testare, superanvändare och konsulter", "For testers, key users and consultants"],
    need: ["Kräver: ett test av ett dokument, och en licens", "Requires: a test of a document, and a license"],
    soon: ["Tester med flera värden kommer med nästa version av BC Process Studio.", "Tests with several values come with the next version of BC Process Studio."],
    sections: [
      { id: "valj", title: ["Välj värden som skiljer sig åt", "Choose values that differ"], body:
        txt(p("Exemplet i guiden är en inköpsorder som spelades in med leverantör 10000 och ska testas med två leverantörer till. Välj värden som prövar olika fall:", "The example in this guide is a purchase order recorded with vendor 10000, to be tested with two more vendors. Choose values that try different cases:"),
          steps([
            ["<b>10000</b>: den inhemska leverantören från inspelningen.", "<b>10000</b>: the domestic vendor from the recording."],
            ["<b>20000</b>: en leverantör med annan valuta.", "<b>20000</b>: a vendor with another currency."],
            ["<b>30000</b>: en leverantör med andra momsregler.", "<b>30000</b>: a vendor with other VAT rules."]
          ]), p("Samma sak fungerar för kunder, artiklar, speditörer och andra värden som anges i ett steg.", "The same works for customers, items, shipping agents and other values entered in a step."))
      },
      { id: "lagg-till", title: ["Lägg till värdena", "Add the values"], body:
        duo(txt(steps([
            ["Öppna testet och gå till steget där värdet anges, till exempel leverantören.", "Open the test and go to the step where the value is entered, for example the vendor."],
            ["Öppna <span class=\"ui\">Förväntat resultat, kommentar och data</span> och välj <span class=\"ui\">Testa med fler värden</span>.", "Open <span class=\"ui\">Expected result, comment and data</span> and choose <span class=\"ui\">Test with more values</span>."],
            ["Skriv de andra värdena. <span class=\"ui\">Lägg till värde</span> ger en rad till.", "Type the other values. <span class=\"ui\">Add value</span> gives one more line."]
          ]),
          p("Har du värdena i Excel? Kopiera kolumnen och klistra in den. Varje rad blir ett värde. Lämnar du ett värde tomt väljer testaren det under testet.", "Do you have the values in Excel? Copy the column and paste it. Each line becomes a value. If you leave a value empty, the tester chooses it during the test.")),
          fig("varden-lagg-till", `<div class="xp"><div class="xd" style="margin:12px">${t("Värden för Leverantörsnr", "Values for Vendor No.", "h4")}
            <span class="xf">${t("Värde 1", "Value 1")}<i>10000</i></span><span class="xf">${t("Värde 2", "Value 2")}<i>20000</i></span><span class="xf">${t("Värde 3", "Value 3")}<i>30000</i></span>
            <div class="xbtns" style="justify-content:flex-start">${t("Lägg till värde", "Add value", "span", 'class="xb"')}</div></div></div>`,
            "Tre leverantörer i samma test.", "Three vendors in the same test.")) +
        note("Lägg in värdena innan du börjar testa. De ändras i testets första körning, och ett värde som redan är testat kan inte tas bort.", "Add the values before you start testing. They are changed in the test's first run, and a value already tested cannot be removed.")
      },
      { id: "kor", title: ["Kör testet", "Run the test"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Kör bredvid Business Central</span>. Panelen börjar med det första värdet som inte är klart.", "Choose <span class=\"ui\">Run beside Business Central</span>. The panel starts with the first value that is not done."],
            ["Gör stegen själv eller låt BC Process Studio Player spela upp dem. Panelen säger vilket värde som testas nu.", "Do the steps yourself or let BC Process Studio Player play them. The panel says which value is being tested now."],
            ["När ett värde är klart går panelen vidare till nästa av sig själv. Välj <span class=\"ui\">Stanna på den här</span> om du vill titta på resultatet först.", "When a value is done, the panel moves on to the next by itself. Choose <span class=\"ui\">Stay on this one</span> if you want to look at the result first."]
          ]),
          p("Underkänns ett steg stannar panelen, så att du kan beskriva felet innan du fortsätter.", "If a step fails, the panel stays, so you can describe the error before you go on.")),
          fig("varden-kor", `<div class="rp"><div class="rp-h"><div class="rp-s"><i></i>${t("Testet spelas in", "The test is being recorded")}<em>${t("3 av 7", "3 of 7")}</em></div></div>
            <div class="rp-b"><div class="rp-st last"><div class="rp-row"><span class="rp-n">3</span><div>${t("Ange <b>20000</b> i <b>Leverantörsnr</b>.", "Enter <b>20000</b> in <b>Vendor No.</b>", "div", 'class="rp-t"')}${t("Nu: 20000 (2 av 3)", "Now: 20000 (2 of 3)", "span", 'class="xt info"')}</div><span></span></div></div></div></div>`,
            "Panelen byter värde åt dig.", "The panel changes the value for you.")) +
        note("Varje värde är en egen körning. Testet skapar till exempel tre inköpsorder, så använd en testmiljö.", "Each value is a run of its own. The test creates, for example, three purchase orders, so use a test environment.", true)
      },
      { id: "resultat", title: ["Läs resultatet", "Read the result"], body:
        duo(txt(p("Protokollet börjar med svaret och visar sedan värdena bredvid varandra i en tabell. Testet räknas som godkänt först när alla värden är godkända, även i testsviten och go-live-analysen.",
            "The protocol starts with the answer and then shows the values side by side in a table. The test counts as passed only when every value has passed, also in the test suite and the go-live analysis."),
          p("Med fler än fem värden visar varje steg hur många som är godkända och vilka som föll. Välj <span class=\"ui\">Skärmbilder för alla värden</span> för att ta med alla bilder.", "With more than five values, each step shows how many passed and which failed. Choose <span class=\"ui\">Screenshots of every value</span> to include every picture.")),
          fig("varden-protokoll", `<div class="doc">${t("Testprotokoll", "Test protocol", "h5")}${t("2 av 3 godkända. 30000 föll på steg 6.", "2 of 3 passed. 30000 failed at step 6.", "p", 'style="font-weight:650"')}
            <div class="xtbl"><div>${t("Värde", "Value", "span")}${t("Resultat", "Result", "span")}<span></span></div><div><span>10000</span>${t("Godkänd", "Passed", "span", 'class="xt ok"')}<span></span></div><div><span>20000</span>${t("Godkänd", "Passed", "span", 'class="xt ok"')}<span></span></div><div><span>30000</span>${t("Föll", "Failed", "span", 'class="xt bad"')}${t("Steg 6", "Step 6", "span")}</div></div></div>`,
            "Svaret står först.", "The answer comes first."))
      },
      { id: "igen", title: ["Kör bara det som föll", "Run only what failed"], body:
        txt(p("När felet är rättat behöver du inte testa allt igen. Välj <span class=\"ui\">Kör igen</span> och sedan <span class=\"ui\">Bara underkända värden</span>. Vill du köra hela testet väljer du <span class=\"ui\">Alla värden</span>.",
          "When the error is fixed, you do not have to test everything again. Choose <span class=\"ui\">Run again</span> and then <span class=\"ui\">Only failed values</span>. To run the whole test, choose <span class=\"ui\">All values</span>."))
      },
      { id: "flera-steg", title: ["Ändra flera steg samtidigt", "Change several steps at once"], body:
        txt(p("Ska leverantören och artikeln bytas tillsammans? Öppna tabellen under <span class=\"ui\">Testdata</span>. Varje rad är en körning, och <span class=\"ui\">Lägg till testdata</span> ger en kolumn till för ett annat steg. Ge raden ett namn, till exempel ”Annan valuta”, så blir protokollet lättare att läsa.",
          "Should the vendor and the item change together? Open the table under <span class=\"ui\">Test data</span>. Each row is a run, and <span class=\"ui\">Add test data</span> gives another column for another step. Give the row a name, for example “Other currency”, and the protocol is easier to read."))
      }
    ],
    faq: [
      { q: ["Testa med fler värden visas inte", "Test with more values is not shown"],
        a: ["Valet finns bara vid steg där ett värde anges, inte vid steg där du väljer en knapp.", "The choice is only there at steps where a value is entered, not at steps where you choose a button."] },
      { q: ["Behöver jag spela in processen en gång per värde?", "Do I need to record the process once for each value?"],
        a: ["Nej. En inspelning räcker. Skiljer sig stegen åt, till exempel för att ett extra fönster öppnas, är det bättre med ett eget dokument för det fallet.", "No. One recording is enough. If the steps differ, for example because an extra window opens, a document of its own for that case is better."] }
    ],
    next: [
      ["guide-testa.html", "Testa en process", "Test a process", "Grunderna: starta, spela upp och avsluta.", "The basics: start, play and finish."],
      ["guide-testsviter.html", "Testsviter efter en uppdatering", "Test suites after an update", "Samla flera tester i en omgång.", "Gather several tests in one round."],
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Rapportera värdet som inte fungerade.", "Report the value that did not work."]
    ]
  };
};
