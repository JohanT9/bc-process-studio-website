// Dokumentera en process: hela vägen från inspelning till Word-fil, på en sida.
// Flyttad från docs/website-guides i produktrepot (guide 1). Etiketter från BC Process Studio 5.0.1, src/ui/i18n.js.
// Detaljerna finns i guide-spela-in.html, guide-granska.html och guide-word.html; den här guiden länkar dit.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const step = (n, sv, en, sel, extra = "") => `<div class="xstep${sel ? " sel" : ""}"><span class="n">${n}</span><div class="tx">${t(sv, en)}${extra}</div><span class="ximg"></span></div>`;
  return {
    file: "guide-dokumentera.html", cat: "doc",
    title: ["Dokumentera en process", "Document a process"],
    desc: ["Guide: från en process i Business Central till ett färdigt Word-dokument med BC Process Studio, på ungefär en kvart.",
      "Guide: from a process in Business Central to a finished Word document with BC Process Studio, in about fifteen minutes."],
    lead: ["Du gör processen en gång i Business Central, precis som vanligt. BC Process Studio skriver stegen och tar skärmbilderna medan du arbetar. Efteråt går du igenom texten, rättar det som behövs och hämtar dokumentet som Word-fil eller PDF.",
      "You do the process once in Business Central, just as you normally would. BC Process Studio writes the steps and takes the screenshots while you work. Afterwards you read through the text, correct what needs correcting and download the document as a Word file or PDF."],
    time: ["ca en kvart från start till färdigt dokument", "about fifteen minutes from start to finished document"],
    who: ["För alla som ska dokumentera en process", "For everyone who documents a process"],
    need: ["Kräver: tillägget i Microsoft Edge och Business Central", "Requires: the extension in Microsoft Edge and Business Central"],
    learn: [["Spela in", "Record", "Gör processen som vanligt. Stegen skrivs åt dig.", "Do the process as usual. The steps are written for you."],
      ["Granska", "Review", "Läs igenom, rätta och godkänn stegen.", "Read through, correct and approve the steps."],
      ["Hämta", "Download", "Få ett Word-dokument eller en PDF med titel, steg och skärmbilder.", "Get a Word document or PDF with title, steps and screenshots."]],
    sections: [
      { id: "behover", plain: true, title: ["Det här behöver du", "What you need"], body:
        txt(`<ul>${[
          ["BC Process Studio installerat i Microsoft Edge, med knappen fäst i verktygsfältet. Ser du inte knappen? Välj Tillägg (pusselbiten) i verktygsfältet och fäst BC Process Studio.",
            "BC Process Studio installed in Microsoft Edge, with its button pinned to the toolbar. Can't see the button? Choose Extensions (the puzzle piece) in the toolbar and pin BC Process Studio."],
          ["Business Central öppet i samma webbläsare.", "Business Central open in the same browser."],
          ["Ett Microsoft-arbetskonto. Första gången loggar du in med det, så att licensen kan kontrolleras.", "A Microsoft work account. The first time, you sign in with it so the license can be checked."],
          ["Gärna en sandlåda eller testdata. Skärmbilderna visar det som syns på skärmen.", "Preferably a sandbox or test data. The screenshots show what is on the screen."]
        ].map(([sv, en]) => t(sv, en, "li")).join("")}</ul>`) +
        note("<b>Vill du se ett resultat först?</b> Öppna Dokumentbiblioteket och välj <span class=\"ui\">Läs in exempeldokument</span>. Då får du tre färdiga dokument från demoföretaget CRONUS att titta på.",
          "<b>Want to see a result first?</b> Open the Document Library and choose <span class=\"ui\">Load example documents</span>. You get three finished documents from the CRONUS demo company to look at.")
      },
      { id: "borja", title: ["Gå till sidan där processen börjar", "Go to the page where the process starts"], toc: ["Gå till startsidan", "Go to the start page"], body:
        txt(p("Öppna Business Central och gå till den sida där processen börjar, till exempel listan <b>Försäljningsorder</b> om du ska dokumentera hur man skapar en order.",
          "Open Business Central and go to the page where the process starts, for example the <b>Sales Orders</b> list if you are documenting how to create an order."))
      },
      { id: "starta", title: ["Starta inspelningen", "Start recording"], body:
        duo(txt(steps([
            ["Välj BC Process Studio-knappen i verktygsfältet.", "Choose the BC Process Studio button in the toolbar."],
            ["Välj <span class=\"ui\">Dokumentera en process</span>.", "Choose <span class=\"ui\">Document a process</span>."],
            ["Första gången godkänner du villkoren och loggar in med ditt Microsoft-arbetskonto. Sedan startar inspelningen, och panelen öppnas bredvid Business Central.",
              "The first time, you accept the terms and sign in with your Microsoft work account. Then the recording starts and the panel opens beside Business Central."]
          ])),
          fig("dokumentera-starta", `<div class="pop-stage">${h.chrome(undefined, h.extIcon(1))}
            <div class="pop"><div class="ph"><small>Record once. Document, test and go live.</small><b>BC Process Studio</b></div>
            <div class="pb">${t("Inte aktiv", "Not active", "div", 'class="st"')}
              <div class="opt hot pin" data-pin="2">${t("Dokumentera en process", "Document a process", "b")}${t("Spela in och skapa steg-för-steg-dokumentation.", "Record a workflow as step-by-step documentation.")}</div>
              <div class="opt bug">${t("Rapportera ett problem", "Report a problem", "b")}${t("Syns problemet i Business Central nu?", "Is the problem showing in Business Central now?")}</div>
              ${t("Öppna Dokumentbibliotek", "Open Document Library", "div", 'class="lib"')}</div></div></div>`,
            "Knappen i verktygsfältet (1) öppnar menyn. Välj Dokumentera en process (2).", "The toolbar button (1) opens the menu. Choose Document a process (2)."))
      },
      { id: "arbeta", title: ["Gör processen som vanligt", "Do the process as usual"], body:
        txt(p("Arbeta i din vanliga takt. Varje klick och varje värde du anger blir ett steg med en mening och en skärmbild, och du ser stegen dyka upp i panelen medan du arbetar.",
            "Work at your normal pace. Every click and every value you enter becomes a step with a sentence and a screenshot, and you see the steps appear in the panel as you work."),
          `<ul>${[
            ["Vänta tills Business Central har laddat klart innan nästa klick.", "Wait until Business Central has finished loading before the next click."],
            ["Gjorde du fel? Det gör inget. Välj <span class=\"ui\">Ta inte med</span> på steget i panelen, så hamnar det inte i dokumentet. <span class=\"ui\">Ta med igen</span> ångrar.",
              "Made a mistake? No problem. Choose <span class=\"ui\">Leave out</span> on the step in the panel and it stays out of the document. <span class=\"ui\">Include again</span> undoes it."],
            ["Är processen lång? Välj <span class=\"ui\">Ny sektion efter</span> på ett steg och ge avsnittet ett namn, till exempel ”Skapa order”, ”Släpp” och ”Bokför”.",
              "Is the process long? Choose <span class=\"ui\">New section after</span> on a step and name the section, for example “Create order”, “Release” and “Post”."]
          ].map(([sv, en]) => t(sv, en, "li")).join("")}</ul>`) +
        note("Låt Business Central-fliken vara öppen tills du har sparat. Inspelningen följer den flik den startades i.",
          "Keep the Business Central tab open until you have saved. The recording follows the tab it was started in.", true)
      },
      { id: "spara", title: ["Avsluta och spara", "Finish and save"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Avsluta och spara</span> i panelen när processen är klar.", "Choose <span class=\"ui\">Finish and save</span> in the panel when the process is done."],
            ["<b>Namn</b>: skriv vad processen gör, till exempel ”Skapa försäljningsorder”. Namnet visas i Dokumentbiblioteket och i dokumentet.",
              "<b>Name</b>: say what the process does, for example “Create sales order”. The name is shown in the Document Library and in the document."],
            ["<b>Dokumentspråk</b>: språket som stegen skrivs på. Det är oberoende av språket i BC Process Studio, och kan ändras senare.",
              "<b>Document language</b>: the language the steps are written in. It is separate from the language of BC Process Studio itself, and can be changed later."],
            ["Välj <span class=\"ui\">Spara och stoppa</span>. Ångrade du dig? <span class=\"ui\">Fortsätt spela in</span> tar dig tillbaka utan att spara.",
              "Choose <span class=\"ui\">Save and stop</span>. Changed your mind? <span class=\"ui\">Continue recording</span> takes you back without saving."]
          ])),
          fig("dokumentera-spara", `<div class="rp"><div class="rp-h"><div class="rp-s"><i></i>${t("Spelar in en process", "Recording a process")}<em>04:37</em></div></div>
            <div class="rp-form">${t("Spara inspelningen", "Save the recording", "h4")}
              <label><span style="border:0;padding:0;font-weight:600">${t("Namn", "Name")}</span>${t("Skapa försäljningsorder", "Create sales order")}</label>
              <label><span style="border:0;padding:0;font-weight:600">${t("Dokumentspråk", "Document language")}</span>${t("Svenska ▾", "English ▾")}</label>
              <div class="rp-btns">${t("Fortsätt spela in", "Continue recording", "span", 'class="rp-btn"')}${t("Spara och stoppa", "Save and stop", "span", 'class="rp-btn pri hot"')}</div></div></div>`,
            "Namn och dokumentspråk, sedan Spara och stoppa.", "Name and document language, then Save and stop."))
      },
      { id: "granska", title: ["Granska dokumentet", "Review the document"], body:
        duo(txt(p("Panelen visar nu vad du kan göra med dokumentet direkt. Välj <span class=\"ui\">Granska dokumentet</span> och gå igenom stegen ett i taget:",
            "The panel now shows what you can do with the document right away. Choose <span class=\"ui\">Review the document</span> and go through the steps one at a time:"),
          `<ul>${[
            ["Stämmer texten och bilden? Välj <span class=\"ui\">Godkänn och nästa</span>.", "Are the text and image right? Choose <span class=\"ui\">Approve and next</span>."],
            ["Vill du ändra texten? Dubbelklicka på den. Ändringarna sparas av sig själva.", "Want to change the text? Double-click it. Your changes are saved automatically."],
            ["Behöver läsaren ett tips eller en varning? Välj <span class=\"ui\">Lägg till kommentar</span>.", "Does the reader need a tip or a warning? Choose <span class=\"ui\">Add comment</span>."],
            ["Visar bilden fel sak? <span class=\"ui\">Byt bild</span> ger dig de andra skärmbilderna från inspelningen, och <span class=\"ui\">Redigera bild</span> låter dig rita en <b>Rektangel</b> eller en <b>Pil</b> för att peka ut ett fält.",
              "Does the image show the wrong thing? <span class=\"ui\">Change image</span> offers the other screenshots from the recording, and <span class=\"ui\">Edit image</span> lets you draw a <b>Rectangle</b> or an <b>Arrow</b> to point out a field."]
          ].map(([sv, en]) => t(sv, en, "li")).join("")}</ul>`,
          p("Allt kan ångras med <span class=\"ui\">Ångra</span>. När alla steg är godkända väljer du <span class=\"ui\">Slutför granskning</span>.",
            "Everything can be undone with <span class=\"ui\">Undo</span>. When every step is approved, choose <span class=\"ui\">Complete review</span>.")),
          fig("dokumentera-granska", `<div class="xp"><div class="xp-top">${t("Skapa försäljningsorder", "Create sales order", "b")}<span class="sp"></span>${t("6 steg · 4 återstår att godkänna", "6 steps · 4 awaiting approval", "small")}</div>
            <div class="xp-body">
              ${step(1, "Öppna listan <b>Försäljningsorder</b>.", "Open the <b>Sales Orders</b> list.", false, t("Godkänt", "Approved", "span", 'class="xt ok"'))}
              ${step(2, "Välj <b>Ny</b>.", "Choose <b>New</b>.", true, `<span class="acts">${t("Godkänn och nästa", "Approve and next", "span", 'class="xb pri hot pin" data-pin="1"')}${t("Ej granskat", "Not reviewed", "span", 'class="xt"')}</span>`)}
            </div></div>`,
            "Godkänn och nästa (1) tar dig till nästa steg.", "Approve and next (1) takes you to the next step.")) +
        note("Att godkänna ett steg betyder att texten och bilden stämmer. Det säger inget om att själva processen i Business Central gick rätt.",
          "Approving a step means the text and image are right. It does not prove that the process itself succeeded in Business Central.")
      },
      { id: "word", title: ["Hämta Word-filen eller en PDF", "Download the Word file or a PDF"], body:
        txt(p("Öppna fliken <span class=\"ui\">Dela</span> i dokumentet. Där ser du dokumentet som det blir i Word, med titeln först och varje stegs text och skärmbild bredvid varandra. Välj <span class=\"ui\">Exportera Word</span> eller <span class=\"ui\">Exportera PDF</span>. Under provperioden får du PDF med vattenstämpel; Word ingår i licensen. <a href=\"guide-word.html#provperiod\">Läs mer</a>.",
            "Open the <span class=\"ui\">Share</span> tab of the document. It shows the document as it will look in Word, with the title first and each step's text and screenshot side by side. Choose <span class=\"ui\">Export Word</span> or <span class=\"ui\">Export PDF</span>. During the trial you get a PDF with a watermark; Word is included in the license. <a href=\"guide-word.html#provperiod\">Read more</a>."),
          p("Filen hamnar bland webbläsarens nedladdningar. BC Process Studio säger att filen är sparad först när nedladdningen är klar.",
            "The file goes to the browser's downloads. BC Process Studio says the file is saved only once the download has finished.")) +
        note("<b>Bråttom?</b> Direkt efter att du har sparat kan du välja <span class=\"ui\">Hämta Word-fil</span> i panelen och hoppa över granskningen. Du kan granska och hämta en ny fil när som helst efteråt.",
          "<b>In a hurry?</b> Right after saving you can choose <span class=\"ui\">Download Word file</span> in the panel and skip the review. You can review and download a new file at any time afterwards.")
      }
    ],
    faq: [
      { q: ["Knappen syns inte i verktygsfältet", "The button isn't in the toolbar"],
        a: ["Välj Tillägg (pusselbiten) i Edge och fäst BC Process Studio.", "Choose Extensions (the puzzle piece) in Edge and pin BC Process Studio."] },
      { q: ["Panelen har stängts", "The panel was closed"],
        a: ["Öppna startmenyn och välj <b>Visa inspelningen bredvid Business Central</b>. Inspelningen har fortsatt hela tiden.", "Open the start menu and choose <b>Show the recording beside Business Central</b>. The recording has continued all along."] },
      { q: ["Inloggningen lyckas inte", "Sign-in does not work"],
        a: ["Din organisation kan behöva godkänna BC Process Studio först. Kontakta den som administrerar era Microsoft-konton, och visa dem <a href=\"kom-igang.html#it\">guiden för IT</a>.", "Your organization may need to approve BC Process Studio first. Contact whoever manages your Microsoft accounts, and show them <a href=\"kom-igang.html#it\">the guide for IT</a>."] },
      { q: ["Nedladdningen stoppades", "The download was stopped"],
        a: ["Panelen och granskningen säger till när en fil inte laddades ned. Försök igen; dokumentet är kvar i Dokumentbiblioteket.", "The panel and the review tell you when a file was not downloaded. Try again; the document is still in the Document Library."] },
      { q: ["Dokumentet syns inte i biblioteket", "The document is not in the library"],
        a: ["Kontrollera sökfältet, filtren, mappen du står i och arkivet. Se <a href=\"guide-bibliotek.html\">guiden om Dokumentbiblioteket</a>.", "Check the search box, the filters, the folder you are in and the archive. See <a href=\"guide-bibliotek.html\">the guide to the Document Library</a>."] }
    ],
    next: [
      ["guide-spela-in.html", "Spela in en process", "Record a process", "Allt om inspelningspanelen: sektioner, bilder och steg.", "All about the recording panel: sections, images and steps."],
      ["guide-granska.html", "Granska och redigera", "Review and edit", "Allt du kan göra med texter, bilder och avsnitt.", "Everything you can do with texts, images and sections."],
      ["guide-dela.html", "Dela ett dokument", "Share a document", "Ge kollegor en länk i stället för en fil.", "Give colleagues a link instead of a file."]
    ]
  };
};
