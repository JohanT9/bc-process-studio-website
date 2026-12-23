// Handbok, guide och lathund. Etiketter från export.*, handbook.* i src/ui/i18n.js, beteende enligt
// docs/DOCUMENT_HANDBOOK.md. Kommer med versionen efter 5.0.4.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-handbok.html", cat: "doc",
    title: ["Handbok, guide eller lathund?", "Handbook, guide or quick card?"],
    desc: ["Guide: välj rätt format för dina processer i Business Central, och samla flera processer i en handbok med innehållsförteckning.",
      "Guide: choose the right format for your Business Central processes, and gather several processes in a handbook with a table of contents."],
    lead: ["Samma inspelning kan bli en handbok, en interaktiv guide eller en lathund. Välj efter vad läsaren ska göra med den.",
      "The same recording can become a handbook, an interactive guide or a quick card. Choose by what the reader is going to do with it."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För den som dokumenterar och lär upp", "For whoever documents and trains"],
    need: ["Kräver: granskade dokument i biblioteket", "Requires: reviewed documents in the library"],
    soon: ["Processhandboken, den interaktiva guiden och lathunden kommer med nästa version av BC Process Studio. Word och PDF finns redan i version 5.0.4.",
      "The process handbook, the interactive guide and the quick card come with the next version of BC Process Studio. Word and PDF are already in version 5.0.4."],
    sections: [
      { id: "valj", title: ["Vilken ska du välja?", "Which one should you choose?"], body:
        `<div class="tips">
          <div>${t("Handbok", "Handbook", "h3")}${p("Flera processer i samma fil, till exempel allt som inköp gör. För den som vill läsa, slå upp eller lämna över dokumentation.", "Several processes in one file, for example everything purchasing does. For someone who wants to read, look things up or hand over documentation.")}</div>
          <div>${t("Interaktiv guide", "Interactive guide", "h3")}${p("En fil att klicka sig igenom och öva i. För den som ska lära sig något nytt.", "A file to click through and practise in. For someone learning something new.")}</div>
          <div>${t("Lathund", "Quick card", "h3")}${p("En sida att skriva ut, med en bild till varje steg. För den som kan arbetet men behöver ett stöd bredvid skärmen.", "A page to print, with a picture for each step. For someone who knows the work but needs support beside the screen.")}</div>
          <div>${t("Word eller PDF", "Word or PDF", "h3")}${p("En enda process. Word för att redigera vidare, PDF för att läsa och skriva ut.", "A single process. Word to keep editing, PDF to read and print.")}</div>
        </div>` +
        note("Du behöver inte välja bara en. Ge en ny kollega den interaktiva guiden första veckan och lathunden sedan. Alla görs av samma dokument.", "You do not have to choose just one. Give a new colleague the interactive guide the first week and the quick card after that. All are made from the same document.")
      },
      { id: "handbok", title: ["Skapa en handbok", "Create a handbook"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Välj flera</span> i biblioteket och markera processerna.", "Choose <span class=\"ui\">Select multiple</span> in the library and select the processes."],
            ["Välj pilen bredvid exportknappen och sedan <span class=\"ui\">Processhandbok…</span>.", "Choose the arrow beside the export button and then <span class=\"ui\">Process handbook…</span>."],
            ["Skriv en <span class=\"ui\">Titel</span>, och en inledning om du vill.", "Type a <span class=\"ui\">Title</span>, and an introduction if you like."],
            ["Ordna kapitlen med pilarna. Du kan skriva en egen text före varje kapitel, till exempel vem som gör arbetet och när.", "Arrange the chapters with the arrows. You can write a text of your own before each chapter, for example who does the work and when."],
            ["Välj språk och <span class=\"ui\">Format</span>: Word, PDF eller interaktiv guide. Välj sedan <span class=\"ui\">Skapa processhandbok</span>.", "Choose the language and <span class=\"ui\">Format</span>: Word, PDF or interactive guide. Then choose <span class=\"ui\">Create process handbook</span>."]
          ])),
          fig("handbok-skapa", `<div class="xp"><div class="xd" style="margin:12px">${t("Processhandbok", "Process handbook", "h4")}
            <span class="xf">${t("Titel", "Title")}<i>${t("Handbok för inköp", "Purchasing handbook")}</i></span>
            <div class="xtbl"><div>${t("Kapitel", "Chapters", "span")}<span></span><span></span></div>
              <div>${t("1. Skapa inköpsorder", "1. Create purchase order", "span")}<span></span><span>↑ ↓</span></div>
              <div>${t("2. Ta emot varor", "2. Receive goods", "span")}<span></span><span>↑ ↓</span></div>
              <div>${t("3. Bokför inköpsfaktura", "3. Post purchase invoice", "span")}<span></span><span>↑ ↓</span></div></div>
            <span class="xf">${t("Format", "Format")}<i>PDF ▾</i></span>
            <div class="xbtns">${t("Skapa processhandbok", "Create process handbook", "span", 'class="xb pri"')}</div></div></div>`,
            "Processerna blir kapitel, i den ordning du väljer.", "The processes become chapters, in the order you choose.")) +
        note("Handboken får innehållsförteckning och utseende från det första kapitlets mall. En handbok kan ha högst 40 kapitel.", "The handbook gets a table of contents, and its look from the first chapter's template. A handbook can have at most 40 chapters.")
      },
      { id: "uppdatera", title: ["Håll handboken aktuell", "Keep the handbook current"], body:
        txt(p("Handboken innehåller processerna som de är när du skapar den. Har en process ändrats skapar du handboken igen:", "The handbook contains the processes as they are when you create it. If a process has changed, create the handbook again:"),
          steps([
            ["Välj <span class=\"ui\">Processhandböcker</span> bredvid <span class=\"ui\">Välj flera</span>.", "Choose <span class=\"ui\">Process handbooks</span> beside <span class=\"ui\">Select multiple</span>."],
            ["Välj handboken under <span class=\"ui\">Sparade handböcker</span>. Titel, inledning, ordning och dina egna texter finns kvar.", "Choose the handbook under <span class=\"ui\">Saved handbooks</span>. The title, introduction, order and your own texts are still there."],
            ["Välj <span class=\"ui\">Skapa processhandbok</span> och ge läsarna den nya filen.", "Choose <span class=\"ui\">Create process handbook</span> and give the readers the new file."]
          ])) +
        note("Sparade handböcker finns bara på din dator. De följer inte med när biblioteket synkas eller exporteras.", "Saved handbooks are only on your computer. They do not come along when the library is synced or exported.")
      },
      { id: "guide-lathund", title: ["Skapa en guide eller lathund", "Create a guide or quick card"], body:
        txt(p("Öppna dokumentet, välj pilen bredvid exportknappen och sedan <span class=\"ui\">Interaktiv guide</span> eller <span class=\"ui\">Lathund</span>. Hur de fungerar för läsaren står i guiden <a href=\"guide-interaktiv.html\">Interaktiv guide och lathund</a>.",
          "Open the document, choose the arrow beside the export button and then <span class=\"ui\">Interactive guide</span> or <span class=\"ui\">Quick card</span>. How they work for the reader is described in the guide <a href=\"guide-interaktiv.html\">Interactive guide and quick card</a>."))
      }
    ],
    faq: [
      { q: ["Handboken har vattenstämpel", "The handbook has a watermark"], says: ["BC Process Studio visar: ”Den har vattenstämpel, eftersom minst en process saknar licens.”", "BC Process Studio shows: “It has a watermark, because at least one process has no license.”"],
        a: ["Alla kapitel behöver en licens för den Business Central-tenant de spelades in i. Det gäller också för att skapa handboken i Word.", "Every chapter needs a license for the Business Central tenant it was recorded in. The same goes for creating the handbook in Word."] },
      { q: ["En process kom inte med", "A process was not included"],
        a: ["Den är borttagen eller arkiverad. Återställ den från arkivet, eller ta bort kapitlet ur handboken.", "It has been removed or archived. Restore it from the archive, or leave the chapter out of the handbook."] },
      { q: ["Versionshistoriken saknas i handboken", "The version history is missing in the handbook"],
        a: ["Varje kapitel visar processens version. Versionshistoriken och tabellen över vad som är nytt finns i processens eget dokument.", "Each chapter shows the process's version. The version history and the table of what is new are in the process's own document."] }
    ],
    next: [
      ["guide-interaktiv.html", "Interaktiv guide och lathund", "Interactive guide and quick card", "Så använder läsaren dem.", "How the reader uses them."],
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "En process som dokument.", "One process as a document."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Ge allt ert utseende.", "Give everything your look."]
    ]
  };
};
