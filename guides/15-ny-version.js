// Uppdatera ett dokument och ge ut en ny version. Etiketter från version.*, granskningens verktygsfält
// och regenereringen i src/ui/dashboard.html och src/ui/i18n.js (BC Process Studio 5.0.1).
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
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
            ["Välj <span class=\"ui\">Regenerera från inspelning</span> under <span class=\"ui\">Fler åtgärder</span> för hela dokumentet, eller markera några steg och välj <span class=\"ui\">Regenerera valda steg</span>.", "Choose <span class=\"ui\">Regenerate from recording</span> under <span class=\"ui\">More actions</span> for the whole document, or select some steps and choose <span class=\"ui\">Regenerate selected Steps</span>."],
            ["En förhandsgranskning visar vad som ändras innan något ersätts. Läs den och bekräfta.", "A preview shows what will change before anything is replaced. Read it and confirm."]
          ])) +
        note("Regenereringen ersätter de berörda stegens texter och bildval med nya från inspelningen. Har du skrivit om ett steg själv, regenerera bara de steg du vill förnya.",
          "Regenerating replaces the texts and image choices of the steps concerned with new ones from the recording. If you rewrote a step yourself, regenerate only the steps you want renewed.", true)
      },
      { id: "version", title: ["Ge ut den nya versionen", "Publish the new version"], body:
        duo(txt(p("En version ges ut när du bestämmer det, inte varje gång du sparar. Fram till dess märks Word-filer som utkast.",
            "A version is published when you decide, not every time you save. Until then, Word files are marked as a draft."),
          steps([
            ["Öppna fliken <span class=\"ui\">Dela</span> och välj <span class=\"ui\">Ge ut version 1.1…</span>. Numret föreslås från förra versionen.", "Open the <span class=\"ui\">Share</span> tab and choose <span class=\"ui\">Publish version 1.1…</span>. The number is suggested from the previous version."],
            ["Skriv under <span class=\"ui\">Vad har ändrats?</span> vad läsaren behöver veta, till exempel ”Nytt godkännandesteg före släpp”.", "Under <span class=\"ui\">What has changed?</span> write what the reader needs to know, for example “New approval step before release”."],
            ["Fyll i <span class=\"ui\">Granskad av</span>. Är det en större ändring, bocka i <span class=\"ui\">Större ändring – ge ut som 2.0</span>.", "Fill in <span class=\"ui\">Reviewed by</span>. If it is a major change, tick <span class=\"ui\">Major change – publish as 2.0</span>."],
            ["Välj <span class=\"ui\">Ge ut version 1.1</span> och sedan <span class=\"ui\">Exportera Word</span> i samma dialog. Filen får det nya versionsnumret och en rad i versionshistoriken.", "Choose <span class=\"ui\">Publish version 1.1</span> and then <span class=\"ui\">Export Word</span> in the same dialog. The file gets the new version number and a line in the version history."]
          ])),
          fig("version-ge-ut", `<div class="xp"><div class="xd" style="margin:12px">${t("Ge ut version", "Publish version", "h4")}
            <span class="xf">${t("Vad har ändrats?", "What has changed?")}<i>${t("Nytt godkännandesteg före släpp", "New approval step before release")}</i></span>
            <span class="xf">${t("Granskad av", "Reviewed by")}<i>Anna Berg</i></span>
            <span class="xf"><i>☐ ${t("Större ändring – ge ut som 2.0", "Major change – publish as 2.0")}</i></span>
            <div class="xbtns">${t("Avbryt", "Cancel", "span", 'class="xb"')}${t("Ge ut version 1.1", "Publish version 1.1", "span", 'class="xb pri"')}</div></div></div>`,
            "Det du skriver hamnar i dokumentets versionshistorik. Nästa version börjar också med en tabell över vad som är nytt sedan den förra.", "What you write goes into the document's version history. The next version also starts with a table of what is new since the previous one."))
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
