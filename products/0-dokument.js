const pic = require("../products-art");
// Produktsidan Processdokument. Funktionerna beskrivs som i guiderna (guides/01–06, 12).
module.exports = ({ t }) => {
  const form = (name, tSv, tEn, pSv, pEn) => `<figure>${pic[name]}<figcaption>${t(tSv, tEn, "h3")}${t(pSv, pEn, "p")}</figcaption></figure>`;
  const step = (n, sv, en) =>
    `<li><span class="n">${n}</span>${t(sv, en)}</li>`;
  return {
    file: "processdokument.html", cls: "p-doc", current: "doc",
    seo: ["Processdokumentation i Business Central", "Business Central process documentation"],
    title: ["Processdokument", "Process documents"],
    desc: ["Dokumentera processer i Business Central medan du arbetar. Få en instruktion med steg och skärmbilder som Word, PDF, interaktiv guide eller lathund.",
      "Record a process in Business Central and get a finished document with steps, screenshots and highlights. Review it, export it to Word, PDF, an interactive guide or a quick card, or share it as a link."],
    eyebrow: ["Processdokumentation i Business Central", "Business Central process documentation"],
    h1: ["Färdiga processdokument medan du arbetar", "Finished process documents while you work"],
    lead: ["Spela in en process i Business Central. Du får steg, skärmbilder och markeringar, redo att granska och dela.",
      "Record a process in Business Central. You get steps, screenshots and highlights, ready to review and share."],
    guide: ["guide-dokumentera.html", "Läs guiden", "Read the guide"],
    exLabel: ["Exempel på ett processdokument med steg och skärmbild", "Example of a process document with steps and a screenshot"],
    example: `<div class="ex-dhead"><span class="ex-logo"></span><div><h3>${t("Skapa och bokföra försäljningsorder", "Create and post a sales order")}</h3>
      <p class="sub">Testbolaget AB · ${t("Version 3", "Version 3")} · ${t("Granskad 2026-12-02", "Reviewed 2026-12-02")}</p></div></div>
      <div class="ex-doc">
        <div>
          <p class="ex-dsec">${t("1. Skapa order", "1. Create the order")}</p>
          <ol class="ex-dsteps">
            ${step(1, "Öppna sidan <b>Försäljningsorder</b> och välj <b>Ny</b>.", "Open the <b>Sales Orders</b> page and choose <b>New</b>.")}
            ${step(2, "Ange kunden i fältet <b>Kundnamn</b>.", "Enter the customer in the <b>Customer Name</b> field.")}
            ${step(3, "Ange <b>Artikelnr</b> och <b>Antal</b> på raden.", "Enter the <b>Item No.</b> and <b>Quantity</b> on the line.")}
            ${step(4, "Välj <b>Bokför…</b> och sedan <b>Leverera och fakturera</b>.", "Choose <b>Post…</b> and then <b>Ship and Invoice</b>.")}
          </ol>
        </div>
        <div class="ex-shot bf" aria-hidden="true">
          <div class="bf-bar">Dynamics 365 Business Central</div>
          <div class="bf-body">
            <p class="bf-title">${t("Försäljningsorder · Ny", "Sales Order · New")}</p>
            <div class="bf-acts"><span>${t("Bokför", "Post")}</span><span>${t("Släpp", "Release")}</span><span>${t("Fler alternativ", "More options")}</span></div>
            <p class="bf-sec">${t("Allmänt", "General")}</p>
            <div class="bf-grid">
              <div class="bf-f"><span>${t("Kundnr", "Customer No.")}</span><i>10000</i></div>
              <div class="bf-f hit"><span>${t("Kundnamn", "Customer Name")}</span><i>Demokund AB</i></div>
              <div class="bf-f"><span>${t("Orderdatum", "Order Date")}</span><i>2026-12-09</i></div>
              <div class="bf-f"><span>Status</span><i>${t("Öppen", "Open")}</i></div>
            </div>
            <p class="bf-sec">${t("Rader", "Lines")}</p>
            <div class="bf-lines"><span>${t("Nr", "No.")}</span><span>${t("Beskrivning", "Description")}</span><span>${t("Antal", "Quantity")}</span><span>1000</span><span>${t("Cykel, standard", "Bicycle, standard")}</span><span>5</span></div>
          </div>
        </div>
      </div>`,
    blocks: [
      { type: "steps", title: ["Från inspelning till färdigt dokument", "From recording to finished document"], items: [
        ["Spela in", "Record", "Välj Dokumentera en process och arbeta som vanligt. Stegen visas i panelen bredvid medan du spelar in.",
          "Choose Document a process and work as usual. The steps show in the panel beside it while you record.", "record"],
        ["Granska", "Review", "Skriv om, slå ihop och flytta steg, byt skärmbild och rita på bilderna. Godkänn varje steg.",
          "Rewrite, merge and move steps, change screenshots and draw on the images. Approve each step.", "review"],
        ["Dela", "Share", "Exportera till Word eller PDF med er mall, dela som länk eller låt dokumentet guida en kollega i Business Central.",
          "Export to Word or PDF with your template, share it as a link or let the document guide a colleague in Business Central.", "share"]
      ] },
      { type: "html", id: "former", alt: true, title: ["En inspelning, sex sätt att använda den", "One recording, six ways to use it"],
        lead: ["Du granskar dokumentet en gång och väljer sedan formen som passar läsaren.", "You review the document once and then choose the form that suits the reader."],
        html: `<div class="forms">
            ${form("word", "Word och PDF med er mall", "Word and PDF with your template", "Titel och steg redan på första sidan, med text och skärmbild bredvid varandra. Er logotyp, färg, typsnitt och sidfot. PDF-filen har bokmärken för rubriker och steg.", "Title and steps already on the first page, with text and screenshot side by side. Your logo, colour, font and footer. The PDF has bookmarks for headings and steps.")}
            ${form("link", "Dela som länk", "Share as a link", "Dokumentet läggs i din OneDrive, och kollegor läser det i webbläsaren utan att installera något.", "The document goes to your OneDrive, and colleagues read it in the browser without installing anything.")}
            ${form("guide", "Interaktiv guide", "Interactive guide", "Kollegan öppnar filen i webbläsaren och övar i skärmbilderna, utan licens eller internet.", "A colleague opens the file in the browser and practises in the screenshots, without a license or internet.")}
            ${form("card", "Lathund på en A4-sida", "Quick card on one A4 page", "Upp till tolv steg som numrerade rutor med bild, att skriva ut och ha bredvid skärmen.", "Up to twelve steps as numbered tiles with pictures, to print and keep beside the screen.")}
            ${form("book", "Handbok med flera processer", "Handbook of several processes", "Gör processerna till kapitel i samma fil, med innehållsförteckning, inledning och egen text före varje kapitel.", "Turn the processes into chapters of one file, with a table of contents, an introduction and your own text before each chapter.")}
            ${form("lead", "Guidning i Business Central", "Guidance in Business Central", "Dokumentet ringar in fältet eller knappen för varje steg och går vidare när steget är gjort.", "The document circles the field or button for each step and moves on when the step is done.")}
          </div>` },
      { type: "html", id: "interaktiv-guide", title: ["Samma dokument blir en guide att öva i", "The same document becomes a guide to practise in"],
        lead: ["Exportera en interaktiv guide som kollegan öppnar i sin webbläsare, utan BC Process Studio, licens eller internet. Klicka sig igenom, spela upp eller öva själv.",
          "Export an interactive guide that a colleague opens in the browser, without BC Process Studio, a license or an internet connection. Click through it, play it or practise."],
        html: `<div class="p-ex ex-guide" role="group">
          <div class="ex-gside">
            ${t("Exempel", "Example", "span", 'class="ex"')}
            ${t("Övning, steg 2 av 4", "Practice, step 2 of 4", "p", 'class="sub"')}
            <h3>${t("Ange kunden i fältet Kundnamn.", "Enter the customer in the Customer Name field.")}</h3>
            ${t("Klicka i bilden där du skulle göra det.", "Click the picture where you would do it.", "p")}
            ${t("✓ Rätt!", "✓ Right!", "span", 'class="st ok"')}
          </div>
          <div class="bf" aria-hidden="true">
            <div class="bf-bar">Dynamics 365 Business Central</div>
            <div class="bf-body">
              <p class="bf-title">${t("Försäljningsorder · Ny", "Sales Order · New")}</p>
              <div class="bf-acts"><span>${t("Bokför", "Post")}</span><span>${t("Släpp", "Release")}</span></div>
              <div class="bf-f"><span>${t("Kundnr", "Customer No.")}</span><i>10000</i></div>
              <div class="bf-f hit"><span>${t("Kundnamn", "Customer Name")}</span><i>Demokund AB</i></div>
              <div class="bf-f"><span>${t("Orderdatum", "Order Date")}</span><i>2026-12-09</i></div>
            </div>
          </div>
        </div>
        <p class="ex-more">${t("Läs mer om interaktiv guide och lathund →", "Read more about the interactive guide and quick card →", "a", 'class="more" href="guide-interaktiv.html"')}</p>
        <p class="ex-more">${t("Ska någon lära sig flera processer i ordning? Se Utbildning →", "Should someone learn several processes in order? See Training →", "a", 'class="more" href="utbildning.html"')}</p>` },
      { type: "feats", alt: true, title: ["Dokumentation som går att hålla aktuell", "Documentation you can keep up to date"], items: [
        ["Nytt sedan förra versionen", "New since the previous version", "En ny version börjar med en tabell över steg som är nya, ändrade, flyttade eller borttagna.",
          "A new version starts with a table of steps that are new, changed, moved or removed."],
        ["Utkast eller utgiven", "Draft or published", "Filerna är märkta som utkast tills du ger ut en version. Då vet läsaren vilken som gäller.",
          "The files are marked as a draft until you publish a version, so the reader knows which one applies."],
        ["Dokumentbibliotek", "Document library", "Hitta, ordna i mappar, arkivera och synka dokumenten med kollegor.",
          "Find, organise in folders, archive and sync the documents with colleagues."],
        ["Åtta språk", "Eight languages", "Skriv om dokumentet på ett annat språk, med de namn Business Central själv använder.",
          "Rewrite the document in another language, with the names Business Central itself uses."],
        ["Originalet sparas", "The original is kept", "Inspelningen finns kvar, så dokumentet kan alltid skrivas om från den.",
          "The recording is kept, so the document can always be rewritten from it."]
      ] }
    ],
    next: { title: ["Nästa steg: gör dokumentet till ett test", "Next step: turn the document into a test"],
      text: ["Samma inspelning blir ett test som kan köras bredvid Business Central.", "The same recording becomes a test that can run beside Business Central."],
      href: "tester.html", label: ["Läs om tester →", "Read about tests →"] }
  };
};
