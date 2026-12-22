// Språk och inställningar. Etiketter från settings.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-sprak.html", cat: "admin",
    title: ["Språk och inställningar", "Language and settings"],
    desc: ["Guide: välj språk för BC Process Studio och för dokumenten, utseende och inställningar för skärmbilder.",
      "Guide: choose the language for BC Process Studio and for the documents, the appearance and the settings for screenshots."],
    lead: ["BC Process Studio har två språk: ett för tillägget du arbetar i och ett för dokumenten du skapar. Du kan arbeta på svenska och skriva dokument på engelska.",
      "BC Process Studio has two languages: one for the extension you work in and one for the documents you create. You can work in Swedish and write documents in English."],
    time: ["ca 2 minuter att läsa", "about 2 minutes to read"],
    who: ["För alla", "For everyone"],
    sections: [
      { id: "sprak", title: ["Två språk", "Two languages"], body:
        duo(txt(steps([
            ["Klicka på BC Process Studio-knappen och öppna språkinställningarna, eller välj <b>Inställningar</b> i Dokumentbiblioteket.", "Click the BC Process Studio button and open the language settings, or choose <b>Settings</b> in the Document Library."],
            ["<b>Gränssnittsspråk</b> ändrar språket i BC Process Studio. Inspelat innehåll och dokument påverkas inte.", "<b>Interface language</b> changes the language in BC Process Studio. Recorded content and documents are not affected."],
            ["<b>Dokumentspråk</b> är språket nya dokument och felrapporter får. Business Central-namnen skrivs som Business Central visar dem på det språket.", "<b>Document language</b> is the language new documents and bug reports get. Business Central names are written as Business Central shows them in that language."]
          ]), p("Ändringar sparas direkt.", "Changes are saved automatically.")),
          fig("sprak-installningar", `<div class="xp"><div class="xd" style="margin:12px">${t("Språkinställningar", "Language settings", "h4")}
            <span class="xf">${t("Gränssnittsspråk", "Interface language")}<i>Svenska ▾</i>${t("Ändrar språket i BC Process Studio.", "Changes the language in BC Process Studio.", "small")}</span>
            <span class="xf">${t("Dokumentspråk", "Document language")}<i>English (United States) ▾</i>${t("Standardspråk för nya processdokument.", "Default language for new process documents.", "small")}</span>
            ${t("Ändringar sparas direkt.", "Changes are saved automatically.", "p")}
            <div class="xbtns">${t("Klar", "Done", "span", 'class="xb pri"')}</div></div></div>`,
            "Två oberoende val: tilläggets språk och dokumentens språk.", "Two independent choices: the extension's language and the documents' language."))
      },
      { id: "sprakval", title: ["Vilka språk finns?", "Which languages are there?"], body:
        txt(p("Svenska, engelska, franska, tyska, spanska, danska, finska och norska (bokmål), både för tillägget och för dokumenten. Ett dokument som redan finns kan byta språk i granskningen. Se <a href=\"guide-word.html#sprak\">Byt dokumentets språk</a>.",
          "Swedish, English, French, German, Spanish, Danish, Finnish and Norwegian (Bokmål), both for the extension and for the documents. An existing document can change language in the review. See <a href=\"guide-word.html#sprak\">Change the document's language</a>.")) +
        note("Text du har skrivit själv, värden från Business Central och felmeddelanden översätts aldrig. De står kvar som de skrevs.", "Text you wrote yourself, values from Business Central and error messages are never translated. They stay as they were written.")
      },
      { id: "utseende", title: ["Utseende", "Appearance"], body:
        txt(p("Under <b>Utseende</b> väljer du <b>Ljust</b>, <b>Mörkt</b> eller <b>Följ systemet</b>. Det gäller direkt för alla sidor i BC Process Studio i den här webbläsaren.",
          "Under <b>Appearance</b> you choose <b>Light</b>, <b>Dark</b> or <b>Follow system</b>. It applies right away to every BC Process Studio page in this browser."))
      },
      { id: "skarmbilder", title: ["Skärmbilder", "Screenshots"], body:
        `<div class="tips">
          <div>${t("Klickmarkeringar under inspelning", "Click highlights while recording", "h3")}${p("Ramar kort in kontrollen du klickar på, så att du ser att klicket kom med. Markeringarna syns inte i skärmbilderna.", "Briefly outlines the control you click, so you see the click was captured. The highlights are not in the screenshots.")}</div>
          <div>${t("Markera den klickade kontrollen", "Outline the clicked control", "h3")}${p("Nya dokument får en röd ram runt kontrollen varje steg klickade på, skrev i eller valde. Du kan flytta eller ta bort den i granskningen.", "New documents get a red frame around the control each step clicked, typed in or chose. You can move or remove it in the review.")}</div>
          <div>${t("Zooma in på markeringen", "Zoom in on the mark", "h3")}${p("Dokumentet visar delen av skärmbilden runt markeringarna, så att texten går att läsa.", "The document shows the part of the screenshot around the marks, so the text is readable.")}</div>
        </div>`
      },
      { id: "last", title: ["En inställning är nedtonad", "A setting is greyed out"], body:
        txt(p("Står det ”Inställd av din organisation.” under en inställning har er IT-administratör bestämt den för alla. Be administratören om den behöver ändras.",
          "If it says “Set by your organization.” under a setting, your IT administrator has decided it for everyone. Ask the administrator if it needs to change."))
      }
    ],
    next: [
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Byt språk på ett dokument som redan finns.", "Change the language of an existing document."],
      ["guide-integritet.html", "Integritet och maskering", "Privacy and masking", "Vad som stannar på datorn.", "What stays on the computer."]
    ]
  };
};
