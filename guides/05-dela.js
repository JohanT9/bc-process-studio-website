// Dela ett dokument som länk. Etiketter från share.* i src/ui/i18n.js, flöde enligt docs/DOCUMENT_SHARING.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-dela.html", cat: "doc",
    title: ["Dela ett dokument", "Share a document"],
    desc: ["Guide: dela ett dokument från BC Process Studio som en läslänk via din OneDrive.",
      "Guide: share a BC Process Studio document as a read-only link through your OneDrive."],
    lead: ["Skicka en länk i stället för en fil. Dokumentet läggs som Word-fil i din OneDrive, och kollegor i din organisation läser det i webbläsaren, utan BC Process Studio.",
      "Send a link instead of a file. The document is put as a Word file in your OneDrive, and colleagues in your organization read it in the browser, without BC Process Studio."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För alla som vill sprida ett dokument", "For everyone who wants to spread a document"],
    need: ["Kräver: en licens och OneDrive i ditt Microsoft 365", "Requires: a license and OneDrive in your Microsoft 365"],
    sections: [
      { id: "dela", title: ["Dela dokumentet", "Share the document"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Dela länk</span>. Den finns i inspelningspanelen när du har sparat, under pilen bredvid exportknappen i granskningen och dokumentvyn, och i dokumentets meny <b>⋯</b> i biblioteket.", "Choose <span class=\"ui\">Share link</span>. It is in the recording panel after you save, under the arrow beside the export button in the review and the document view, and in the document's <b>⋯</b> menu in the library."],
            ["Läs var filen hamnar och vem som kan läsa den, och välj <span class=\"ui\">Dela</span>.", "Read where the file goes and who can read it, and choose <span class=\"ui\">Share</span>."],
            ["Första gången frågar Microsoft om BC Process Studio får spara filer i din OneDrive. Godkänn det.", "The first time, Microsoft asks whether BC Process Studio may save files in your OneDrive. Approve it."],
            ["Länken kopieras. Klistra in den i ett mejl, i Teams eller i ett ärende.", "The link is copied. Paste it into an email, Teams or a ticket."]
          ])),
          fig("dela-dialog", `<div class="xp"><div class="xd" style="margin:12px">${t("Dokumentet är delat", "The document is shared", "h4")}
            ${t("Word-dokumentet ligger i din OneDrive, i mappen BC Process Studio. Personer i din organisation kan öppna och läsa det i webbläsaren. De kan inte ändra något.", "The Word document is in your OneDrive, in the BC Process Studio folder. People in your organization can open and read it in the browser. They cannot change anything.", "p")}
            <span class="xf">${t("Länk", "Link")}<i>https://contoso-my.sharepoint.com/:w:/g/…</i></span>
            <div class="xs ok">${t("Länken är kopierad.", "The link is copied.")}</div>
            <div class="xbtns">${t("Sluta dela", "Stop sharing", "span", 'class="xb ghost"')}${t("Öppna", "Open", "span", 'class="xb"')}${t("Kopiera länk", "Copy link", "span", 'class="xb pri"')}</div></div></div>`,
            "Länken fungerar för personer i din organisation och ger bara läsrätt.", "The link works for people in your organization and only gives read access."))
      },
      { id: "uppdatera", title: ["Uppdatera det delade dokumentet", "Update the shared document"], body:
        duo(txt(p("Ändrar du dokumentet efter att det delats visar biblioteket <b>Delad · ändrad</b>. Välj det och sedan <span class=\"ui\">Uppdatera</span>. Länken är densamma, så de som redan har den ser den nya versionen.",
            "If you change the document after sharing it, the library shows <b>Shared · changed</b>. Choose it, then <span class=\"ui\">Update</span>. The link stays the same, so everyone who already has it sees the new version.")),
          fig("dela-uppdatera", `<div class="xp"><div class="xp-body"><div class="xr"><span class="ic">${h.icon.doc}</span><span>${t("Skapa och släppa inköpsorder", "Create and release a purchase order", "b")}${t("Processdokumentation · ändrad i dag", "Process documentation · changed today", "small")}</span><span class="r">${t("Delad · ändrad", "Shared · changed", "span", 'class="xt warn pin" data-pin="1"')}</span></div></div></div>`,
            "Märket (1) säger att länken visar en äldre version.", "The marker (1) says the link shows an older version."))
      },
      { id: "sluta", title: ["Sluta dela", "Stop sharing"], body:
        txt(p("Välj <span class=\"ui\">Sluta dela</span> i samma ruta. Personer med länken kan inte längre öppna dokumentet. Filen ligger kvar i din OneDrive, så du kan ta bort den där om du vill.",
          "Choose <span class=\"ui\">Stop sharing</span> in the same box. People with the link can no longer open the document. The file stays in your OneDrive, so you can delete it there if you like.")) +
        note("Word-filen är samma som Exportera Word ger, med skärmbilder. Kontrollera att inga känsliga värden syns innan du delar.", "The Word file is the same as Export Word gives, with screenshots. Check that no sensitive values show before you share.")
      }
    ],
    faq: [
      { q: ["Dela länk går inte under provperioden", "Share link does not work during the trial"],
        a: ["Dela länk lägger Word-filen i din OneDrive och ingår därför i licensen. Under provperioden väljer du Exportera PDF och skickar filen i stället. <a href=\"guide-word.html#provperiod\">Läs mer</a>.", "Share link puts the Word file in your OneDrive, so it is included in the license. During the trial, choose Export PDF and send the file instead. <a href=\"guide-word.html#provperiod\">Read more</a>."] },
      { q: ["Microsoft-inloggningen avbröts eller godkändes inte", "The Microsoft sign-in was cancelled or not approved"],
        a: ["Försök igen. Om ditt företag kräver att en administratör godkänner nya behörigheter, be administratören godkänna att BC Process Studio får spara filer i OneDrive.", "Try again. If your company requires an administrator to approve new permissions, ask the administrator to approve that BC Process Studio may save files in OneDrive."] },
      { q: ["Företaget tillåter inte länkar för hela organisationen", "The company does not allow links for the whole organization"],
        a: ["Filen finns redan i din OneDrive. Öppna mappen BC Process Studio i OneDrive och dela filen därifrån, till exempel med vissa personer.", "The file is already in your OneDrive. Open the BC Process Studio folder in OneDrive and share the file from there, for example with specific people."] },
      { q: ["Länken blev en annan", "The link changed"],
        a: ["Den tidigare filen fanns inte längre i OneDrive, så en ny fil och länk skapades. Skicka den nya länken.", "The earlier file was no longer in OneDrive, so a new file and link were created. Send the new link."] },
      { q: ["OneDrive är full", "OneDrive is full"],
        a: ["Frigör utrymme i din OneDrive och försök igen.", "Free up space in your OneDrive and try again."] }
    ],
    next: [
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Hämta filen i stället för att dela den.", "Download the file instead of sharing it."],
      ["guide-visa-mig.html", "Guidning i Business Central", "Walkthrough in Business Central", "Låt dokumentet guida en kollega i Business Central.", "Let the document guide a colleague in Business Central."]
    ]
  };
};
