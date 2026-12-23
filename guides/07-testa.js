// Testa en process. Etiketter från test.*, player.* och testHistory.* i src/ui/i18n.js (BC Process Studio 5.0.1).
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const st = (n, sv, en, tag, last) => `<div class="rp-st${last ? " last" : ""}"><div class="rp-row"><span class="rp-n">${n}</span><div>${t(sv, en, "div", 'class="rp-t"')}${tag || ""}</div><span></span></div></div>`;
  return {
    file: "guide-testa.html", cat: "test",
    title: ["Testa en process", "Test a process"],
    desc: ["Guide: testa en process i Business Central med BC Process Studio, få resultat per steg och ett testprotokoll.",
      "Guide: test a process in Business Central with BC Process Studio, get results per step and a test protocol."],
    lead: ["Ett dokument blir ett test. Du gör samma steg igen i Business Central, eller låter BC Process Studio göra dem åt dig, och du får ett protokoll som visar vad som fungerade.",
      "A document becomes a test. You do the same steps again in Business Central, or let BC Process Studio do them for you, and you get a protocol that shows what worked."],
    time: ["ca 5 minuter att läsa", "about 5 minutes to read"],
    who: ["För testare, superanvändare och konsulter", "For testers, key users and consultants"],
    need: ["Kräver: ett sparat dokument och en licens", "Requires: a saved document and a license"],
    sections: [
      { id: "starta", title: ["Starta testet", "Start the test"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Starta test</span> i inspelningspanelen direkt efter inspelningen, eller <span class=\"ui\">Kör test</span> i dokumentets meny <b>⋯</b> i biblioteket.", "Choose <span class=\"ui\">Start test</span> in the recording panel right after recording, or <span class=\"ui\">Run test</span> in the document's <b>⋯</b> menu in the library."],
            ["Gå till Business Central-fliken. Klicka på BC Process Studio-knappen och välj <span class=\"ui\">Starta testet</span>.", "Go to the Business Central tab. Click the BC Process Studio button and choose <span class=\"ui\">Start the test</span>."],
            ["Testpanelen öppnas bredvid Business Central. Det behövs för att skärmbilder ska fungera.", "The test panel opens beside Business Central. This is needed for screenshots to work."]
          ])),
          fig("testa-starta", `<div class="pop-stage">${h.chrome("businesscentral.dynamics.com", h.extIcon(1))}<div class="pop"><div class="ph">${t("Pågående test", "Test in progress", "small")}<b>BC Process Studio</b></div><div class="pb">
            ${t("Skapa och släppa inköpsorder", "Create and release a purchase order", "div", 'class="st"')}
            <div class="opt hot pin" data-pin="2">${t("Starta testet", "Start the test", "b")}${t("Startar inspelningen och öppnar testet bredvid Business Central, med skärmbilder.", "Starts the recording and opens the test beside Business Central, with screenshots.")}</div>
            ${t("Avsluta testet", "End test", "div", 'class="lib"')}</div></div></div>`,
            "Knappen i verktygsfältet (1) och Starta testet (2).", "The toolbar button (1) and Start the test (2)."))
      },
      { id: "spela-upp", title: ["Låt BC Process Studio göra stegen", "Let BC Process Studio do the steps"], body:
        txt(p("I stället för att klicka dig igenom testet själv kan du låta BC Process Studio göra stegen i Business Central. Den fyller i fält, klickar på knappar och väntar tills Business Central är klart innan nästa steg.",
            "Instead of clicking through the test yourself, you can let BC Process Studio do the steps in Business Central. It fills in fields, clicks buttons and waits until Business Central is ready before the next step."),
          steps([
            ["Öppna testet bredvid Business Central: <span class=\"ui\">Kör bredvid Business Central</span> på testsidan, eller <span class=\"ui\">Fortsätt test</span> under BC Process Studio-knappen.", "Open the test beside Business Central: <span class=\"ui\">Run beside Business Central</span> on the test page, or <span class=\"ui\">Continue test</span> under the BC Process Studio button."],
            ["Högst upp i panelen, under <b>Spela upp testet</b>, väljer du <span class=\"ui\">Ett steg i taget</span> eller <span class=\"ui\">Alla steg i följd</span>. Bocka i <span class=\"ui\">Stanna före bokföring, släpp och borttagning</span> om du vill bestämma själv över de stegen.", "At the top of the panel, under <b>Play the test</b>, choose <span class=\"ui\">One step at a time</span> or <span class=\"ui\">All steps in a row</span>. Tick <span class=\"ui\">Stop before posting, releasing and deleting</span> if you want to decide those steps yourself."],
            ["Välj <span class=\"ui\">Spela upp från steg 1</span>. Varje steg får sitt resultat och en skärmbild med det som klickades eller fylldes i inringat.", "Choose <span class=\"ui\">Play from step 1</span>. Each step gets its result and a screenshot with what was clicked or filled in outlined."],
            ["Steg som uppspelningen inte kan göra säger panelen till om. Gör steget själv, välj resultat och sedan <span class=\"ui\">Fortsätt</span>.", "The panel tells you about steps playback cannot do. Do the step yourself, choose the result and then <span class=\"ui\">Continue</span>."]
          ]),
          p("Uppspelningen görs av tillägget BC Process Studio Player, som installeras i Edge bredvid BC Process Studio. Panelen säger till om det behöver installeras, uppdateras eller godkännas. Medan testet spelas upp visar Edge en list om att uppspelaren felsöker webbläsaren; den försvinner när uppspelningen slutar.",
            "Playback is done by the BC Process Studio Player extension, which is installed in Edge beside BC Process Studio. The panel tells you if it needs to be installed, updated or approved. While the test plays, Edge shows a bar saying that the player is debugging the browser; it goes away when playback ends.")) +
        note("Uppspelningen skapar och ändrar riktiga poster, och bokför om du tillåter det. Använd en testmiljö. Ser miljön ut att vara en produktionsmiljö frågar BC Process Studio först, varje gång.",
          "Playback creates and changes real records, and posts if you allow it. Use a test environment. If the environment looks like production, BC Process Studio asks first, every time.", true)
      },
      { id: "fler-varden", title: ["Testa med fler värden", "Test with more values"], body:
        duo(txt(p("Vill du testa samma process med flera leverantörer, kunder eller artiklar behöver du inte göra flera tester.", "To test the same process with several vendors, customers or items, you do not need several tests."),
          steps([
            ["Välj <span class=\"ui\">Testa med fler värden</span> vid ett steg med ett värde, till exempel där leverantören anges.", "Choose <span class=\"ui\">Test with more values</span> at a step with a value, for example where the vendor is entered."],
            ["Skriv de andra värdena. <span class=\"ui\">Lägg till värde</span> lägger till fler. Lämnar du ett värde tomt väljer du det när du testar.", "Type the other values. <span class=\"ui\">Add value</span> adds more. If you leave a value empty, you choose it when you test."],
            ["Välj <span class=\"ui\">Kör bredvid Business Central</span>. Panelen börjar med det första värdet som inte är klart och går sedan vidare till nästa av sig själv. Spelas testet upp spelas nästa värde också upp.", "Choose <span class=\"ui\">Run beside Business Central</span>. The panel starts with the first value not done and then moves on to the next by itself. If the test is played, the next value is played too."]
          ]),
          p("Underkänns ett steg stannar panelen, så att du kan beskriva felet först. Testet räknas som godkänt när alla värden är godkända.", "If a step fails, the panel stays, so you can describe the error first. The test counts as passed when every value has passed."),
          p("Mer om det, med ett exempel, står i guiden <a href=\"guide-fler-varden.html\">Kör samma test med flera värden</a>.", "More about this, with an example, is in the guide <a href=\"guide-fler-varden.html\">Run the same test with several values</a>.")),
          fig("testa-fler-varden", `<div class="rp"><div class="rp-h"><div class="rp-s"><i></i>${t("Testet spelas in", "The test is being recorded")}<em>${t("2 av 7", "2 of 7")}</em></div></div>
            <div class="rp-b">${st(3, "Ange <b>20000</b> i <b>Leverantörsnr</b>.", "Enter <b>20000</b> in <b>Vendor No.</b>", t("Nu: 20000 (2 av 3)", "Now: 20000 (2 of 3)", "span", 'class="xt info"'), true)}</div></div>`,
            "Panelen visar vilket värde som testas nu.", "The panel shows which value is being tested now."))
      },
      { id: "gor", title: ["Gör stegen i Business Central", "Do the steps in Business Central"], body:
        duo(txt(p("Arbeta som vanligt. Panelen visar stegen, och varje steg du utför godkänns enligt inspelningen medan du arbetar. Visar Business Central ett fel underkänns steget.",
            "Work as usual. The panel shows the steps, and each step you do is passed according to the recording while you work. If Business Central shows an error, the step is failed."),
          p("För varje steg kan du öppna <b>Förväntat resultat och kommentar</b>, ta en skärmbild med <span class=\"ui\">Ta skärmbild</span> eller sätta resultatet själv: <b>Godkänd</b>, <b>Underkänd</b> eller <b>Överhoppad</b>.",
            "For each step you can open <b>Expected result and comment</b>, take a screenshot with <span class=\"ui\">Take screenshot</span> or set the result yourself: <b>Passed</b>, <b>Failed</b> or <b>Skipped</b>.")),
          fig("testa-panel", `<div class="rp"><div class="rp-h"><div class="rp-s"><i></i>${t("Testet spelas in", "The test is being recorded")}<em>${t("3 av 7", "3 of 7")}</em></div>${t("3 av 7 steg utförda enligt inspelningen.", "3 of 7 steps done according to the recording.", "div", 'class="rp-m"')}</div>
            <div class="rp-b">${st(2, "Välj <b>Ny</b>.", "Choose <b>New</b>.", t("Godkänd enligt inspelningen", "Passed according to the recording", "span", 'class="xt ok"'))}
            ${st(3, "Ange <b>10000</b> i <b>Leverantörsnr</b>.", "Enter <b>10000</b> in <b>Vendor No.</b>", t("Godkänd enligt inspelningen", "Passed according to the recording", "span", 'class="xt ok"'))}
            ${st(4, "Ange <b>5</b> i <b>Antal</b>.", "Enter <b>5</b> in <b>Quantity</b>.", `<div class="rp-tools" style="padding:5px 0 0">${t("Godkänd", "Passed", "span", 'class="rp-c"')}${t("Underkänd", "Failed", "span", 'class="rp-c"')}${t("Ta skärmbild", "Take screenshot", "span", 'class="rp-c"')}</div>`, true)}</div>
            <div class="rp-f">${t("Avsluta testet", "Finish the test", "span", 'class="rp-btn pri"')}</div></div>`,
            "Stegen bockas av medan du arbetar. Resultatet kan alltid ändras.", "The steps are checked off while you work. The result can always be changed."))
      },
      { id: "avsluta", title: ["Avsluta och kontrollera", "Finish and check"], body:
        txt(steps([
          ["Välj <span class=\"ui\">Avsluta testet</span>. Inspelningen jämförs med testet.", "Choose <span class=\"ui\">Finish the test</span>. The recording is compared with the test."],
          ["Panelen visar hur många steg som utfördes. Välj <span class=\"ui\">Godkänn alla utförda steg utan fel</span> om allt stämmer.", "The panel shows how many steps were done. Choose <span class=\"ui\">Approve all done steps without errors</span> if everything is right."],
          ["Steg som inte hittades i inspelningen ger du ett resultat själv.", "Steps that were not found in the recording you give a result yourself."]
        ])) + note("Ett steg som godkänns enligt inspelningen visar att steget gjordes utan fel i Business Central. Om resultatet blev rätt i sak avgör du med förväntat resultat.", "A step passed according to the recording shows that the step was done without an error in Business Central. Whether the outcome was right is something you decide with the expected result.")
      },
      { id: "fel", title: ["När ett steg inte fungerar", "When a step does not work"], body:
        txt(p("Underkänn steget och beskriv vad som hände i stället. Visade Business Central ett fel kan du välja <span class=\"ui\">Underkänn steget med felmeddelandet</span>.",
          "Fail the step and describe what happened instead. If Business Central showed an error, you can choose <span class=\"ui\">Fail the step with the error message</span>."),
          p("Välj sedan <span class=\"ui\">Skapa felrapport från steget</span>. Felrapporten får stegen, felet och din beskrivning, och öppnas i en ny flik. När felet är rättat och steget godkänns i ett senare test kan du markera felrapporten som löst.",
            "Then choose <span class=\"ui\">Create bug report from this step</span>. The bug report gets the steps, the error and your description, and opens in a new tab. When the error is fixed and the step passes in a later test, you can mark the bug report as resolved."))
      },
      { id: "protokoll", title: ["Testprotokoll", "Test protocol"], body:
        duo(txt(p("Välj <span class=\"ui\">Testprotokoll</span> för att få ett protokoll. Första sidan svarar på hur det gick och visar <b>Det som inte fungerade</b> med förväntat resultat, vad som hände och skärmbilden, och har plats för underskrifter: <b>Testat av</b> och <b>Godkänt av</b>. Sedan följer <b>Alla steg</b> och övriga skärmbilder.",
            "Choose <span class=\"ui\">Test protocol</span> to get a protocol. The first page says how it went and shows <b>What did not work</b> with the expected result, what happened and the screenshot, and has room for signatures: <b>Tested by</b> and <b>Approved by</b>. Then come <b>All steps</b> and the other screenshots."),
          p("Har du testat med flera värden står de bredvid varandra i en och samma tabell. Med fler än fem värden visar varje steg hur många som är godkända och vilka som föll; välj <span class=\"ui\">Skärmbilder för alla värden</span> för att ta med alla bilder.", "If you tested with several values, they are side by side in one table. With more than five values, each step shows how many passed and which failed; choose <span class=\"ui\">Screenshots of every value</span> to include every picture."),
          p("Välj <span class=\"ui\">Skriv ut eller spara som PDF</span> och sedan Spara som PDF i utskriftsdialogen. Resultaten kan också exporteras till Excel (CSV) eller Markdown.",
            "Choose <span class=\"ui\">Print or save as PDF</span>, then Save as PDF in the print dialog. The results can also be exported to Excel (CSV) or Markdown.")),
          fig("testa-protokoll", `<div class="doc">${t("Testprotokoll", "Test protocol", "h5")}<p>${t("Skapa och släppa inköpsorder · BC 28 Sandbox", "Create and release a purchase order · BC 28 Sandbox")}</p>
            <div class="xtbl"><div>${t("Steg", "Step", "span")}${t("Resultat", "Result", "span")}<span></span></div><div><span>1–3</span>${t("Godkänd", "Passed", "span", 'class="xt ok"')}<span></span></div><div><span>4</span>${t("Underkänd", "Failed", "span", 'class="xt bad"')}<span></span></div><div><span>5–7</span>${t("Godkänd", "Passed", "span", 'class="xt ok"')}<span></span></div></div>
            ${t("Underskrifter", "Signatures", "h6")}<div class="ft">${t("Testat av", "Tested by")}<span>${t("Godkänt av", "Approved by")}</span></div></div>`,
            "Protokollet går att skriva ut eller spara som PDF.", "The protocol can be printed or saved as PDF."))
      },
      { id: "testdata", title: ["Förutsättningar och testdata", "Prerequisites and test data"], body:
        txt(p("I testet kan du skriva <b>Förutsättningar</b>, till exempel en öppen order eller behörigheter, och <b>Testdata</b> med namngivna värden. Skriv namnet inom klamrar i ett förväntat resultat, så visas värdet där.",
          "In the test you can write <b>Prerequisites</b>, for example an open order or permissions, and <b>Test data</b> with named values. Write the name in braces in an expected result, and the value is shown there."))
      }
    ],
    faq: [
      { q: ["Uppspelaren är inte installerad", "The player is not installed"], says: ["Panelen visar: ”Uppspelningen görs av tillägget BC Process Studio Player, som inte är installerat.”", "The panel shows: “Playback is done by the extension BC Process Studio Player, which is not installed.”"],
        a: ["Installera BC Process Studio Player i Edge och välj Uppdatera i panelen. Kan tillägget inte installeras på din dator gör du stegen själv som vanligt.", "Install BC Process Studio Player in Edge and choose Update in the panel. If the extension cannot be installed on your computer, do the steps yourself as usual."] },
      { q: ["Testet startar inte utan licens", "The test does not start without a license"], says: ["BC Process Studio visar: ”För att starta tester och få testprotokoll … krävs en aktiv BC Process Studio-licens”", "BC Process Studio shows: “Starting tests and getting test protocols … needs an active BC Process Studio license”"],
        a: ["Tester, uppspelning och testprotokoll kräver en licens för den Business Central-tenant som dokumentet spelades in i. Logga in med Microsoft i BC Process Studio-knappens meny och kontrollera licensen. Tester som redan är gjorda kan du alltid läsa, och exempeldokumenten kan testas utan licens. Med en konsultlicens kör du tester bara i ditt eget företags tenant; hos en kund behöver kunden en egen licens eller sin provperiod på 14 dagar.", "Tests, playback and test protocols need a license for the Business Central tenant the document was recorded in. Sign in with Microsoft in the BC Process Studio button's menu and check the license. Tests already done can always be read, and the example documents can be tested without a license. With a consultant license you run tests only in your own company's tenant; at a customer, the customer needs its own license or its 14-day trial."] },
      { q: ["Skärmbilden kunde inte tas", "The screenshot could not be taken"], says: ["Panelen visar: ”Edge kräver att du först klickar på BC Process Studio-ikonen i verktygsfältet (markerad med !)”", "The panel shows: “Edge requires you to first click the BC Process Studio icon in the toolbar (marked with !)”"],
        a: ["Klicka på BC Process Studio-ikonen och välj Fortsätt test. Är ikonen inte fäst, klicka på pusselbiten i verktygsfältet först. Ta sedan skärmbilden igen.", "Click the BC Process Studio icon and choose Continue test. If the icon is not pinned, click the puzzle piece in the toolbar first. Then take the screenshot again."] },
      { q: ["En annan inspelning pågår", "Another recording is in progress"],
        a: ["Stoppa den andra inspelningen med BC Process Studio-knappen innan du startar testet.", "Stop the other recording with the BC Process Studio button before you start the test."] },
      { q: ["Jag måste avbryta mitt i", "I have to stop halfway"],
        a: ["Stäng bara panelen. Resultaten sparas automatiskt, och du fortsätter med Fortsätt test. I biblioteket kan du också avbryta testet och återuppta det senare.", "Just close the panel. The results are saved automatically, and you carry on with Continue test. In the library you can also cancel the test and resume it later."] },
      { q: ["Testet säger att det skapades innan inspelningar kunde jämföras", "The test says it was made before recordings could be compared"],
        a: ["Skapa testet på nytt från dokumentet, så jämförs inspelningen med testet.", "Create the test again from the document, and the recording is compared with the test."] }
    ],
    next: [
      ["guide-testsviter.html", "Testsviter efter en uppdatering", "Test suites after an update", "Testa många processer och se vad som ändrats.", "Test many processes and see what changed."],
      ["guide-page-scripting.html", "Page Scripting-test", "Page Scripting test", "Alternativ till Player: Business Central spelar upp testet själv.", "Alternative to Player: Business Central replays the test by itself."],
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Gör ett underkänt steg till en felrapport.", "Turn a failed step into a bug report."]
    ]
  };
};
