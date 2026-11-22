// Egna appar. Etiketter från appErrors.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-egna-appar.html", cat: "bug",
    title: ["Egna appar och partnerappar", "Your own apps and partner apps"],
    desc: ["Guide: lägg till .app-filer för era egna tillägg och partnerappar så att BC Process Studio känner igen dem i felrapporter och dokument.",
      "Guide: add .app files for your own extensions and partner apps so BC Process Studio recognises them in bug reports and documents."],
    lead: ["Har ni tillägg eller partnerappar i Business Central? Lägg till deras .app-filer, så känner felrapporter igen deras fel och dokumenten deras sidor, åtgärder och fält, på alla språk appen är översatt till.",
      "Do you have extensions or partner apps in Business Central? Add their .app files, and bug reports recognise their errors and documents their pages, actions and fields, in every language the app is translated into."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För partner, konsulter och IT", "For partners, consultants and IT"],
    need: ["Kräver: appens .app-fil", "Requires: the app's .app file"],
    sections: [
      { id: "lagg-till", title: ["Lägg till appar", "Add apps"], body:
        duo(txt(steps([
            ["Öppna Dokumentbiblioteket och välj <b>Inställningar</b>.", "Open the Document Library and choose <b>Settings</b>."],
            ["Under <b>Egna appar</b>, välj <span class=\"ui\">Lägg till .app-filer…</span>.", "Under <b>Your own apps</b>, choose <span class=\"ui\">Add .app files…</span>."],
            ["Välj en eller flera .app-filer. Listan visar varje app med version och hur många felmeddelanden och namn som hittades.", "Choose one or more .app files. The list shows each app with its version and how many error messages and names were found."]
          ])),
          fig("appar-lista", `<div class="xp"><div class="xp-body">${t("Egna appar", "Your own apps", "b")}
            <div class="xr"><span class="ic">${h.icon.list}</span><span><b>Contoso Weighing</b>${t("version 3.2.0.14 · 46 felmeddelanden", "version 3.2.0.14 · 46 error messages", "small")}</span><span class="r">${t("Ta bort", "Remove", "span", 'class="xb ghost"')}</span></div>
            <div class="xr"><span class="ic">${h.icon.list}</span><span><b>Fabrikam Quality</b>${t("version 1.8.0.0 · 210 namn på sidor, åtgärder och fält", "version 1.8.0.0 · 210 names of pages, actions and fields", "small")}</span><span class="r">${t("Ta bort", "Remove", "span", 'class="xb ghost"')}</span></div>
            ${t("Lägg till .app-filer…", "Add .app files…", "span", 'class="xb pri hot" style="justify-self:start"')}</div></div>`,
            "Varje app visas med version och vad som hittades i den.", "Each app is shown with its version and what was found in it."))
      },
      { id: "vad", title: ["Vad det ger", "What it gives you"], body:
        `<div class="tips">
          <div>${t("Felrapporter", "Bug reports", "h3")}${p("Möjlig orsak kan visa vilken app och vilket objekt som visar ett fel, och vilka åtgärder felet erbjuder.", "Possible cause can show which app and which object shows an error, and which actions the error offers.")}</div>
          <div>${t("Dokument", "Documents", "h3")}${p("Appens namn på sidor, åtgärder och fält hjälper till att känna igen stegen, på alla språk som appen är översatt till.", "The app's names for pages, actions and fields help recognise the steps, in every language the app is translated into.")}</div>
          <div>${t("Uppdatering", "Updates", "h3")}${p("Lägg till en nyare version av samma app, så uppdateras den i listan.", "Add a newer version of the same app, and it is updated in the list.")}</div>
        </div>`
      },
      { id: "integritet", title: ["Var läses filerna?", "Where are the files read?"], body:
        note("Filerna läses på den här datorn och inget skickas. Du kan ta bort en app när som helst, och Ångra tar tillbaka den.", "The files are read on this computer and nothing is sent. You can remove an app at any time, and Undo brings it back.")
      }
    ],
    faq: [
      { q: ["Filen är ingen Business Central-appfil", "The file is not a Business Central app file"],
        a: ["Välj filen som slutar på .app, den som publiceras till Business Central. Källkodsmappar och andra filer går inte att läsa.", "Choose the file ending in .app, the one published to Business Central. Source folders and other files cannot be read."] },
      { q: ["Inga felmeddelanden hittades", "No error messages were found"],
        a: ["Appen innehåller inga felmeddelanden eller namn som går att läsa, och lades inte till. Fråga leverantören efter en version med översättningsfiler.", "The app contains no error messages or names that can be read, and was not added. Ask the vendor for a version with translation files."] },
      { q: ["Det står att felen hittades via textnamnen", "It says the errors were found through the text names"],
        a: ["Filen saknar källkod, så felmeddelandena hittades via namnen på texterna. Några kan vara andra meddelanden än fel. Det fungerar ändå.", "The file has no source code, so the error messages were found through the names of the texts. Some may be messages other than errors. It still works."] }
    ],
    next: [
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Se möjlig orsak i en felrapport.", "See the possible cause in a bug report."]
    ]
  };
};
