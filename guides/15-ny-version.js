// Uppdatera ett dokument och ge ut en ny version. Etiketter från version.*, granskningens verktygsfält
// och regenereringen i src/ui/dashboard.html och src/ui/i18n.js (BC Process Studio 5.1.0).
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig, soon, older, coming } = h;
  // "Uppdatera skärmbilder" är inte provad i riktiga Business Central (2026-12-23). Sätt true när den är det.
  const PICTURE_UPDATE = false;
  return {
    file: "guide-ny-version.html", cat: "doc",
    title: ["Uppdatera ett dokument och ge ut en ny version", "Update a document and publish a new version"],
    desc: ["Guide: ändra ett dokument när processen i Business Central ändras, och ge ut en ny version med versionsnummer och versionshistorik i Word-filen.",
      "Guide: change a document when the process in Business Central changes, and publish a new version with a version number and version history in the Word file."],
    lead: ["Processer ändras: ett nytt fält, ett godkännande till, en annan rutin. Uppdatera dokumentet och ge ut en ny version, så vet läsarna vilken som gäller och vad som har ändrats.",
      "Processes change: a new field, one more approval, a different routine. Update the document and publish a new version, so readers know which one applies and what has changed."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För den som äger dokumentationen", "For whoever owns the documentation"],
    need: ["Kräver: ett sparat dokument", "Requires: a saved document"],
    sections: [
      { id: "valj", title: ["Ändra eller spela in igen?", "Edit or record again?"], body:
        `<div class="tips">
          <div>${t("Liten ändring", "Small change", "h3")}${p("Ett fält till, en annan knapp, ett tips. Ändra direkt i granskningen: skriv om texten, lägg till ett steg eller byt bild.", "One more field, a different button, a tip. Edit directly in the review: rewrite the text, add a step or change the image.")}</div>
          <div>${t("Stor ändring", "Major change", "h3")}${p("Processen går till på ett nytt sätt. Spela in den igen, och arkivera det gamla dokumentet när det nya är klart.", "The process works in a new way. Record it again, and archive the old document when the new one is ready.")}</div>
          <div>${t("Ny version av tillägget", "New version of the extension", "h3")}${p("Skrivs stegen bättre i en nyare BC Process Studio? Regenerera från inspelningen, utan att spela in igen.", "Are steps written better in a newer BC Process Studio? Regenerate from the recording, without recording again.")}</div>
        </div>`
      },
      { id: "andra", title: ["Ändra i granskningen", "Edit in the review"], body:
        txt(steps([
            ["Öppna dokumentet från <b>Dokumentbiblioteket</b>.", "Open the document from the <b>Document Library</b>."],
            ["Dubbelklicka på ett steg för att skriva om det. Ändringarna sparas av sig själva.", "Double-click a step to rewrite it. Changes are saved automatically."],
            ["Ett nytt steg lägger du till med <span class=\"ui\">Lägg till steg</span> under <span class=\"ui\">Fler åtgärder</span>. Visar en bild fel sak väljer du <span class=\"ui\">Byt bild</span> eller <span class=\"ui\">Redigera bild</span> på steget.", "Add a new step with <span class=\"ui\">Add step</span> under <span class=\"ui\">More actions</span>. If an image shows the wrong thing, choose <span class=\"ui\">Change image</span> or <span class=\"ui\">Edit image</span> on the step."],
            ["Godkänn de ändrade stegen och välj <span class=\"ui\">Slutför granskning</span>.", "Approve the changed steps and choose <span class=\"ui\">Complete review</span>."]
          ])) +
        note("Allt kan ångras med <span class=\"ui\">Ångra</span>. Mer om allt du kan göra finns i guiden <a href=\"guide-granska.html\">Granska och redigera</a>.",
          "Everything can be undone with <span class=\"ui\">Undo</span>. More about everything you can do is in the guide <a href=\"guide-granska.html\">Review and edit</a>.")
      },
      { id: "regenerera", title: ["Regenerera från inspelningen", "Regenerate from the recording"], body:
        txt(p("BC Process Studio sparar den ursprungliga inspelningen, så dokumentet kan skrivas igen utifrån den.",
            "BC Process Studio keeps the original recording, so the document can be written again from it."),
          steps([
            ["Välj <span class=\"ui\">Regenerera från inspelning</span> under <span class=\"ui\">Fler åtgärder</span> › <span class=\"ui\">Avancerat</span>" + older(" (direkt under Fler åtgärder i version 5.1.0 och äldre)") + " för hela dokumentet, eller markera några steg och välj <span class=\"ui\">Regenerera valda steg</span>.", "Choose <span class=\"ui\">Regenerate from recording</span> under <span class=\"ui\">More actions</span> › <span class=\"ui\">Advanced</span>" + older(" (directly under More actions in version 5.1.0 and earlier)") + " for the whole document, or select some steps and choose <span class=\"ui\">Regenerate selected Steps</span>."],
            ["En förhandsgranskning visar vad som ändras innan något ersätts. Läs den och bekräfta.", "A preview shows what will change before anything is replaced. Read it and confirm."]
          ])) +
        note("Regenereringen ersätter de berörda stegens texter och bildval med nya från inspelningen. Har du skrivit om ett steg själv, regenerera bara de steg du vill förnya.",
          "Regenerating replaces the texts and image choices of the steps concerned with new ones from the recording. If you rewrote a step yourself, regenerate only the steps you want renewed.", true) +
        coming("Stegen skrivs bättre på flera punkter. Ett datum du väljer i kalendern och ett val i en meny blir ett steg var, steg i ett fönster får fönstrets namn och klick som bara gav fokus tas inte med. Dokument du redan har får förbättringarna när du regenererar dem.", "Steps are written better in several ways. A date chosen in the calendar and a choice in a menu become one step each, steps in a window get the window's name, and clicks that only gave focus are left out. Documents you already have get the improvements when you regenerate them.")
      },
      ...(PICTURE_UPDATE ? [{ id: "skarmbilder", title: ["Uppdatera skärmbilderna", "Update the screenshots"], body:
        soon("Uppdatera skärmbilder kommer med nästa version av BC Process Studio.", "Update screenshots comes with the next version of BC Process Studio.") +
        txt(p("Är stegen desamma men Business Central ser annorlunda ut? Då kan du byta alla skärmbilder på en gång. Det kräver BC Process Studio Player och samma licens som att spela upp ett test.",
            "Are the steps the same but Business Central looks different? Then you can replace all screenshots at once. It needs BC Process Studio Player and the same license as playing a test."),
          steps([
            ["Välj <span class=\"ui\">Uppdatera skärmbilder…</span> under <span class=\"ui\">Fler åtgärder</span> och sedan <span class=\"ui\">Öppna bredvid Business Central</span>.", "Choose <span class=\"ui\">Update screenshots…</span> under <span class=\"ui\">More actions</span> and then <span class=\"ui\">Open beside Business Central</span>."],
            ["Spela upp stegen. Vid ett steg som bokför eller släpper kan du välja <span class=\"ui\">Ta bara bilden</span>.", "Play the steps. At a step that posts or releases, you can choose <span class=\"ui\">Only take the picture</span>."],
            ["Välj <span class=\"ui\">Jämför bilderna</span>, bocka för dem som ska bytas och välj <span class=\"ui\">Byt bilder</span>. Texterna ändras inte, och bytet kan ångras.", "Choose <span class=\"ui\">Compare the pictures</span>, tick the ones to replace and choose <span class=\"ui\">Replace pictures</span>. The texts do not change, and it can be undone."]
          ])) +
        note("Uppspelningen gör stegen på riktigt. Använd en testmiljö.", "Playback does the steps for real. Use a test environment.", true)
      }] : []),
      { id: "version", title: ["Ge ut den nya versionen", "Publish the new version"], body:
        duo(txt(p("En version ges ut när du bestämmer det, inte varje gång du sparar. Fram till dess märks Word-filer som utkast.",
            "A version is published when you decide, not every time you save. Until then, Word files are marked as a draft."),
          steps([
            ["Öppna fliken <span class=\"ui\">Dela</span>. Bredvid dokumentet står om det är ett utkast. Välj <span class=\"ui\">Ge ut version 1.1…</span>; numret föreslås från förra versionen.", "Open the <span class=\"ui\">Share</span> tab. Beside the document it says whether it is a draft. Choose <span class=\"ui\">Publish version 1.1…</span>; the number is suggested from the previous version."],
            ["Skriv under <span class=\"ui\">Vad har ändrats?</span> vad läsaren behöver veta, till exempel ”Nytt godkännandesteg före släpp”.", "Under <span class=\"ui\">What has changed?</span> write what the reader needs to know, for example “New approval step before release”."],
            ["Fyll i <span class=\"ui\">Granskad av</span>. Är det en större ändring, bocka i <span class=\"ui\">Större ändring – ge ut som 2.0</span>.", "Fill in <span class=\"ui\">Reviewed by</span>. If it is a major change, tick <span class=\"ui\">Major change – publish as 2.0</span>."],
            ["Välj <span class=\"ui\">Ge ut version 1.1</span> och sedan <span class=\"ui\">Exportera Word</span> i samma dialog. Filen får det nya versionsnumret och en rad i versionshistoriken.", "Choose <span class=\"ui\">Publish version 1.1</span> and then <span class=\"ui\">Export Word</span> in the same dialog. The file gets the new version number and a line in the version history."]
          ])),
          fig("version-ge-ut",
            "Det du skriver hamnar i dokumentets versionshistorik.", "What you write goes into the document's version history.")) +
        coming("Är några steg inte granskade säger rutan hur många, och <span class=\"ui\">Granska stegen</span> visar det första. Du kan ge ut ändå. Märket <span class=\"ui\">Version</span> högst upp i dokumentet visar om det är ett utkast eller utgivet, även medan du granskar.", "If some steps are not reviewed, the box says how many, and <span class=\"ui\">Review the steps</span> shows the first. You can publish anyway. The <span class=\"ui\">Version</span> mark at the top of the document shows whether it is a draft or published, also while you review.")
      },
      { id: "nytt", title: ["Nytt sedan förra versionen", "New since the previous version"], body:
        soon("Tabellen kommer med nästa version av BC Process Studio.", "The table comes with the next version of BC Process Studio.") +
        duo(txt(p("Från den andra utgivna versionen börjar dokumentet med en tabell över det som är nytt: steg som är nya, ändrade, flyttade eller borttagna. Det du skrev under <span class=\"ui\">Vad har ändrats?</span> står ovanför. Läsaren ser direkt vad som skiljer och behöver inte läsa om allt.",
            "From the second published version, the document starts with a table of what is new: steps that are new, changed, moved or removed. What you wrote under <span class=\"ui\">What has changed?</span> stands above it. The reader sees the difference right away and does not have to read everything again."),
          p("Tabellen finns i Word, PDF och delningslänken. Vill ni inte ha den stänger du av avsnittet <span class=\"ui\">Nytt sedan förra versionen</span> i dokumentmallen.",
            "The table is in Word, PDF and the share link. If you do not want it, turn off the section <span class=\"ui\">New since the previous version</span> in the document template.")),
          fig("version-nytt",
            "Läsaren ser vilka steg som skiljer.", "The reader sees which steps differ.")) +
        note("Versioner som gavs ut med 5.0.4 eller tidigare har inga steg att jämföra med. För dem visas tabellen först i versionen efter nästa.",
          "Versions published with 5.0.4 or earlier have no steps to compare with. For them, the table first appears in the version after the next one.")
      },
      { id: "dela", title: ["Ge kollegorna den nya versionen", "Give colleagues the new version"], body:
        txt(p("Har du delat dokumentet med en länk visar knappen <span class=\"ui\">Delad · uppdatera</span>. Välj den, så får länken den nya versionen. Skickade du en Word-fil skickar du den nya filen.",
            "If you shared the document with a link, the button shows <span class=\"ui\">Shared · update</span>. Choose it, and the link gets the new version. If you sent a Word file, send the new file."),
          p("<span class=\"ui\">Utgivna versioner</span> i samma dialog listar tidigare versioner. Gav du ut för tidigt tar <span class=\"ui\">Ångra utgivningen</span> tillbaka den senaste.",
            "<span class=\"ui\">Published versions</span> in the same dialog lists earlier versions. If you published too early, <span class=\"ui\">Undo publishing</span> takes back the latest one.")) +
        note("Finns det tester av processen följer de dokumentet som det var när testet skapades. Välj Kör test på dokumentet för att testa den nya versionen.",
          "If there are tests of the process, they follow the document as it was when the test was created. Choose Run test on the document to test the new version.")
      }
    ],
    faq: [
      { q: ["Word-filen säger utkast", "The Word file says draft"], says: ["BC Process Studio visar: ”Filen är märkt som utkast 1.1. Välj Ge ut version när dokumentet är klart.”", "BC Process Studio shows: “The file is marked as draft 1.1. Choose Publish version when the document is ready.”"],
        a: ["Dokumentet har ändrats sedan senaste versionen gavs ut. Ge ut en ny version och exportera Word igen.", "The document has changed since the latest version was published. Publish a new version and export Word again."] },
      { q: ["Jag ändrade något efter utgivningen", "I changed something after publishing"],
        a: ["Då märks dokumentet som utkast till nästa version, så att ingen tror att den gamla versionen är oförändrad. Ge ut en ny version när ändringen är klar, eller ångra ändringen.", "Then the document is marked as a draft of the next version, so nobody thinks the old version is unchanged. Publish a new version when the change is done, or undo the change."] },
      { q: ["Versionen kunde inte sparas", "The version could not be saved"],
        a: ["Inget har getts ut. Försök igen. Det du skrev finns kvar i dialogen.", "Nothing was published. Try again. What you wrote is still in the dialog."] }
    ],
    next: [
      ["guide-dela.html", "Dela ett dokument", "Share a document", "Ge kollegor en länk till den senaste versionen.", "Give colleagues a link to the latest version."],
      ["guide-testa.html", "Testa en process", "Test a process", "Kontrollera att den nya rutinen fungerar.", "Check that the new routine works."]
    ]
  };
};
