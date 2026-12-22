// Dokumentmallar. Etiketter från template.* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-mallar.html", cat: "doc",
    title: ["Dokumentmallar", "Document templates"],
    desc: ["Guide: ge dokumenten från BC Process Studio er logotyp, färg, typsnitt, sidfot och avsnitt med dokumentmallar.",
      "Guide: give BC Process Studio documents your logo, colour, font, footer and sections with document templates."],
    lead: ["Mallen bestämmer hur dokumenten ser ut och vilka avsnitt de har. Gör den en gång, så får alla nya dokument ert utseende.",
      "The template decides how documents look and which sections they have. Make it once, and every new document gets your look."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För den som äger dokumentens utseende", "For whoever owns the documents' look"],
    sections: [
      { id: "skapa", title: ["Gör en egen mall", "Make your own template"], body:
        duo(txt(steps([
            ["Öppna Dokumentbiblioteket och välj <b>Inställningar</b>.", "Open the Document Library and choose <b>Settings</b>."],
            ["Under <b>Dokumentmallar</b>: välj en inbyggd mall och sedan <span class=\"ui\">Kopiera och redigera</span>. Inbyggda mallar kan inte ändras.", "Under <b>Document templates</b>: choose a built-in template, then <span class=\"ui\">Copy and edit</span>. Built-in templates cannot be changed."],
            ["Ge mallen ett namn, till exempel ert företagsnamn.", "Give the template a name, for example your company name."]
          ]), p("Mallen BC Process Studio, och mallar som bygger på den, börjar med titeln och visar text och skärmbild bredvid varandra. Minimal och Corporate har försättsblad och skärmbilder i full bredd.", "The BC Process Studio template, and templates made from it, start with the title and show text and screenshot side by side. Minimal and Corporate have a cover page and screenshots at full width."), p("Allt sparas medan du arbetar. Förhandsvisningen visar direkt hur dokumentet börjar i Word.", "Everything is saved as you work. The preview shows right away how the document starts in Word.")),
          fig("mallar-redigera", `<div class="xp"><div class="xp-top">${t("← Alla mallar", "← All templates", "small")}<span class="sp"></span>${t("Gör till standard", "Make default", "span", 'class="xb pin" data-pin="3"')}</div>
            <div class="xp-body" style="grid-template-columns:1fr 1fr">
              <div style="display:grid;gap:8px;align-content:start">
                <span class="xf">${t("Mallens namn", "Template name")}<i>Contoso</i></span>
                <span class="xf">${t("Logotyp", "Logo")}<i>${t("Välj logotyp…", "Choose logo…")}</i></span>
                <span class="xf pin" data-pin="1">${t("Färg", "Colour")}<span class="sw"><i style="background:#008489"></i><i class="on" style="background:#6d28d9"></i><i style="background:#0f6cbd"></i><i style="background:#b42318"></i></span></span>
                <span class="xf">${t("Sidfot", "Footer")}<i>{dokument} · {datum} · {sida}</i></span>
              </div>
              <div class="doc pin" data-pin="2" style="--doc:#6d28d9;padding:10px 12px"><div class="hd"><span class="logo"></span>Contoso</div>${t("Skapa inköpsorder", "Create purchase order", "h5")}${t("Syfte", "Purpose", "h6")}<p style="height:30px;background:repeating-linear-gradient(#e2e8ee 0 2px,transparent 2px 8px)"></p><div class="ft"><span>Contoso</span><span>1</span></div></div>
            </div></div>`,
            "Färg (1) syns direkt i förhandsvisningen (2). Gör till standard (3) ger nya dokument mallen.", "The colour (1) shows right away in the preview (2). Make default (3) gives new documents the template."))
      },
      { id: "utseende", title: ["Utseende", "Look"], body:
        `<div class="tips">
          <div>${t("Logotyp", "Logo", "h3")}${p("PNG, JPG, SVG eller WebP, högst 2 MB. Visas i sidhuvudet på varje sida och större på första sidan.", "PNG, JPG, SVG or WebP, at most 2 MB. Shown in the header of every page and larger on the first page.")}</div>
          <div>${t("Företagsnamn", "Company name", "h3")}${p("Visas i sidhuvudet på varje sida och på första sidan.", "Shown in the header of every page and on the first page.")}</div>
          <div>${t("Färg och typsnitt", "Colour and font", "h3")}${p("Välj en färg eller en egen. Är den för ljus görs den mörkare i dokumentet så att texten går att läsa.", "Choose a colour or your own. If it is too light, it is darkened in the document so the text stays readable.")}</div>
          <div>${t("Sidfot", "Footer", "h3")}${p("Skriv {dokument}, {datum} eller {sida} för dokumentets namn, datumet och sidnumret.", "Type {document}, {date} or {page} for the document's name, the date and the page number.")}</div>
        </div>`
      },
      { id: "avsnitt", title: ["Avsnitt och standardtexter", "Sections and default texts"], body:
        duo(txt(
          p("Under <b>Avsnitt i dokumentet</b> väljer du vad dokumentet innehåller: titel eller försättsblad, innehållsförteckning, syfte, förutsättningar, förväntat resultat och versionshistorik. Arbetsgången är alltid med.",
            "Under <b>Sections in the document</b> you choose what the document contains: title or cover page, table of contents, purpose, prerequisites, expected result and revision history. The workflow is always included."),
          p("Ett avsnitt du tar bort försvinner bara ur dokumentet. Det som står i det finns kvar och visas igen om du markerar avsnittet.",
            "A section you remove only disappears from the document. What it contains is kept and shown again if you select the section."),
          p("<b>Standardtext för Syfte</b> och <b>Förväntat resultat</b> används i dokument som saknar egen text.",
            "<b>Default text for Purpose</b> and <b>Expected result</b> are used in documents that have no text of their own.")),
          fig("mallar-avsnitt", `<div class="xp"><div class="xp-body">${t("Avsnitt i dokumentet", "Sections in the document", "b")}
            <span class="xc"><i class="y">✓</i>${t("Titel eller försättsblad", "Title or cover page")}</span>
            <span class="xc"><i class="y">✓</i>${t("Innehållsförteckning", "Table of contents")}</span>
            <span class="xc"><i class="y">✓</i>${t("Syfte", "Purpose")}</span>
            <span class="xc"><i></i>${t("Förutsättningar", "Prerequisites")}</span>
            <span class="xc"><i class="y">✓</i>${t("Arbetsgång (alltid med)", "Workflow (always included)")}</span>
            <span class="xc"><i class="y">✓</i>${t("Förväntat resultat", "Expected result")}</span>
            <span class="xc"><i></i>${t("Versionshistorik", "Revision history")}</span></div></div>`,
            "Avsnitt utan bock visas inte i dokumentet.", "Sections without a tick are not shown in the document."))
      },
      { id: "anvand", title: ["Använd mallen", "Use the template"], body:
        txt(steps([
          ["Välj <span class=\"ui\">Gör till standard</span>, så får alla nya dokument mallen.", "Choose <span class=\"ui\">Make default</span>, and every new document gets the template."],
          ["Befintliga dokument byter mall med <b>Mall</b> i biblioteket. Markera flera dokument och välj <span class=\"ui\">Ändra taggar, mall och författare</span> för att byta på en gång.", "Existing documents change template with <b>Template</b> in the library. Select several documents and choose <span class=\"ui\">Change tags, template and author</span> to change them all at once."],
          ["Ändrar du en mall syns det direkt i alla dokument som använder den. Innehållet i dokumenten ändras inte.", "If you change a template, it shows right away in every document that uses it. The documents' content does not change."]
        ]))
      },
      { id: "dela", title: ["Ge mallen till kollegor", "Give the template to colleagues"], body:
        txt(p("Mallarna följer med när du exporterar eller synkroniserar dokument. Vill du ge en mall till en kollega öppnar du mallen och väljer <span class=\"ui\">Spara som fil</span>. Kollegan väljer <span class=\"ui\">Importera mall…</span>.",
          "Templates come along when you export or synchronize documents. To give a template to a colleague, open the template and choose <span class=\"ui\">Save as file</span>. The colleague chooses <span class=\"ui\">Import template…</span>."),
          p("Finns mallen redan hos kollegan får hen välja mellan <span class=\"ui\">Behåll båda</span> och <span class=\"ui\">Ersätt min mall</span>, och ser vilken som ändrades senast.",
            "If the colleague already has the template, they choose between <span class=\"ui\">Keep both</span> and <span class=\"ui\">Replace my template</span>, and see which one was changed last.")) +
        note("<b>Ta bort mallen</b> går inte att ångra. Dokument som använder den får en annan mall, men deras innehåll ändras inte.", "<b>Remove template</b> cannot be undone. Documents that use it get another template, but their content does not change.", true)
      }
    ],
    faq: [
      { q: ["Logotypen går inte att lägga till", "The logo cannot be added"], says: ["Mallen visar: ”Bilden är större än 2 MB.”", "The template shows: “The image is larger than 2 MB.”"],
        a: ["Välj en mindre bild i PNG, JPG, SVG eller WebP. En logotyp på några hundra pixlar räcker.", "Choose a smaller PNG, JPG, SVG or WebP image. A logo a few hundred pixels wide is enough."] },
      { q: ["Mallen finns inte på den här datorn", "The template is not on this computer"],
        a: ["Dokumentet kommer från en kollega vars mall du inte har. Det visas med en annan mall tills du importerar mallen eller synkar biblioteket.", "The document comes from a colleague whose template you do not have. It is shown with another template until you import the template or sync the library."] },
      { q: ["Innehållsförteckningen är tom i Word", "The table of contents is empty in Word"],
        a: ["Svara Ja när Word frågar om fälten ska uppdateras, så fylls den i.", "Answer Yes when Word asks whether to update the fields, and it is filled in."] }
    ],
    next: [
      ["guide-word.html", "Word, PDF och dokumentspråk", "Word, PDF and document language", "Hämta dokumentet med den nya mallen.", "Download the document with the new template."],
      ["guide-bibliotek.html", "Dokumentbiblioteket", "The Document Library", "Byt mall på många dokument på en gång.", "Change the template of many documents at once."]
    ]
  };
};
