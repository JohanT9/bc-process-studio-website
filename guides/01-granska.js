// Granska och redigera. Etiketter från granskningsvyn i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const top = (title) => `<div class="xp-top">${t(title[0], title[1], "b")}<span class="sp"></span>${t("7 steg · 3 återstår att godkänna", "7 steps · 3 awaiting approval", "small")}</div>`;
  const step = (n, sv, en, sel, extra = "") => `<div class="xstep${sel ? " sel" : ""}"><span class="n">${n}</span><div class="tx">${t(sv, en)}${extra}</div><span class="ximg"></span></div>`;
  return {
    file: "guide-granska.html", cat: "doc",
    title: ["Granska och redigera", "Review and edit"],
    desc: ["Guide: granska ett dokument i BC Process Studio, skriv om steg, ändra strukturen och markera i skärmbilderna.",
      "Guide: review a document in BC Process Studio, rewrite steps, change the structure and mark up the screenshots."],
    lead: ["Inspelningen ger ett utkast. I granskningen gör du det till ditt dokument: du godkänner stegen, skriver om det som behövs och visar exakt var man ska klicka.",
      "The recording gives you a draft. In the review you make it your document: you approve the steps, rewrite what is needed and show exactly where to click."],
    time: ["ca 8 minuter att läsa", "about 8 minutes to read"],
    who: ["För alla som gör färdigt dokument", "For everyone who finishes documents"],
    need: ["Kräver: en sparad inspelning", "Requires: a saved recording"],
    learn: [["Gå igenom", "Go through", "Godkänn steg för steg tills allt är granskat.", "Approve step by step until everything is reviewed."],
      ["Forma", "Shape", "Texter, ordning, nya steg och bilder.", "Texts, order, new steps and images."],
      ["Visa tydligt", "Show clearly", "Ramar, pilar och utsnitt i skärmbilderna.", "Frames, arrows and crops in the screenshots."]],
    sections: [
      { id: "oppna", title: ["Öppna granskningen", "Open the review"], body:
        duo(txt(
          p("Granskningen öppnas på två sätt:", "The review opens in two ways:"),
          steps([
            ["Direkt efter inspelningen: välj <span class=\"ui\">Granska dokumentet</span> i inspelningspanelen.", "Right after recording: choose <span class=\"ui\">Review the document</span> in the recording panel."],
            ["Senare: öppna <b>Dokumentbiblioteket</b> från BC Process Studio-knappen och välj dokumentet.", "Later: open the <b>Document Library</b> from the BC Process Studio button and choose the document."]
          ]),
          p("Överst ser du hur många steg dokumentet har och hur många som återstår att godkänna. Allt du ändrar sparas automatiskt.",
            "At the top you see how many steps the document has and how many are still awaiting approval. Everything you change is saved automatically.")),
          fig("granska-oversikt", `<div class="xp">${top(["Skapa och släppa inköpsorder", "Create and release a purchase order"])}
            <div class="xp-bar">${t("Ångra", "Undo", "span", 'class="xb"')}${t("Slå samman", "Merge", "span", 'class="xb"')}${t("Dela", "Split", "span", 'class="xb"')}${t("Lägg till steg", "Add step", "span", 'class="xb"')}${t("Exportera Word", "Export Word", "span", 'class="xb pri"')}</div>
            <div class="xp-body">
              ${step(1, "Öppna listan <b>Inköpsorder</b>.", "Open the <b>Purchase Orders</b> list.", false, t("Godkänt", "Approved", "span", 'class="xt ok"'))}
              ${step(2, "Välj <b>Ny</b>.", "Choose <b>New</b>.", false, t("Godkänt", "Approved", "span", 'class="xt ok"'))}
              ${step(3, "Ange <b>10000</b> i <b>Leverantörsnr</b>.", "Enter <b>10000</b> in <b>Vendor No.</b>", true, `<span class="acts">${t("Godkänn och nästa", "Approve and next", "span", 'class="xb pri hot pin" data-pin="1"')}${t("Ej granskat", "Not reviewed", "span", 'class="xt"')}</span>`)}
            </div></div>`,
            "Godkända steg är gröna. Godkänn och nästa (1) tar dig vidare.", "Approved steps are green. Approve and next (1) takes you on."))
      },
      { id: "godkann", title: ["Gå igenom stegen", "Go through the steps"], body:
        txt(p("Läs varje steg och titta på skärmbilden. Stämmer det, välj <span class=\"ui\">Godkänn och nästa</span>. Med <span class=\"ui\">Nästa ogranskade</span>, eller <kbd>Alt</kbd>+<kbd>N</kbd>, hoppar du till nästa steg som inte är granskat.",
          "Read each step and look at the screenshot. If it is right, choose <span class=\"ui\">Approve and next</span>. With <span class=\"ui\">Next unreviewed</span>, or <kbd>Alt</kbd>+<kbd>N</kbd>, you jump to the next step that has not been reviewed."),
          p("När alla steg är godkända väljer du <span class=\"ui\">Slutför granskning</span>. Sedan blir exportknappen huvudknappen i verktygsfältet. Du kan alltid öppna dokumentet och ändra mer efteråt.",
            "When every step is approved, choose <span class=\"ui\">Complete review</span>. Then the export button becomes the main button in the toolbar. You can always open the document and change more afterwards.")) +
        note("Ett godkänt steg betyder att texten och bilden stämmer med det som spelades in. Det säger inte att processen i Business Central gick rätt. Det visar ett test.",
          "An approved step means the text and image match what was recorded. It does not say the process in Business Central went right. A test shows that.")
      },
      { id: "text", title: ["Skriv om en instruktion", "Rewrite an instruction"], body:
        duo(txt(steps([
            ["Dubbelklicka på stegets text, eller markera steget och tryck <kbd>Enter</kbd>.", "Double-click the step's text, or select the step and press <kbd>Enter</kbd>."],
            ["Skriv som du vill att läsaren ska se det. Namnen från Business Central kan du behålla eller ändra.", "Write it the way you want the reader to see it. You can keep or change the names from Business Central."],
            ["Spara med <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. Ändringen sparas automatiskt.", "Save with <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. The change is saved automatically."]
          ]), p("Vill du tillbaka till den skrivna texten väljer du <b>Återställ text</b> i stegets meny <b>⋯</b>.", "To go back to the generated text, choose <b>Reset text</b> in the step's <b>⋯</b> menu.")),
          fig("granska-text", `<div class="xp"><div class="xp-body">
            <div class="xstep sel"><span class="n">4</span><div class="tx"><span class="xf"><i>${t("Ange antalet i <b>Antal</b>, till exempel 5.", "Enter the number in <b>Quantity</b>, for example 5.")}</i></span>${t("Ctrl+Enter sparar", "Ctrl+Enter saves", "small")}</div><span class="ximg"></span></div>
            <div class="xs ok">${t("Ändringen sparas automatiskt.", "The change is saved automatically.")}</div></div></div>`,
            "Texten redigeras direkt i steget och sparas automatiskt.", "The text is edited right in the step and saved automatically."))
      },
      { id: "struktur", title: ["Ändra strukturen", "Change the structure"], body:
        txt(p("Markera ett eller flera steg (<kbd>Ctrl</kbd> för flera, <kbd>Shift</kbd> för ett intervall) och använd verktygsfältet:",
          "Select one or more steps (<kbd>Ctrl</kbd> for several, <kbd>Shift</kbd> for a range) and use the toolbar:")) +
        `<div class="tips">
          <div>${t("Slå samman", "Merge", "h3")}${p("Gör två steg som hör ihop till ett, till exempel två fält som fylls i efter varandra.", "Turns two steps that belong together into one, for example two fields filled in one after the other.")}</div>
          <div>${t("Dela", "Split", "h3")}${p("Placera markören i texten och välj Dela vid markören, så blir det två steg.", "Place the cursor in the text and choose Split at cursor, and it becomes two steps.")}</div>
          <div>${t("Flytta", "Move", "h3")}${p("Dra steget dit det ska, eller använd Flytta upp och Flytta ned.", "Drag the step to where it belongs, or use Move up and Move down.")}</div>
          <div>${t("Lägg till steg", "Add step", "h3")}${p("Lägg till ett informationssteg med text du skriver själv, till exempel något som görs utanför Business Central.", "Add an information step with text you write yourself, for example something done outside Business Central.")}</div>
          <div>${t("Dölj", "Hide", "h3")}${p("Välj <b>Dölj</b> på ett steg som inte ska synas i dokumentet. Välj Ångra om du ändrar dig.", "Choose <b>Hide</b> on a step that should not show in the document. Choose Undo if you change your mind.")}</div>
          <div>${t("Ångra", "Undo", "h3")}${p("Ångra och Gör om fungerar för alla ändringar. Återställ struktur tar tillbaka stegen som de skrevs från inspelningen.", "Undo and Redo work for every change. Reset structure brings back the steps as they were written from the recording.")}</div>
        </div>`
      },
      { id: "bild", title: ["Byt och markera bilder", "Change and mark up images"], body:
        duo(txt(
          p("Varje steg har en skärmbild. Du kan byta den och rita på den utan att originalet ändras.", "Every step has a screenshot. You can change it and draw on it without changing the original."),
          steps([
            ["<b>Byt bild</b> under skärmbilden: välj bland skärmbilderna i inspelningen och sedan <span class=\"ui\">Använd vald bild</span>. Med <span class=\"ui\">Ta ny skärmbild</span> tas en bild från Business Central-fliken du senast använde.", "<b>Change image</b> under the screenshot: choose from the screenshots in the recording, then <span class=\"ui\">Use selected screenshot</span>. <span class=\"ui\">Capture new screenshot</span> takes an image from the Business Central tab you used last."],
            ["<b>Redigera bild:</b> välj <span class=\"ui\">Rektangel</span> eller <span class=\"ui\">Pil</span> och dra på bilden. Markera en ram för att flytta den, eller tryck <kbd>Delete</kbd> för att ta bort den.", "<b>Edit image:</b> choose <span class=\"ui\">Rectangle</span> or <span class=\"ui\">Arrow</span> and drag on the image. Select a frame to move it, or press <kbd>Delete</kbd> to remove it."],
            ["<b>Zoom i dokumentet:</b> välj <span class=\"ui\">Hela bilden</span> eller <span class=\"ui\">Eget utsnitt</span> och dra runt den del som ska synas.", "<b>Zoom in the document:</b> choose <span class=\"ui\">Whole image</span> or <span class=\"ui\">Own selection</span> and drag around the part that should show."]
          ])),
          fig("granska-bild", `<div class="xp"><div class="xp-top">${t("Redigera bild", "Edit image", "b")}<span class="sp"></span>${t("Klar", "Done", "span", 'class="xb pri"')}</div>
            <div class="xp-bar">${t("Rektangel", "Rectangle", "span", 'class="xb on pin" data-pin="1"')}${t("Pil", "Arrow", "span", 'class="xb"')}${t("Hela bilden", "Whole image", "span", 'class="xb"')}${t("Eget utsnitt", "Own selection", "span", 'class="xb"')}</div>
            <div class="xp-body"><div class="ximg big"><span class="fld" style="left:8%;top:44px;width:30%"></span><span class="fld" style="left:52%;top:44px;width:30%"></span><span class="fld" style="left:8%;top:68px;width:30%"></span><span class="box" style="left:49%;top:36px;width:36%;height:22px"></span><span class="arw" style="left:30%;top:104px;width:20%;transform:rotate(-38deg)"></span><span class="crop pin" data-pin="2" style="left:4%;top:24px;width:88%;height:96px"></span></div>
            ${t("Markera viktiga områden utan att ändra originalbilden.", "Highlight important areas without changing the original image.", "p", 'style="font-size:11px;color:#526273"')}</div></div>`,
            "En röd ram och en pil (1). Den streckade rutan (2) är delen som visas i dokumentet.", "A red frame and an arrow (1). The dashed box (2) is the part shown in the document."))
      },
      { id: "resultat", title: ["Förväntat resultat", "Expected result"], body:
        txt(p("Under <b>Förväntat resultat</b> beskriver du vad som ska vara uppnått när processen är klar, till exempel <em>Inköpsordern har status Släppt</em>. Texten hamnar i dokumentet och används när dokumentet blir ett test.",
          "Under <b>Expected result</b> you describe what should be achieved when the process is done, for example <em>The purchase order has the status Released</em>. The text goes into the document and is used when the document becomes a test."),
          p("Lämnar du fältet tomt används standardtexten från dokumentmallen.", "If you leave it empty, the default text from the document template is used."))
      },
      { id: "klart", title: ["När dokumentet är klart", "When the document is done"], body:
        txt(p("Från granskningens verktygsfält går du direkt vidare:", "From the review toolbar you go straight on:"),
          steps([
            ["<span class=\"ui\">Exportera Word</span> skapar Word-filen. Pilen bredvid visar även PDF, <a href=\"guide-interaktiv.html\">interaktiv guide och lathund</a>. Knappen minns det du valde senast. Se <a href=\"guide-word.html\">Word, PDF och dokumentspråk</a>.", "<span class=\"ui\">Export Word</span> creates the Word file. The arrow beside it also shows PDF, <a href=\"guide-interaktiv.html\">interactive guide and quick card</a>. The button remembers what you chose last. See <a href=\"guide-word.html\">Word, PDF and document language</a>."],
            ["<span class=\"ui\">Dela länk</span> lägger dokumentet i din OneDrive. Se <a href=\"guide-dela.html\">Dela ett dokument</a>.", "<span class=\"ui\">Share link</span> puts the document in your OneDrive. See <a href=\"guide-dela.html\">Share a document</a>."],
            ["<span class=\"ui\">Starta guidning</span> under <span class=\"ui\">Fler åtgärder</span> guidar en kollega genom processen i Business Central. Se <a href=\"guide-visa-mig.html\">Guidning i Business Central</a>.", "<span class=\"ui\">Start walkthrough</span> under <span class=\"ui\">More actions</span> guides a colleague through the process in Business Central. See <a href=\"guide-visa-mig.html\">Walkthrough in Business Central</a>."]
          ]))
      }
    ],
    tips: [
      ["Granska direkt", "Review right away", "Det går fortast medan du minns vad du gjorde. Panelens Granska dokumentet tar dig dit.", "It is quickest while you remember what you did. The panel's Review the document takes you there."],
      ["Skriv för läsaren", "Write for the reader", "Lägg till ett informationssteg där läsaren behöver veta varför, inte bara hur.", "Add an information step where the reader needs to know why, not just how."],
      ["En markering per bild", "One mark per image", "En ram eller pil som pekar på rätt fält säger mer än flera.", "One frame or arrow pointing at the right field says more than several."]
    ],
    faq: [
      { q: ["Automatisk sparning misslyckades", "Automatic save failed"], says: ["Granskningen visar: ”Automatisk sparning misslyckades. Försök spara igen.”", "The review shows: “Automatic save failed. Try saving again.”"],
        a: ["Dina ändringar finns kvar i granskningen. Välj Spara för att försöka igen. Stäng inte fliken förrän det står att ändringen är sparad.", "Your changes are still in the review. Choose Save to try again. Do not close the tab until it says the change is saved."] },
      { q: ["Det står att det finns en förbättrad tolkning", "It says there is an improved interpretation"],
        a: ["En nyare version av BC Process Studio kan läsa inspelningen bättre. Välj Visa förbättringar för att se vad som ändras innan något ändras, eller Inte nu. Text du har skrivit själv skrivs inte över utan att du ser det.", "A newer version of BC Process Studio can read the recording better. Choose Show improvements to see what changes before anything changes, or Not now. Text you wrote yourself is not overwritten without you seeing it."] },
      { q: ["Bilden går inte att byta", "The image cannot be changed"], says: ["Granskningen visar: ”Skärmbilden har annoteringar. Ta bort eller byt annoteringarna först.”", "The review shows: “This screenshot has annotations. Remove or replace them first.”"],
        a: ["Ramar och pilar hör till bilden de ritades på. Ta bort dem under Redigera bild, byt bild och rita dem igen på den nya bilden.", "Frames and arrows belong to the image they were drawn on. Remove them under Edit image, change the image and draw them again on the new one."] },
      { q: ["Jag ändrade för mycket", "I changed too much"],
        a: ["Ångra tar tillbaka ändringar en i taget. Originalinspelningen ändras aldrig, så Återställ struktur kan alltid ge dig stegen som de skrevs från början.", "Undo takes changes back one at a time. The original recording never changes, so Reset structure can always give you the steps as they were first written."] }
    ],
    next: [
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Hämta dokumentet som Word-fil eller PDF på det språk du väljer.", "Download the document as a Word file or PDF in the language you choose."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Ge dokumenten er logotyp, färg och sidfot.", "Give the documents your logo, colour and footer."],
      ["guide-visa-mig.html", "Guidning i Business Central", "Walkthrough in Business Central", "Låt dokumentet guida en kollega i Business Central.", "Let the document guide a colleague in Business Central."]
    ]
  };
};
