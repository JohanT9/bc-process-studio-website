// Interaktiv guide och lathund. Etiketter från export.guide*, export.card* i src/ui/i18n.js och
// src/exporters/guide/guide-texts.js, beteende enligt docs/INTERACTIVE_GUIDE.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const tile = (n, sv, en) => `<div style="border:1px solid #dbe3ea;border-radius:7px;padding:7px;display:grid;gap:6px;align-content:start;font-size:10.5px"><span><b style="color:#008489">${n}</b> ${t(sv, en)}</span><span class="ximg" style="height:44px"><span class="box" style="left:${12 + n * 9}%;top:16px;width:34%;height:14px"></span></span></div>`;
  return {
    file: "guide-interaktiv.html", cat: "doc",
    title: ["Interaktiv guide och lathund", "Interactive guide and quick card"],
    desc: ["Guide: gör ett dokument från BC Process Studio till en interaktiv guide att klicka och öva i, eller en lathund på en A4-sida.",
      "Guide: turn a BC Process Studio document into an interactive guide to click through and practise in, or a quick card on one A4 page."],
    lead: ["Samma dokument kan bli två saker till: en guide som kollegan klickar sig igenom och övar i, och en lathund att skriva ut och ha bredvid skärmen.",
      "The same document can become two more things: a guide a colleague clicks through and practises in, and a quick card to print and keep beside the screen."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För den som lär upp kollegor", "For whoever trains colleagues"],
    need: ["Kräver: ett sparat dokument", "Requires: a saved document"],
    sections: [
      { id: "exportera", title: ["Välj vad du vill skapa", "Choose what to make"], body:
        duo(txt(steps([
            ["Öppna dokumentet i granskningen eller dokumentvyn. Välj pilen bredvid exportknappen.", "Open the document in the review or the document view. Choose the arrow beside the export button."],
            ["Välj <span class=\"ui\">Interaktiv guide</span> eller <span class=\"ui\">Lathund</span>.", "Choose <span class=\"ui\">Interactive guide</span> or <span class=\"ui\">Quick card</span>."],
            ["Filen hamnar bland webbläsarens nedladdningar.", "The file goes to the browser's downloads."]
          ]),
          p("I Dokumentbiblioteket finns <span class=\"ui\">Exportera guide</span> och <span class=\"ui\">Exportera lathund</span> i dokumentets meny <b>⋯</b>. Du kan också markera flera dokument och exportera alla på en gång.",
            "In the Document Library, <span class=\"ui\">Export guide</span> and <span class=\"ui\">Export quick card</span> are in the document's <b>⋯</b> menu. You can also select several documents and export them all at once.")),
          fig("interaktiv-meny", `<div class="xp"><div class="xp-top"><span class="sp"></span>${t("Exportera Word", "Export Word", "span", 'class="xb pri"')}<span class="xb pri">▾</span></div>
            <div class="xp-body"><div class="xm" style="width:250px"><span>Word</span><span>PDF</span>${t("Interaktiv guide", "Interactive guide", "span", 'class="on"')}${t("Lathund", "Quick card")}${t("Dela länk", "Share link")}</div></div></div>`,
            "Pilen visar alla sätt att exportera. Knappen minns det du valde senast.", "The arrow shows every way to export. The button remembers what you chose last."))
      },
      { id: "guiden", title: ["Klicka sig igenom guiden", "Click through the guide"], body:
        duo(txt(p("Guiden är en enda fil som öppnas i vilken webbläsare som helst. Läsaren behöver varken BC Process Studio, licens eller internet.",
            "The guide is a single file that opens in any browser. The reader needs no BC Process Studio, license or internet connection."),
          steps([
            ["<span class=\"ui\">Nästa</span> visar steg för steg, och skärmbilden zoomar in på rätt ställe.", "<span class=\"ui\">Next</span> shows it step by step, and the screenshot zooms in on the right place."],
            ["<span class=\"ui\">Spela upp</span> visar stegen som en film.", "<span class=\"ui\">Play</span> shows the steps like a film."],
            ["<span class=\"ui\">Kopiera</span> tar med värdet som ska skrivas till Business Central.", "<span class=\"ui\">Copy</span> takes the value to type along to Business Central."],
            ["<span class=\"ui\">Språk</span> byter mellan de åtta dokumentspråken. Guiden öppnas på läsarens eget språk. Text du har skrivit själv översätts inte.", "<span class=\"ui\">Language</span> switches between the eight document languages. The guide opens in the reader's own language. Text you wrote yourself is not translated."]
          ])),
          fig("interaktiv-steg", `<div class="xp"><div class="xp-body" style="grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);align-items:stretch">
            <div style="display:grid;gap:9px;align-content:start">${t("Steg 3 av 7", "Step 3 of 7", "small")}<b style="font-size:13px">${t("Ange 10000 i Leverantörsnr.", "Enter 10000 in Vendor No.")}</b>${t("Kopiera", "Copy", "span", 'class="xb" style="justify-self:start"')}<div class="xbtns" style="justify-content:flex-start">${t("Bakåt", "Back", "span", 'class="xb"')}${t("Nästa", "Next", "span", 'class="xb pri"')}</div>${t("Öva själv", "Practice", "span", 'class="xb" style="justify-self:start"')}</div>
            <div class="ximg big"><span class="box" style="left:22%;top:62px;width:52%;height:28px"></span></div></div></div>`,
            "Stegets text till vänster, skärmbilden med rätt fält inramat till höger.", "The step's text on the left, the screenshot with the right field outlined on the right."))
      },
      { id: "ova", title: ["Öva själv", "Practice"], body:
        txt(p("Under <span class=\"ui\">Öva själv</span> gör läsaren stegen i bilderna: klickar på rätt ställe och skriver värdet. Efter två missar visar guiden var det är. I slutet står hur många steg som gick utan hjälp, och vilka som är värda att titta på igen.",
          "Under <span class=\"ui\">Practice</span> the reader does the steps in the pictures: clicks the right place and types the value. After two misses the guide shows where it is. At the end it says how many steps went without help, and which are worth another look.")) +
        note("Övningen sker i skärmbilderna. Inget ändras i Business Central, så nya kollegor kan öva hur många gånger de vill.", "The practice happens in the screenshots. Nothing changes in Business Central, so new colleagues can practise as often as they like.")
      },
      { id: "lathund", title: ["Lathund på en sida", "Quick card on one page"], body:
        duo(txt(p("Lathunden är en PDF att skriva ut. Stegen är numrerade rutor, var och en med den del av skärmbilden som visar rätt fält eller knapp.",
            "The quick card is a PDF to print. The steps are numbered tiles, each with the part of the screenshot that shows the right field or button."),
          p("Upp till tolv steg får plats på en A4-sida. Längre processer fortsätter på nästa sida. Har du skrivit ett förväntat resultat står det sist, under <b>Klart när</b>. Anteckningar tas inte med.",
            "Up to twelve steps fit on one A4 page. Longer processes go on to the next page. If you wrote an expected result, it comes last, under <b>Done when</b>. Notes are left out.")),
          fig("interaktiv-lathund", `<div class="doc"><div class="hd"><span class="logo"></span>${t("Lathund för Business Central", "Quick card for Business Central")}</div>${t("Skapa och släppa inköpsorder", "Create and release a purchase order", "h5")}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${tile(1, "Välj <b>Ny</b>.", "Choose <b>New</b>.")}${tile(2, "Ange <b>10000</b> i <b>Leverantörsnr</b>.", "Enter <b>10000</b> in <b>Vendor No.</b>")}${tile(3, "Ange <b>5</b> i <b>Antal</b>.", "Enter <b>5</b> in <b>Quantity</b>.")}${tile(4, "Välj <b>Släpp</b>.", "Choose <b>Release</b>.")}</div></div>`,
            "Upp till sex steg i två kolumner, upp till tolv i tre.", "Up to six steps in two columns, up to twelve in three."))
      },
      { id: "utseende", title: ["Utseende och licens", "Look and license"], body:
        txt(p("Guiden och lathunden får färgen och logotypen från er dokumentmall. Det du har ritat på skärmbilderna följer med, och har du valt en del av en bild finns bara den delen i filen.",
          "The guide and the quick card get the colour and logo from your document template. What you drew on the screenshots comes along, and if you chose a part of a picture, only that part is in the file.")) +
        note("Under provperioden får guiden och lathunden vattenstämpel, precis som PDF-filen. <a href=\"guide-word.html#provperiod\">Läs mer</a>.", "During the trial the guide and the quick card have a watermark, as the PDF does. <a href=\"guide-word.html#provperiod\">Read more</a>.")
      }
    ],
    faq: [
      { q: ["Guiden kom inte fram i mejlet", "The guide did not arrive by email"],
        a: ["En del e-postsystem stoppar HTML-filer. Lägg filen i Teams eller OneDrive och be läsaren ladda ned den och öppna den i webbläsaren.", "Some email systems stop HTML files. Put the file in Teams or OneDrive and ask the reader to download it and open it in the browser."] },
      { q: ["Ett språk saknas i guiden", "A language is missing in the guide"],
        a: ["Har du skrivit om mer än hälften av stegen själv kan de inte skrivas på andra språk, och de språken utelämnas.", "If you rewrote more than half of the steps yourself, they cannot be written in other languages, and those languages are left out."] },
      { q: ["Är det samma sak som guidningen i Business Central?", "Is it the same as the walkthrough in Business Central?"],
        a: ["Nej. <a href=\"guide-visa-mig.html\">Guidningen</a> visar vägen inne i Business Central och kräver BC Process Studio. Den interaktiva guiden är en fristående fil med skärmbilder som vem som helst kan öppna.", "No. The <a href=\"guide-visa-mig.html\">walkthrough</a> shows the way inside Business Central and needs BC Process Studio. The interactive guide is a separate file with screenshots that anyone can open."] }
    ],
    next: [
      ["guide-handbok.html", "Handbok, guide eller lathund?", "Handbook, guide or quick card?", "Välj rätt format, och samla flera processer i en handbok.", "Choose the right format, and gather several processes in a handbook."],
      ["guide-visa-mig.html", "Guidning i Business Central", "Walkthrough in Business Central", "Låt dokumentet visa vägen inne i Business Central.", "Let the document show the way inside Business Central."],
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Dokumentet att redigera, läsa och skriva ut.", "The document to edit, read and print."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Ge guiden och lathunden ert utseende.", "Give the guide and quick card your look."]
    ]
  };
};
