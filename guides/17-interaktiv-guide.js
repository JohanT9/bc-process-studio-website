// Interaktiv guide och lathund. Etiketter från export.guide*, export.card* i src/ui/i18n.js och
// src/exporters/guide/guide-texts.js, beteende enligt docs/INTERACTIVE_GUIDE.md.
module.exports = h => {
  const { p, steps, note, txt, duo, fig, older } = h;
  return {
    file: "guide-interaktiv.html", cat: "doc",
    seo: ["Interaktiv guide och lathund för Business Central", "Interactive guides and quick cards for Business Central"],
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
            ["Öppna dokumentets steg <span class=\"ui\">Dela</span>. Från biblioteket gör du det med <span class=\"ui\">Exportera och dela…</span> i dokumentets meny <b>⋯</b>." + older(" I version 5.1.0 och äldre väljer du i stället pilen bredvid exportknappen.") + "", "Open the document's step <span class=\"ui\">Share</span>. From the library, choose <span class=\"ui\">Export and share…</span> in the document's <b>⋯</b> menu." + older(" In version 5.1.0 and earlier, choose the arrow beside the export button instead.") + ""],
            ["Välj <span class=\"ui\">Interaktiv guide</span> eller <span class=\"ui\">Lathund</span> bredvid dokumentet.", "Choose <span class=\"ui\">Interactive guide</span> or <span class=\"ui\">Quick card</span> beside the document."],
            ["Filen hamnar bland webbläsarens nedladdningar.", "The file goes to the browser's downloads."]
          ]),
          p("Vill du göra det för flera dokument markerar du dem i Dokumentbiblioteket och exporterar alla på en gång.",
            "To do it for several documents, select them in the Document Library and export them all at once.")),
          fig("interaktiv-meny",
            "Alla sätt att dela dokumentet, i den ordning du gör det.", "Every way to share the document, in the order you do it."))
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
          fig("interaktiv-steg",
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
          fig("interaktiv-lathund",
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
      ["guide-utbildning-skapa.html", "Skapa en utbildning och följ hur det går", "Create a training and follow the progress", "Samla flera processer för en roll och se hur långt alla har kommit.", "Gather several processes for a role and see how far everyone has come."],
      ["guide-handbok.html", "Handbok, guide eller lathund?", "Handbook, guide or quick card?", "Välj rätt format, och samla flera processer i en handbok.", "Choose the right format, and gather several processes in a handbook."],
      ["guide-visa-mig.html", "Guidning i Business Central", "Walkthrough in Business Central", "Låt dokumentet visa vägen inne i Business Central.", "Let the document show the way inside Business Central."],
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Dokumentet att redigera, läsa och skriva ut.", "The document to edit, read and print."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Ge guiden och lathunden ert utseende.", "Give the guide and quick card your look."]
    ]
  };
};
