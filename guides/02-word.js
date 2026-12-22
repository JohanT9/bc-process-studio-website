// Word, PDF och dokumentspråk. Etiketter från granskningen, biblioteket, pdf.* och languageSwitch.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-word.html", cat: "doc",
    title: ["Word, PDF och dokumentspråk", "Word, PDF and document language"],
    desc: ["Guide: hämta ett dokument från BC Process Studio som Word-fil eller PDF och byt dokumentets språk med Business Centrals egna namn.",
      "Guide: download a BC Process Studio document as a Word file or PDF and change the document's language with Business Central's own names."],
    lead: ["Ett dokument blir en Word-fil eller en PDF med steg, skärmbilder och markeringar, i er egen mall. Samma dokument kan skrivas om på ett annat språk, med de namn Business Central själv använder på det språket.",
      "A document becomes a Word file or a PDF with steps, screenshots and highlights, in your own template. The same document can be rewritten in another language, with the names Business Central itself uses in that language."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För alla som delar dokument", "For everyone who shares documents"],
    need: ["Kräver: ett sparat dokument", "Requires: a saved document"],
    sections: [
      { id: "hamta", title: ["Hämta Word-filen", "Download the Word file"], body:
        duo(txt(p("Word-filen kan hämtas från tre ställen. Alla ger samma fil:", "The Word file can be downloaded from three places. All give the same file:"),
          steps([
            ["I inspelningspanelen direkt efter inspelningen: <span class=\"ui\">Hämta Word-fil</span>.", "In the recording panel right after recording: <span class=\"ui\">Download Word file</span>."],
            ["I granskningen och dokumentvyn: exportknappen. Den skapar det format du valde senast; pilen bredvid visar alla, bland annat Word.", "In the review and the document view: the export button. It makes the format you chose last; the arrow beside it shows them all, Word among them."],
            ["I Dokumentbiblioteket: dokumentets meny <b>⋯</b> och <span class=\"ui\">Exportera Word</span>. Markerar du flera dokument blir det en Word-fil per dokument.", "In the Document Library: the document's <b>⋯</b> menu and <span class=\"ui\">Export Word</span>. If you select several documents, you get one Word file per document."]
          ])),
          fig("word-dokument", `<div class="doc"><div class="hd"><span class="logo"></span>${t("Skapa och släppa inköpsorder · Sida 2", "Create and release a purchase order · Page 2")}</div>
            ${t("Arbetsgång", "Workflow", "h6")}
            <div class="st"><b>1</b>${t("Öppna listan <strong>Inköpsorder</strong>.", "Open the <strong>Purchase Orders</strong> list.")}</div>
            <div class="st"><b>2</b>${t("Välj <strong>Ny</strong>.", "Choose <strong>New</strong>.")}</div>
            <div class="ximg big" style="height:96px"><span class="box" style="left:50%;top:22px;width:34%;height:16px"></span></div>
            <div class="st"><b>3</b>${t("Ange <strong>10000</strong> i <strong>Leverantörsnr</strong>.", "Enter <strong>10000</strong> in <strong>Vendor No.</strong>")}</div>
            <div class="ft">${t("Skapad med BC Process Studio", "Made with BC Process Studio")}<span>2</span></div></div>`,
            "Word-filen har stegen, skärmbilderna och markeringarna från granskningen.", "The Word file has the steps, screenshots and highlights from the review.")) +
        note("Dokumentet öppnar med titel, syfte och uppgifter, och stegen börjar på första sidan. Text och skärmbild står bredvid varandra; en bild av hela fönstret ligger under texten i full bredd. Ett dokument du exporterat tidigare får den här layouten nästa gång du exporterar det. Mallarna Minimal och Corporate har kvar försättsbladet.", "The document opens with its title, purpose and details, and the steps start on the first page. Text and screenshot are side by side; a picture of the whole window goes below the text at full width. A document you exported earlier gets this layout the next time you export it. The Minimal and Corporate templates keep their cover page.")
      },
      { id: "pdf", title: ["Exportera som PDF", "Export as PDF"], body:
        txt(p("Välj <span class=\"ui\">Exportera PDF</span> när dokumentet ska läsas eller skrivas ut snarare än redigeras. Valet finns under pilen bredvid exportknappen i granskningen och dokumentvyn, i dokumentets meny <b>⋯</b> i biblioteket och när du har markerat flera dokument.",
          "Choose <span class=\"ui\">Export PDF</span> when the document is to be read or printed rather than edited. It is under the arrow beside the export button in the review and the document view, in the document's <b>⋯</b> menu in the library, and when you have selected several documents."),
          p("PDF-filen är samma dokument som Word-filen, med er mall. Rubriker och steg blir bokmärken i PDF-läsaren, och en innehållsförteckning länkar till sina sidor. Filen skapas i webbläsaren och skickas ingenstans.",
          "The PDF is the same document as the Word file, with your template. Headings and steps become bookmarks in the PDF reader, and a table of contents links to its pages. The file is made in the browser and is not sent anywhere."))
      },
      { id: "provperiod", title: ["Under provperioden", "During the trial"], body:
        `<div class="tips">
          <div>${t("Under provperioden", "During the trial", "h3")}${p("Dina dokument exporteras som PDF, interaktiv guide eller lathund med vattenstämpel.", "Your documents are exported as PDF, interactive guide or quick card with a watermark.")}</div>
          <div>${t("Med en licens", "With a license", "h3")}${p("Du får Word-filen, Dela länk och PDF utan vattenstämpel. Det gäller även med en konsultlicens, hos alla kunder.", "You get the Word file, Share link and PDF without a watermark. The same goes for a consultant license, at every customer.")}</div>
          <div>${t("Se Word-filen redan nu", "See the Word file now", "h3")}${p("Exempeldokumenten kan alltid exporteras till Word, så du ser hur filen blir innan du köper.", "The example documents can always be exported to Word, so you see what the file looks like before you buy.")}</div>
        </div>` +
        note("Det är licensen för den Business Central-tenant där dokumentet spelades in som räknas. När provperioden är slut kan du fortfarande exportera dokumenten som PDF med vattenstämpel.", "The license that counts is the one for the Business Central tenant the document was recorded in. When the trial is over you can still export the documents as PDF with a watermark.")
      },
      { id: "nedladdning", title: ["Var hamnar filen?", "Where does the file go?"], body:
        txt(p("Filen lämnas till webbläsarens nedladdningar. Panelen visar först <em>Skapar Word-filen…</em>, sedan att filen hämtas, och till sist namnet på filen när den är sparad. Välj <span class=\"ui\">Visa i mappen</span> för att öppna den.",
          "The file is handed to the browser's downloads. The panel first shows <em>Creating the Word file…</em>, then that the file is downloading, and finally the file's name when it is saved. Choose <span class=\"ui\">Show in folder</span> to open it."),
          p("Ändrar du dokumentet efteråt hämtar du bara filen igen. Dina ändringar kommer med.", "If you change the document afterwards, just download the file again. Your changes come along.")) +
        note("Word kan fråga om fälten ska uppdateras när filen öppnas. Svara Ja, så fylls innehållsförteckningen i.", "Word may ask whether to update the fields when the file opens. Answer Yes, and the table of contents is filled in.")
      },
      { id: "sprak", title: ["Byt dokumentets språk", "Change the document's language"], body:
        duo(txt(
          p("Dokumentspråket är dokumentets eget språk. Det kan vara ett annat än språket i BC Process Studio, så att du kan arbeta på svenska och skriva dokument på engelska.",
            "The document language is the document's own language. It can differ from the language of BC Process Studio, so you can work in Swedish and write documents in English."),
          steps([
            ["Öppna dokumentet i granskningen.", "Open the document in the review."],
            ["Välj språk under <span class=\"ui\">Dokumentspråk</span>.", "Choose a language under <span class=\"ui\">Document language</span>."],
            ["Stegen skrivs om. Fält, åtgärder och sidor får de namn Business Central visar på det språket. <span class=\"ui\">Ångra</span> tar tillbaka det.", "The steps are rewritten. Fields, actions and pages get the names Business Central shows in that language. <span class=\"ui\">Undo</span> takes it back."]
          ])),
          fig("word-sprak", `<div class="xp"><div class="xp-body">
            <span class="xf">${t("Dokumentspråk", "Document language")}<i>English (United States) ▾</i></span>
            <div class="xs ok">${t("Dokumentspråk: English (United States). Stegen har skrivits om. Text du har skrivit själv är oförändrad.", "Document language: English (United States). The steps have been rewritten. Text you wrote yourself is unchanged.")}<u style="margin-left:auto">${t("Ångra", "Undo")}</u></div>
            <div class="xstep"><span class="n">3</span><div class="tx">${t("Enter <b>10000</b> in <b>Vendor No.</b>", "Enter <b>10000</b> in <b>Vendor No.</b>")}</div><span class="ximg"></span></div>
            <div class="xstep"><span class="n">4</span><div class="tx">${t("Enter <b>5</b> in <b>Quantity</b>.", "Enter <b>5</b> in <b>Quantity</b>.")}</div><span class="ximg"></span></div></div></div>`,
            "Efter bytet heter fälten som i den engelska Business Central-klienten.", "After the switch, the fields are named as in the English Business Central client."))
      },
      { id: "vad-andras", title: ["Vad ändras, och vad ändras inte?", "What changes, and what does not?"], body:
        `<div class="tips">
          <div>${t("Ändras", "Changes", "h3")}${p("Stegens text, sidornas, fältens och åtgärdernas namn, och dokumentets rubriker.", "The steps' text, the names of pages, fields and actions, and the document's headings.")}</div>
          <div>${t("Ändras inte", "Does not change", "h3")}${p("Text du har skrivit själv, värden du skrev in i Business Central och skärmbilderna. Skärmbilderna visar Business Central som det såg ut när du spelade in.", "Text you wrote yourself, values you entered in Business Central and the screenshots. The screenshots show Business Central as it looked when you recorded.")}</div>
          <div>${t("Språk", "Languages", "h3")}${p("Svenska, engelska, franska, tyska, spanska, danska, finska och norska (bokmål).", "Swedish, English, French, German, Spanish, Danish, Finnish and Norwegian (Bokmål).")}</div>
        </div>`
      },
      { id: "standard", title: ["Språk för nya dokument", "Language for new documents"], body:
        txt(p("Under <b>Inställningar</b> väljer du vilket dokumentspråk nya dokument får. Du kan också välja språket när du sparar en inspelning.",
          "Under <b>Settings</b> you choose the document language new documents get. You can also choose the language when you save a recording."))
      }
    ],
    faq: [
      { q: ["Exportera Word visar ett lås", "Export Word shows a lock"], says: ["BC Process Studio visar: ”Word ingår i licensen”", "BC Process Studio shows: “Word is included in the license”"],
        a: ["Tenanten där dokumentet spelades in har provperiod eller saknar licens, eller så är du inte inloggad. Har ni en licens väljer du Logga in med Microsoft i rutan, så skapas Word-filen direkt. Annars väljer du Exportera PDF.", "The tenant the document was recorded in is on a trial or has no license, or you are not signed in. If you have a license, choose Sign in with Microsoft in the box and the Word file is made right away. Otherwise choose Export PDF."] },
      { q: ["Några namn stannade på det gamla språket", "Some names stayed in the old language"], says: ["Granskningen visar: ”I 2 steg visas Business Central-namnen som de spelades in.”", "The review shows: “In 2 steps the Business Central names are shown as they were recorded.”"],
        a: ["BC Process Studio hittade inte Business Centrals namn på det nya språket för de stegen. Om dokumentet skapades med en äldre version kan Regenerera från inspelning under Fler åtgärder hjälpa. Annars kan du skriva om stegen själv.", "BC Process Studio did not find Business Central's name in the new language for those steps. If the document was made with an older version, Regenerate from recording under More actions can help. Otherwise you can rewrite the steps yourself."] },
      { q: ["Word-filen skapades inte", "The Word file was not created"], says: ["Panelen visar: ”Word-filen kunde inte skapas: …”", "The panel shows: “The Word file could not be created: …”"],
        a: ["Dokumentet är oförändrat. Försök igen. Fortsätter det, öppna dokumentet i granskningen och exportera därifrån.", "The document is unchanged. Try again. If it keeps happening, open the document in the review and export from there."] },
      { q: ["Hämtningen avbröts", "The download stopped"],
        a: ["Webbläsaren sparade ingen fil. Välj Hämta igen. Kontrollera att webbläsaren får spara filer i mappen för nedladdningar.", "The browser saved no file. Choose Download again. Check that the browser is allowed to save files in the downloads folder."] }
    ],
    next: [
      ["guide-interaktiv.html", "Interaktiv guide och lathund", "Interactive guide and quick card", "Gör dokumentet till en guide att öva i eller en sida att skriva ut.", "Turn the document into a guide to practise in or a page to print."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Bestäm hur Word-filen ser ut.", "Decide how the Word file looks."],
      ["guide-dela.html", "Dela ett dokument", "Share a document", "Skicka en länk i stället för en fil.", "Send a link instead of a file."],
      ["guide-sprak.html", "Språk och inställningar", "Language and settings", "Tilläggets språk och dokumentens språk.", "The extension's language and the documents' language."]
    ]
  };
};
