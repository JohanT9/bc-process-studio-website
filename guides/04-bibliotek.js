// Dokumentbiblioteket. Etiketter från library.*, folder.*, transfer.* och sync.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig, icon, soon } = h;
  const row = (ic, sv, en, msv, men, tag, sel) => `<div class="xr${sel ? " sel" : ""}"><span class="ic${ic === "bug" ? " bug" : ""}">${icon[ic]}</span><span>${t(sv, en, "b")}${t(msv, men, "small")}</span><span class="r">${tag || ""}<span class="xdots">⋯</span></span></div>`;
  return {
    file: "guide-bibliotek.html", cat: "doc",
    title: ["Dokumentbiblioteket", "The Document Library"],
    desc: ["Guide: hitta, ordna, arkivera och synka dokument i BC Process Studios dokumentbibliotek.",
      "Guide: find, organize, archive and sync documents in the BC Process Studio Document Library."],
    lead: ["Alla dokument, felrapporter och tester samlas i biblioteket. Här hittar du rätt dokument, ordnar dem i mappar och delar biblioteket med kollegor.",
      "Every document, bug report and test is gathered in the library. Here you find the right document, organize documents in folders and share the library with colleagues."],
    time: ["ca 5 minuter att läsa", "about 5 minutes to read"],
    who: ["För alla som har fler än några dokument", "For everyone with more than a few documents"],
    sections: [
      { id: "oppna", title: ["Öppna biblioteket", "Open the library"], body:
        duo(txt(p("Klicka på BC Process Studio-knappen i verktygsfältet och välj <span class=\"ui\">Öppna Dokumentbibliotek</span>. Biblioteket öppnas i en egen flik.",
            "Click the BC Process Studio button in the toolbar and choose <span class=\"ui\">Open Document Library</span>. The library opens in a tab of its own."),
          p("Varje dokument har en meny <b>⋯</b> med allt du kan göra med just det dokumentet: granska, exportera, dela, testa och mer.",
            "Every document has a <b>⋯</b> menu with everything you can do with that document: review, export, share, test and more.")),
          fig("bibliotek-lista", `<div class="xp"><div class="xp-top">${t("Dokumentbibliotek", "Document Library", "b")}<span class="sp"></span>${t("Överför ▾", "Transfer ▾", "span", 'class="xb"')}</div>
            <div class="xp-bar"><span class="xf" style="flex:1"><i>${t("Titel, tagg eller arbetsflöde", "Title, tag or workflow", "span", 'style="color:#8392a5"')}</i></span>${t("Filter", "Filters", "span", 'class="xb"')}</div>
            <div class="xp-body">
              ${row("folder", "Inköp", "Purchasing", "4 dokument", "4 documents")}
              ${row("doc", "Skapa och släppa inköpsorder", "Create and release a purchase order", "Processdokumentation · i dag", "Process documentation · today", t("Delad", "Shared", "span", 'class="xt info"'))}
              ${row("bug", "Bokföring stoppas av bokföringsdatum", "Posting stopped by the posting date", "Felrapport · i går", "Bug report · yesterday", t("Öppet fel", "Open bug", "span", 'class="xt bad"'))}
            </div></div>`,
            "Mappar, dokument och felrapporter i samma lista. Märkena visar om ett dokument är delat eller ett fel är öppet.", "Folders, documents and bug reports in one list. The markers show whether a document is shared or a bug is open."))
      },
      { id: "hitta", title: ["Hitta rätt dokument", "Find the right document"], body:
        txt(steps([
          ["Skriv i sökrutan. Den söker i titel, taggar och arbetsflöde.", "Type in the search box. It searches titles, tags and workflows."],
          ["Välj <span class=\"ui\">Filter</span> för att visa ett dokumentspråk, en mall eller bara <span class=\"ui\">Öppna fel</span>. Antalet aktiva filter syns på knappen.", "Choose <span class=\"ui\">Filters</span> to show one document language, one template or only <span class=\"ui\">Open bugs</span>. The number of active filters shows on the button."],
          ["Hittar du inget? Välj <span class=\"ui\">Återställ filter</span>. Biblioteket säger om det saknas dokument eller om filtren döljer dem.", "Found nothing? Choose <span class=\"ui\">Reset filters</span>. The library tells you whether there are no documents or the filters hide them."]
        ]))
      },
      { id: "mappar", title: ["Ordna i mappar", "Organize in folders"], body:
        txt(steps([
          ["Välj <span class=\"ui\">Ny mapp</span> och ge den ett namn, till exempel per process eller kund.", "Choose <span class=\"ui\">New folder</span> and give it a name, for example per process or customer."],
          ["Dra dokument till en mapp, eller markera dem och välj <span class=\"ui\">Flytta till mapp</span>.", "Drag documents to a folder, or select them and choose <span class=\"ui\">Move to folder</span>."],
          ["Mappar kan ligga i mappar. Menyn <span class=\"ui\">Mapp</span> vid mappens sökväg har <span class=\"ui\">Byt namn på mapp</span>, <span class=\"ui\">Flytta mapp</span>, <span class=\"ui\">Arkivera mapp</span> och <span class=\"ui\">Ta bort mapp</span>.", "Folders can contain folders. The <span class=\"ui\">Folder</span> menu by the folder path has <span class=\"ui\">Rename folder</span>, <span class=\"ui\">Move folder</span>, <span class=\"ui\">Archive folder</span> and <span class=\"ui\">Delete folder</span>."],
          ["<span class=\"ui\">Arkivera mapp</span> arkiverar allt i mappen i ett steg, och <span class=\"ui\">Återställ mapp</span> tar tillbaka det. <span class=\"ui\">Ta bort mapp</span> frågar vad som ska hända med innehållet: <span class=\"ui\">Behåll innehållet</span> flyttar dokumenten upp en nivå.", "<span class=\"ui\">Archive folder</span> archives everything in the folder in one step, and <span class=\"ui\">Restore folder</span> brings it back. <span class=\"ui\">Delete folder</span> asks what should happen to the content: <span class=\"ui\">Keep the content</span> moves the documents up one level."]
        ]))
      },
      { id: "manga", title: ["Ändra många dokument på en gång", "Change many documents at once"], body:
        duo(txt(p("Markera dokument med kryssrutorna. Då visas det du kan göra med alla markerade:", "Select documents with the check boxes. Then you see what you can do with all of them:"),
          steps([
            ["<span class=\"ui\">Ändra taggar, mall och författare</span>. Det du lämnar tomt ändras inte.", "<span class=\"ui\">Change tags, template and author</span>. Anything you leave empty stays as it is."],
            ["<span class=\"ui\">Flytta till mapp</span>, eller exportera till Word, PDF, <a href=\"guide-interaktiv.html\">interaktiv guide eller lathund</a>. <span class=\"ui\">Processhandbok…</span> i samma meny gör dem till kapitel i en fil. Testsviter gör du under <span class=\"ui\">Tester</span>.", "<span class=\"ui\">Move to folder</span>, or export to Word, PDF, <a href=\"guide-interaktiv.html\">interactive guide or quick card</a>. <span class=\"ui\">Process handbook…</span> in the same menu makes them chapters of one file. Test suites are made under <span class=\"ui\">Tests</span>."],
            ["<span class=\"ui\">Arkivera</span> döljer dokument du inte använder längre. Du hittar dem under Arkiverade, och det kan ångras: välj <span class=\"ui\">Återställ från arkivet</span>.", "<span class=\"ui\">Archive</span> hides documents you no longer use. You find them under Archived documents, and it can be undone: choose <span class=\"ui\">Restore from archive</span>."]
          ])),
          fig("bibliotek-val", `<div class="xp"><div class="xp-bar">${t("2 dokument valda", "2 documents selected", "b", 'style="font-size:12px;align-self:center"')}<span class="sp" style="flex:1"></span>${t("Ändra taggar, mall och författare", "Change tags, template and author", "span", 'class="xb hot"')}${t("Flytta till mapp", "Move to folder", "span", 'class="xb"')}</div>
            <div class="xd" style="margin:10px">${t("Ändra taggar, mall och författare", "Change tags, template and author", "h4")}${t("Valda dokument: 2. Det du lämnar tomt ändras inte.", "Selected documents: 2. Anything you leave empty stays as it is.", "p")}
              <span class="xf">${t("Lägg till taggar", "Add tags")}<i>UAT, ${t("Inköp", "Purchasing")}</i>${t("Skilj flera taggar åt med kommatecken.", "Separate several tags with commas.", "small")}</span>
              <span class="xf">${t("Mall", "Template")}<i>${t("Behåll nuvarande mall", "Keep current template")} ▾</i></span>
              <div class="xbtns">${t("Avbryt", "Cancel", "span", 'class="xb"')}${t("Tillämpa", "Apply", "span", 'class="xb pri"')}</div></div></div>`,
            "Taggar och mall för flera dokument på en gång.", "Tags and template for several documents at once.")) +
        note("<b>Ta bort permanent</b> tar bort dokumentet med inspelning, skärmbilder och testkörningar, och går inte att ångra. Arkivera i stället om du är osäker.", "<b>Delete permanently</b> deletes the document with its recording, screenshots and test runs, and cannot be undone. Archive instead if you are unsure.", true)
      },
      { id: "synka", title: ["Dela biblioteket med teamet", "Share the library with the team"], body:
        duo(txt(
          p("Biblioteket kan synkas mellan datorer via en mapp som redan synkas, till exempel en tom mapp i OneDrive eller i en Teams-kanals filer.", "The library can be synced between computers through a folder that is already synced, for example an empty folder in OneDrive or in a Teams channel's files."),
          steps([
            ["Välj <span class=\"ui\">Överför</span> uppe till höger i biblioteket och sedan <span class=\"ui\">Synka</span>. Första gången visar en guide hur du ansluter mappen. Välj <span class=\"ui\">Jag startar ett projekt med andra</span>.", "Choose <span class=\"ui\">Transfer</span> at the top right of the library, then <span class=\"ui\">Sync</span>. The first time, a guide shows how to connect the folder. Choose <span class=\"ui\">I am starting a project with others</span>."],
            ["Skicka inbjudan som guiden ger dig till de andra. De väljer <span class=\"ui\">Jag har fått en inbjudan</span>, klistrar in den och väljer samma mapp. Dokumentmallar och testsviter följer med.", "Send the others the invitation the guide gives you. They choose <span class=\"ui\">I have received an invitation</span>, paste it and choose the same folder. Document templates and test suites come along."],
            ["Välj <span class=\"ui\">Synka nu</span> när du vill hämta och lämna ändringar. Den körs också av sig själv när biblioteket öppnas och när ett test blir klart. Synken kan ångras efteråt.", "Choose <span class=\"ui\">Sync now</span> when you want to fetch and hand over changes. It also runs by itself when the library opens and when a test is done. The sync can be undone afterwards."]
          ])),
          fig("bibliotek-synka", `<div class="xp"><div class="xd" style="margin:12px">${t("Synka mellan datorer", "Sync between computers", "h4")}
            ${t("Välj en mapp som redan synkas mellan dina datorer, till exempel en tom mapp i OneDrive.", "Choose a folder that is already synced between your computers, for example an empty folder in OneDrive.", "p")}
            <div class="xs info">${t("Mapp: BC Process Studio-biblioteket. Senast synkad i dag 09:14.", "Folder: BC Process Studio library. Last synced today 09:14.")}</div>
            <div class="xs warn">${t("Ändrade både här och på en annan dator: 1", "Changed both here and on another computer: 1")}</div>
            <div class="xbtns">${t("Koppla från", "Disconnect", "span", 'class="xb ghost"')}${t("Synka nu", "Sync now", "span", 'class="xb pri"')}</div></div></div>`,
            "Har samma dokument ändrats på två datorer väljer du vilken version som gäller. Allas tester behålls.", "If the same document was changed on two computers, you choose which version applies. Everyone's tests are kept.")) +
        soon("Guiden, inbjudan och synken som körs av sig själv när ett test blir klart kommer med nästa version av BC Process Studio. I version 5.0.4 väljer du <span class=\"ui\">Välj mapp…</span> direkt under <span class=\"ui\">Synka</span>, samma mapp på varje dator.",
          "The guide, the invitation and the sync that runs by itself when a test is done come with the next version of BC Process Studio. In version 5.0.4, choose <span class=\"ui\">Choose folder…</span> directly under <span class=\"ui\">Sync</span>, the same folder on every computer.") +
        txt(p("Hela vägen, från mapp till testresultat, står i guiden <a href=\"guide-delad-mapp.html\">Testa tillsammans i en delad mapp</a>.", "The whole way, from folder to test results, is in the guide <a href=\"guide-delad-mapp.html\">Test together in a shared folder</a>.")) +
        note("Tillägget skickar ingenting själv. Filerna flyttas av tjänsten som synkar mappen, och de innehåller inspelningar och skärmbilder. Välj en mapp som bara rätt personer kommer åt.", "The extension sends nothing itself. The files are moved by the service that syncs the folder, and they contain recordings and screenshots. Choose a folder only the right people can reach.")
      },
      { id: "flytta", title: ["Flytta dokument till en annan dator", "Move documents to another computer"], body:
        txt(p("Utan en delad mapp väljer du <span class=\"ui\">Överför</span> › <span class=\"ui\">Exportera</span> och sparar en fil. På den andra datorn väljer du <span class=\"ui\">Överför</span> › <span class=\"ui\">Importera</span>. Finns samma dokument redan där väljer du om dina versioner ska behållas eller ersättas, och importen kan ångras.",
          "Without a shared folder, choose <span class=\"ui\">Transfer</span> › <span class=\"ui\">Export</span> and save a file. On the other computer, choose <span class=\"ui\">Transfer</span> › <span class=\"ui\">Import</span>. If the same documents are already there, you choose whether to keep or replace your versions, and the import can be undone."))
      }
    ],
    faq: [
      { q: ["Ett dokument saknas", "A document is missing"],
        a: ["Kontrollera först sökrutan och filtren och välj Återställ filter. Titta sedan bland arkiverade dokument och i mapparna. Ett dokument som arkiverats eller flyttats finns kvar.", "First check the search box and the filters, and choose Reset filters. Then look among archived documents and in the folders. A document that was archived or moved is still there."] },
      { q: ["Synken säger att ett dokument ändrats på båda datorerna", "The sync says a document changed on both computers"],
        a: ["Välj Behåll den här datorns versioner, Använd versionerna från den andra datorn eller Bestäm senare. Bestäm senare synkar allt annat och låter de dokumenten vara som de är.", "Choose Keep this computer's versions, Use the versions from the other computer or Decide later. Decide later syncs everything else and leaves those documents as they are."] },
      { q: ["Importen säger att filen är skadad", "The import says the file is damaged"],
        a: ["Inget har importerats. Filen kan ha ändrats eller kopierats ofullständigt. Exportera på nytt och flytta filen igen.", "Nothing was imported. The file may have been changed or copied incompletely. Export again and move the file again."] }
    ],
    next: [
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Ge alla dokument samma utseende.", "Give every document the same look."],
      ["guide-testsviter.html", "Testsviter efter en uppdatering", "Test suites after an update", "Testa många processer på en gång.", "Test many processes at once."]
    ]
  };
};
