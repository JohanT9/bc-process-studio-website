// Bilderna i guiderna, en funktion per bild. Namnet är bildens data-shot. Guiden hämtar bilden med
// fig("namn", bildtext); i guide-spela-in.html, som är handskriven, sätter build-guides.js in den.
// När programmet ändras: ändra här, jämför med programmet och kör node build-guides.js.
module.exports = h => {
  const { t, chrome } = h;
  const u = require("./guide-ui")(h);
  const { a, cur, btn, chip, field, check, bc, say, pic, win, app, dlg, foot, h1, card, review, stepCard, stepList, popup, idle, opt, optDoc, optBug, optLib, panel, sec, live, chips, waiting, beside, paper, dstep, radios } = u;
  const title = (tag = "span", attrs = "") => t("Skapa och släppa inköpsorder", "Create and release a purchase order", tag, attrs);
  const lang = t("Svenska", "English");
  const row = (inner, cls = "", i = 0) => `<div class="rw ${cls}" ${a(i)}>${inner}</div>`;

  // Processerna i exemplen.
  const P = {
    po: ["Skapa och släppa inköpsorder", "Create and release a purchase order"],
    rec: ["Ta emot varor", "Receive goods"],
    so: ["Skapa försäljningsorder", "Create a sales order"],
    inv: ["Bokföra kundfaktura", "Post a sales invoice"],
    pay: ["Betala leverantörer", "Pay vendors"],
    inven: ["Inventera lagret", "Count the inventory"],
    ret: ["Registrera retur", "Register a return"],
    cust: ["Lägga upp ny kund", "Create a new customer"],
    close: ["Stänga perioden", "Close the period"]
  };
  const name = (k, tag = "b", attrs = "") => t(P[k][0], P[k][1], tag, attrs);

  // Ett val i en dialog, med förklaring under när programmet har en.
  const option = (on, sv, en, i, note = "") => `<div class="ro${on ? " on" : ""}" ${a(i)}><i></i><div>${t(sv, en, "b")}${note}</div></div>`;

  // Spara inspelningen: samma ruta i två guider.
  const saveForm = () => beside(panel("rec", "04:12", `${t("Spara inspelningen", "Save the recording", "h4")}
      ${field("Namn", "Name", title(), { help: ["Ange namnet som ska visas i Dokumentbiblioteket.", "Enter the name to display in the Document Library."] })}
      ${field("Dokumentspråk", "Document language", lang, { sel: 1 })}
      ${t("Inspelningen fortsätter tills du sparar.", "The recording continues until you save.", "p", 'class="mu"')}`,
    btn("Fortsätt spela in", "Continue recording") + btn("Spara och stoppa", "Save and stop", "pri", { hit: 1 }) + btn("Ta bort inspelningen", "Delete recording", "lnk red"), "white"), "card", "", { val: { released: 1 } });
  const start = () => popup(idle + optDoc({ pin: 2, hit: 1 }) + optBug() + optLib(), { pin: 1 });

  // Testpanelen: ett steg i taget.
  const testPanel = ({ n, key, done, bar = "", now = "", result = 0, hit, exp }) => panel("", "", `${title("h4")}
      <div>${t(`Steg ${n} av 5`, `Step ${n} of 5`, "b")}${t(`${done + 1} godkända, 0 underkända, 0 överhoppade, ${4 - done} ej testade`, `${done + 1} passed, 0 failed, 0 skipped, ${4 - done} not run`, "small")}</div>
      ${t("Sparat automatiskt", "Saved automatically", "small")}${bar}
      <div class="cd one" ${a(1)}><div>${t(`Steg ${n}`, `Step ${n}`, "small", 'class="stn"')}${say(key, "p")}</div>${now ? `<b class="now">${now}</b>` : ""}
        ${exp ? `<div>${t("Förväntat resultat", "Expected result", "b", 'class="lb"')}<p>${exp}</p></div>` : ""}
        ${t(`Resultat för steg ${n}`, `Result for step ${n}`, "b", 'class="lb"')}${radios(result, undefined, undefined, hit)}
        ${t("Kommentar", "Comment", "b", 'class="lb"')}<span class="in ta"></span>${btn("Ta skärmbild", "Take screenshot", "sm")}</div>
      <div class="nv2">${btn("Föregående", "Previous")}${btn("Nästa", "Next")}</div>`);

  // En av flera rader med testdata: raden högst upp, och värdet i steget.
  const ROW2 = `<div class="vb">${t("Rad 2 av 3", "Row 2 of 3", "b")}${t("Leverantörsnr: 20000", "Vendor No.: 20000")}</div>`, NOW2 = t("Nu: 20000 (2 av 3)", "Now: 20000 (2 of 3)");

  // Testprotokollet: svaret, uppgifterna, tabellen och underskriften.
  const protocol = (bad, answer, sub, table, strip = "") => paper(`${t("Testprotokoll", "Test protocol", "div", 'class="ey"')}${title("h5")}
      <div class="ans ${bad ? "bad" : "good"}" ${a(1)}><i>${bad ? "✕" : "✓"}</i><div>${answer}${sub}${strip}</div></div>
      <div class="fa"><div>${t("Testare", "Tester", "small")}<b>Anna Berg</b></div><div>${t("Testad miljö", "Environment tested", "small")}<b>Sandbox, BC 28</b></div><div>${t("Uppdaterad", "Updated", "small")}<b>2026-11-22</b></div></div>
      ${table}
      ${[["Testat av", "Tested by"], ["Godkänt av", "Approved by"]].map(([s, e]) => `<div class="sg">${t(s, e, "b")}${t("Namn", "Name", "small")}${t("Datum", "Date", "small")}${t("Underskrift", "Signature", "small")}</div>`).join("")}`);

  // Översikt: ringen och kurvan.
  const ring = (n, all) => `<div class="rg" style="--p:${Math.round(n / all * 100)}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="50" pathLength="100" class="on"/></svg><div><b>${n}</b>${t(`av ${all} klara`, `of ${all} ready`, "small")}</div></div>`;
  const curve = () => `<div class="cv2"><b>${t("Så går testningen", "How testing is going")}</b><svg viewBox="0 0 320 116">
      <path d="M10 14h300" class="top"/>${t("Alla processer", "All processes", "text", 'x="10" y="10" font-size="8.500"')}
      <path d="M10 92L40 92L40 75L78 75L78 49L112 49L112 31L150 31L150 92z" class="ar"/><path d="M10 92L40 92L40 75L78 75L78 49L112 49L112 31L150 31" pathLength="100" class="ln"/>
      <path d="M150 31L282 14" class="fc"/><circle cx="150" cy="31" r="4"/>${t("7 godkända i dag", "7 passed today", "text", 'x="158" y="49" font-size="9" class="k"')}
      <path d="M282 14v82" class="gl"/><path d="M10 96h300" class="bs2"/>${t("10 nov.", "10 Nov", "text", 'x="10" y="109" font-size="8.500"')}${t("24 nov.", "24 Nov", "text", 'x="150" y="109" font-size="8.500" text-anchor="middle"')}${t("Go-live 7 dec.", "Go-live 7 Dec", "text", 'x="306" y="109" font-size="8.500" text-anchor="end" class="k"')}</svg></div>`;
  const TILES = { ok: ["✓", "Klar", "Ready"], rev: ["✎", "Slutför granskningen", "Complete the review"], test: ["", "Testa", "Test"], fix: ["✕", "Rätta fel", "Fix failures"] };
  const map = list => `<div class="mp">${list.map(([k, s], i) => `<div class="${s}" ${a(i)}><i>${TILES[s][0]}</i>${name(k)}${t(TILES[s][1], TILES[s][2], "small")}</div>`).join("")}</div>`;

  // Biblioteket
  const icon = { doc: u.doc, bug: u.bug, folder: '<svg class="di" viewBox="0 0 24 24"><path d="M3 7h7l2 2h9v10H3z"/></svg>' };
  const lib = (ic, head, meta, chipsHtml, act, i, cls = "") => `<div class="rw lb1 ${cls}" ${a(i)}><span class="ic">${icon[ic]}</span><div class="gr">${head}<small>${meta}</small><div class="r">${chipsHtml}</div></div><div class="r act">${act}</div></div>`;
  const dotsBtn = '<span class="b sm">···</span>';

  const suiteRow = (k, ok, who, change, i, steps) => `<div class="rw su ${ok ? "ok" : "bad"}" ${a(i)}><div class="gr">${name(k)}<small>${ok ? t("Godkänt", "Passed", "b", 'class="y"') : t("Underkänt", "Failed", "b", 'class="x"')} · ${t(`Testade steg: ${steps} av ${steps}`, `Steps tested: ${steps} of ${steps}`)} · ${change}</small>${t(`Tilldelad: ${who}`, `Assigned to: ${who}`, "small")}</div>${btn("Tilldela", "Assign", "sm")}${btn("Öppna testet", "Open test", "sm")}</div>`;

  return {
    // ---- Dokumentera
    "dokumentera-starta": start,
    "dokumentera-spara": saveForm,
    "dokumentera-granska": () => review("review", btn("Nästa ogranskade", "Next unreviewed", "out") + btn("Exportera och dela…", "Export and share…") + btn("Dokumentinformation", "Document information"),
      `<div class="pad">${stepCard(3, "vendor", { below: btn("Godkänn och nästa", "Approve and next", "pri", { hit: 1, pin: 1 }) + btn("Lägg till kommentar", "Add comment", "sm") })}</div>`),

    // ---- Granska
    "granska-oversikt": () => review("review", btn("Nästa ogranskade", "Next unreviewed", "out") + '<span class="b off">↶</span><span class="b off">↷</span>' + btn("Exportera och dela…", "Export and share…") + btn("Dokumentinformation", "Document information") + `<span class="sp"></span>${btn("Fler åtgärder ▾", "More actions ▾")}`,
      `<div class="two">${stepList([[1, "open"], [2, "create"], [3, "vendor"], [4, "qty"], [5, "release"]], 3, 2)}<div class="pad">${stepCard(3, "vendor", { below: btn("Godkänn och nästa", "Approve and next", "pri", { hit: 1, pin: 1 }) + btn("Lägg till kommentar", "Add comment", "sm") })}</div></div>`),
    "granska-text": () => win(`<div class="pad">${stepCard(3, "vendor", {
      text: `<div class="ed">${t("Ange leverantörens nummer i <i>Leverantörsnr</i>. Numret står på offerten.", "Enter the vendor's number in <i>Vendor No.</i> The number is on the quote.")}<i class="caret"></i></div>`,
      below: `<div class="r"><span class="b sm"><b>${t("F", "B")}</b></span><span class="b sm"><i>${t("K", "I")}</i></span>${btn("Dela vid markören", "Split at cursor", "sm")}</div>${btn("Godkänn och nästa", "Approve and next", "pri")}` })}</div><div class="fo">${t("Ändringar sparas lokalt i webbläsaren.", "Changes are saved locally in this browser.")}</div>`),
    "granska-bild": () => win(`<div class="rh">${t("Redigera bild för steg 3", "Edit image for step 3", "b")}<span class="r">${btn("Avbryt", "Cancel")}${btn("Klar", "Done")}</span></div>
      <div class="tl">${btn("Rektangel", "Rectangle", "pri")}${btn("Pil", "Arrow")}${btn("Ta bort markering", "Delete annotation")}<span class="sp"></span>${t("Zoom i dokumentet", "Zoom in the document", "b")}${btn("Automatisk", "Automatic")}${btn("Hela bilden", "Whole image")}${btn("Eget utsnitt", "Own selection", "pri")}</div>
      <div class="ann">${bc("card", "vendor")}<svg viewBox="0 0 320 180"><path fill-rule="evenodd" d="M0 0h320v180H0zM8 62h176v52H8z" class="sh"/><rect x="8" y="62" width="176" height="52" class="cr"/><rect x="82" y="77" width="74" height="12" rx="1.500" class="bx"/><path d="M178 106L160 88M160 88l7.500 1M160 88l1 7.500" class="aw"/></svg><i class="pn1 pin" data-pin="1"></i><i class="pn2 pin" data-pin="2"></i>${cur}</div>`),

    // ---- Dokumentet
    "word-dokument": () => paper(`<div class="dh"><span class="lo">Kund AB</span>${t("Arbetsinstruktion", "Work instruction", "div", 'class="ey"')}</div>${title("h5")}
      <div class="fa"><div>${t("Version", "Version", "small")}<b>1.0</b></div><div>${t("Datum", "Date", "small")}<b>2026-11-22</b></div><div>${t("Steg", "Steps", "small")}<b>5</b></div></div>
      ${t("Arbetsgång", "Workflow", "h6")}${dstep(1, "create")}${dstep(2, "vendor")}${dstep(3, "release")}<div class="pf2"><span>BC Process Studio</span>${t("Sida 1 av 3", "Page 1 of 3")}</div>`),
    "word-sprak": () => win(`<div class="rh">${t("Dokumentinformation", "Document information", "b")}</div><div class="pad">${field("Dokumentspråk", "Document language", "English", { sel: 1, hit: 1 })}
      <div class="ba"><div class="cd">${chip("Svenska", "Swedish", "gray")}<p>Ange <b>10000</b> i <i>Leverantörsnr</i>.</p><p>Välj <i>Släpp</i> på sidan <i>Inköpsorder</i>.</p></div><i class="arr">→</i><div class="cd hi" ${a(2)}>${chip("Engelska", "English", "teal")}<p>Enter <b>10000</b> in <i>Vendor No.</i></p><p>Choose <i>Release</i> on the <i>Purchase Order</i> page.</p></div></div></div>`),
    "mallar-redigera": () => app("set", `<div class="r">${btn("← Alla mallar", "← All templates", "lnk")}${t("Kund AB", "Contoso", "b")}<span class="sp"></span>${btn("Gör till standard", "Make default", "pri", { pin: 3 })}</div>
      <div class="tp"><div class="cd fm">${field("Mallens namn", "Template name", t("Kund AB", "Contoso"))}<div class="fl">${t("Logotyp", "Logo", "b")}${btn("Välj logotyp…", "Choose logo…", "sm")}</div>
        <div class="fl">${t("Färg", "Color", "b")}<span class="sw2 pin" data-pin="1">${["#007a82", "#0f6cbd", "#17365d", "#5b2a86", "#a4262c", "#c35a00", "#107c10", "#111827"].map((c, k) => `<i style="background:${c}"${k === 3 ? ' class="on tap"' : ""}>${k === 3 ? cur : ""}</i>`).join("")}</span></div>
        ${field("Typsnitt", "Font", "Segoe UI", { sel: 1 })}${field("Sidfot", "Footer", t("Kund AB, internt", "Contoso, internal"))}</div>
      <div class="pin" data-pin="2">${paper(`<div class="dh"><span class="lo">${t("Kund AB", "Contoso")}</span>${t("Arbetsinstruktion", "Work instruction", "div", 'class="ey"')}</div>${title("h5")}${t("Arbetsgång", "Workflow", "h6")}${dstep(1, "create", 2)}${dstep(2, "vendor", 3)}<div class="pf2">${t("Kund AB, internt", "Contoso, internal")}<span>1</span></div>`, { acc: "#5b2a86" })}</div></div>`),
    "mallar-avsnitt": () => win(`<div class="rh">${t("Avsnitt i dokumentet", "Sections in the document", "b")}</div><div class="pad ckl">${[
      [1, "Titel eller försättsblad", "Title or cover page"], [0, "Innehållsförteckning", "Table of contents"], [1, "Syfte", "Purpose"], [1, "Nytt sedan förra versionen", "New since the previous version"], [1, "Förutsättningar", "Prerequisites"], [1, "Arbetsgång (alltid med)", "Workflow (always included)", 1], [0, "Förväntat resultat", "Expected result"], [1, "Versionshistorik", "Revision history"]].map(x => check(...x)).join("")}</div>`),

    // ---- Biblioteket
    "bibliotek-lista": () => app("doc", `${h1("Dokument", "Documents", btn("Överför ▾", "Transfer ▾"))}
      <div class="r se1"><span class="in gr">${t("Titel, tagg eller arbetsflöde", "Title, tag or workflow")}</span>${btn("Filter", "Filters")}${btn("Välj flera", "Select multiple")}</div>
      <div class="r">${chip("Alla 4", "All 4", "on")}${chip("Dokumentation 3", "Documentation 3", "line")}${chip("Behöver granskas 1", "Needs review 1", "line")}</div>
      <div class="cd fld" ${a(0)}><div class="r">${t("Alla dokument", "All documents", "b")}<span class="sp"></span>${btn("Ny mapp", "New folder", "sm")}</div><span class="b sm">${icon.folder}${t("Inköp", "Purchasing")}&nbsp;<small>(3)</small></span></div>
      ${lib("doc", name("po"), t("Dokumentation · Ändrad 22 nov. · CRONUS", "Documentation · Changed 22 Nov · CRONUS"), chip("Granskad", "Reviewed", "ok") + chip("1.0 utgiven", "1.0 published", "out") + chip("✓ Senaste test: Godkänd", "✓ Latest test: Passed", "ok"), btn("Kör test", "Run test", "sm") + btn("Öppna dokumentation", "Open documentation", "sm") + dotsBtn, 1)}
      ${lib("doc", name("so"), t("Dokumentation · Ändrad 21 nov. · CRONUS", "Documentation · Changed 21 Nov · CRONUS"), chip("Ej granskad", "Not reviewed", "gray") + chip("Utkast 1.0", "Draft 1.0", "out"), btn("Kör test", "Run test", "sm") + btn("Öppna dokumentation", "Open documentation", "sm") + dotsBtn, 2)}
      ${lib("bug", t("Ordern går inte att släppa", "The order cannot be released", "b"), t("Felrapport · Ändrad 20 nov. · CRONUS", "Bug report · Changed 20 Nov · CRONUS"), chip("Öppet fel", "Open bug", "warn"), btn("Öppna felrapport", "Open bug report", "sm") + dotsBtn, 3)}`),
    "bibliotek-val": () => dlg("doc", `${t("Ändra taggar, mall och författare", "Change tags, template and author", "h4")}${t("Valda dokument: 3. Det du lämnar tomt ändras inte.", "Selected documents: 3. What you leave empty is not changed.", "p", 'class="mu"')}
      ${field("Lägg till taggar", "Add tags", t("UAT, Inköp", "UAT, Purchasing"), { hit: 1, help: ["Skilj flera taggar åt med kommatecken.", "Separate several tags with commas."] })}
      ${field("Mall", "Template", t("Kund AB", "Contoso"), { sel: 1 })}${field("Författare", "Author", t("Behåll nuvarande författare", "Keep current author", "span", 'class="ph"'))}
      ${foot(btn("Avbryt", "Cancel"), btn("Tillämpa", "Apply", "pri", { hit: 1 }))}`),
    "bibliotek-synka": () => dlg("doc", `${t("Synka mellan datorer", "Sync between computers", "h4")}
      <div class="cd cfl">${t("Ändrade både här och på en annan dator", "Changed both here and on another computer", "b")}<div>${title("b")}<div class="vs"><div>${t("Här", "Here", "small")}<b>22 nov. 14:10</b></div><i>↔</i><div>${t("På den andra datorn", "On the other computer", "small")}<b>22 nov. 13:52</b></div></div></div>
      ${option(0, "Bestäm senare", "Decide later", 1)}${option(1, "Behåll den här datorns versioner", "Keep this computer's versions", 2)}${option(0, "Använd versionerna från den andra datorn", "Use the versions from the other computer", 3)}
      ${t("Vad du än väljer behålls testerna från båda datorerna.", "Whatever you choose, the tests from both computers are kept.", "p", 'class="mu"')}</div>
      ${foot(btn("Stäng", "Close"), btn("Synka", "Sync", "pri", { hit: 1 }))}`),

    // ---- Dela
    "dela-dialog": () => dlg("doc", `${t("Dokumentet är delat", "The document is shared", "h4")}${title("p", 'class="mu"')}
      <div class="fl">${t("Länk", "Link", "b")}<div class="r"><span class="in gr">https://contoso-my.sharepoint.com/…</span>${btn("Kopiera länk", "Copy link", "", { hit: 1 })}${btn("Öppna", "Open")}</div></div>
      ${t("Personer i din organisation kan läsa det.", "People in your organization can read it.", "p", 'class="mu"')}
      ${foot(btn("Sluta dela", "Stop sharing"), btn("Stäng", "Close"))}`),
    "dela-uppdatera": () => win(`<div class="pad"><div class="rw lb1"><span class="ic">${u.doc}</span><div class="gr">${name("po")}<small>${t("Dokumentation · Ändrad i dag", "Documentation · Changed today")}</small><div class="r">${chip("Granskad", "Reviewed", "ok")}<span class="pin" data-pin="1">${chip("Delad · ändrad", "Shared · changed", "warn")}</span></div></div></div></div>
      <div class="pad cd dlf" ${a(2)}>${t("Dokumentet är delat", "The document is shared", "h4")}${t("Dokumentet har ändrats sedan det delades. Uppdatera, så visar länken den senaste versionen.", "The document has changed since it was shared. Update it, and the link shows the latest version.", "p", 'class="al warn"')}${foot(btn("Kopiera länk", "Copy link"), btn("Uppdatera", "Update", "pri", { hit: 1 }))}${t("Den delade versionen är uppdaterad. Länken är densamma.", "The shared version is updated. The link is the same.", "p", 'class="al ok" data-a style="--i:6"')}</div>`),
    "visa-mig-ring": () => beside(panel("", "", `<div class="gdh"><div class="stp">${t("Guidning", "Walkthrough", "div", 'class="ey up"')}${btn("Avsluta", "End", "sm")}</div>${title("b")}<div class="stp"><div class="pg"><i style="--w:40%"></i></div>${t("Steg 3 av 5", "Step 3 of 5", "small")}</div></div>
      ${say("vendor", "p", 'class="big"')}${t("Fältet är inringat i Business Central. Fyll i det, så går guiden vidare.", "The field is outlined in Business Central. Fill it in, and the guide moves on.", "p", 'class="hnt"')}
      ${t("▸ Visa skärmbilden från dokumentet", "▸ Show the screenshot from the document", "p", 'class="fold"')}${t("▸ Alla steg", "▸ All steps", "p", 'class="fold"')}`,
      btn("Föregående", "Previous") + btn("Jag har gjort det", "I've done it", "pri")), "card", "vendor", { val: { no: "", name: "" }, frame: "guide" }),

    // ---- Testa
    "testa-starta": () => popup(`<div class="op act2">${t("Pågående test", "Test in progress", "small")}${title("b")}${t("0 av 5 steg testade", "0 of 5 steps tested")}<div class="pg"><i style="--w:0%"></i></div>${btn("Starta testet", "Start the test", "pri", { hit: 1, pin: 2 })}</div>` + optDoc({ k: "" }) + optLib(), { pin: 1 }),
    "testa-panel": () => beside(testPanel({ n: 3, key: "vendor", done: 2, hit: 0, exp: t("Leverantörens namn fylls i.", "The vendor's name is filled in.") }), "card", "vendor"),
    "testa-fler-varden": () => beside(testPanel({ n: 3, key: "vendor", done: 2, hit: 0, bar: ROW2, now: NOW2 }), "card", "vendor", { val: { no: "20000", name: "First Up Cons." } }),
    "testa-protokoll": () => protocol(1, t("Underkänt på steg 5", "Failed on step 5", "b"), t("4 av 5 steg godkända", "4 of 5 steps passed"),
      `${t("Det som inte fungerade", "What did not work", "h6")}<div class="dr" ${a(2)}><div><b>${t("Steg 5:", "Step 5:")} ${say("release")}</b>${t("Vad som hände", "What happened", "small")}${t("Ordern stannade på Öppen. Godkännande krävs.", "The order stayed Open. Approval is required.", "p")}</div><div class="im">${pic("release")}</div></div>
       ${t("Alla steg", "All steps", "h6")}${["open", "create", "vendor", "qty", "release"].map((k, i) => `<div class="tb1" ${a(i + 3)}><span>${i + 1}</span>${say(k)}<b class="${i === 4 ? "x" : "y"}">${i === 4 ? t("✕ Underkänd", "✕ Failed") : t("✓ Godkänd", "✓ Passed")}</b></div>`).join("")}`, `<div class="stq">${[1, 2, 3, 4, 5].map(k => `<span class="${k === 5 ? "x" : ""}">${k}<i>${k === 5 ? "✕" : "✓"}</i></span>`).join("")}</div>`),
    "sviter-skapa": () => dlg("test", `${t("Skapa testsvit", "Create test suite", "h4")}<div class="g2">${field("Miljö", "Environment", "Sandbox")}${field("Business Central-version", "Business Central version", "BC 28")}</div>
      ${field("Namn", "Name", t("Uppdatering BC 28", "Update BC 28"))}${field("Projektnamn", "Project name", t("Go-live Kund AB", "Go-live Contoso"))}
      ${foot(btn("Avbryt", "Cancel"), btn("Skapa", "Create", "pri", { hit: 1 }))}`),
    "sviter-oversikt": () => app("test", `${h1("Uppdatering BC 28", "Update BC 28")}<div class="r">${btn("Ny omgång", "New round", "pri")}${btn("Tilldela tester", "Assign tests")}${btn("Lägg till processer", "Add processes")}${btn("Testprotokoll ▾", "Test protocol ▾")}</div>
      <div class="cd sm2"><p>${t("Resultat: Underkänt", "Result: Failed", "b", 'class="rd"')} ${t("Körda tester: 4 av 4 · Underkända: 2", "Tests run: 4 of 4 · Failed: 2")}</p></div>
      <div class="cd sm2 rdb"><p>${t("Jämfört med förra omgången", "Compared with the previous round", "b")} (Sandbox · BC 27) ${t("Nya fel: 1 · Lagade: 1 · Oförändrade: 2", "New failures: 1 · Fixed: 1 · Unchanged: 2")}</p></div>
      ${suiteRow("po", 0, "Anna", t("Nytt fel", "New failure", "b", 'class="x"'), 1, 5)}${suiteRow("ret", 0, "Erik", t("Underkänt även förra omgången", "Failed in the previous round too", "b"), 2, 4)}${suiteRow("so", 1, "Sara", t("Lagat", "Fixed", "b", 'class="y"'), 3, 6)}${suiteRow("inv", 1, "Sara", t("Godkänt även förra omgången", "Passed in the previous round too", "b"), 4, 5)}`),
    "ps-spara": () => win(`<div class="tl">${btn("Kör bredvid Business Central", "Run beside Business Central", "pri")}${btn("Testprotokoll", "Test protocol")}<span class="b on2">${t("Exportera ▾", "Export ▾")}</span></div><div class="pad">
      <div class="mn big2" ${a(1)}>${t("Exportera Markdown", "Export Markdown", "p")}${t("Excel (CSV)", "Excel (CSV)", "p")}<p class="on tap">${t("Spara som Page Scripting-test", "Save as Page Scripting test")}${cur}</p></div>
      ${title("b", 'class="big1"')}<div class="sc"><div class="st1"><span class="no">1</span>${say("open", "p")}</div></div></div>`),

    // ---- Felrapporter
    "fel-popup": () => popup(idle + optDoc({}) + optBug(`<span class="yn">${btn("Ja, rapportera det nu", "Yes, report it now", "", { pin: 1, hit: 1 })}${btn("Nej, spela in stegen", "No, record the steps", "", { pin: 2 })}</span>`) + optLib()),
    "fel-panel": () => beside(panel("bug", "01:48", `${live(4, "qty", { i: 0 })}${live(5, "release", { last: 1, i: 1, tools: chips() })}<div class="er" ${a(3)}>${t("Business Central visade ett fel", "Business Central showed an error", "b")}${t("Felet sparas med felrapporten.", "The error is saved with the bug report.", "p")}</div>`,
      btn("Avsluta och skapa felrapport", "Finish and create issue report", "pri", { hit: 1 })), "card", "release"),
    "fel-orsak": () => win(`<div class="rh"><div>${t("Ordern går inte att släppa", "The order cannot be released", "b")}${t("Felrapport", "Bug report", "small")}</div>${chip("Öppen", "Open", "bad")}</div><div class="pad">
      <div class="al bad">${t("Bokföringsdatum ligger inte inom det tillåtna intervallet.", "Posting Date is not within your range of allowed posting dates.")}</div>
      <div class="ca" ${a(2)}><div class="r">${t("Möjlig orsak", "Possible cause", "b")}${chip("Inte bekräftad", "Not confirmed", "pur")}</div>${t("Datumet ligger utanför perioden som är öppen för bokföring.", "The date is outside the period that is open for posting.", "p")}
      ${t("Det här kan du kontrollera", "What you can check", "b")}<ul>${t("Tillåtna bokföringsdatum i <i>Redovisningsinställningar</i>.", "Allowed posting dates in <i>General Ledger Setup</i>.", "li")}${t("Egna datum för användaren i <i>Användarinställningar</i>.", "The user's own dates in <i>User Setup</i>.", "li")}</ul>${t("▸ Varför föreslås det här?", "▸ Why is this suggested?", "p", 'class="why"')}
      <div class="r">${check(1, "Ta med när rapporten skickas eller exporteras", "Include when the report is sent or exported")}${btn("Stämmer inte, dölj", "Doesn't fit, hide", "lnk sm")}</div></div></div>`),
    "appar-lista": () => app("set", `${h1("Egna appar", "Your own apps")}<div class="cd"><div class="r">${btn("Lägg till .app-filer…", "Add .app files…", "", { hit: 1 })}</div>
      ${row(`<div class="gr"><b>Fabrikam Freight</b><small>${t("version 4.2.0", "version 4.2.0")} · ${t("148 felmeddelanden", "148 error messages")} · ${t("612 namn på sidor, åtgärder och fält", "612 page, action and field names")}</small></div>${btn("Ta bort", "Remove", "sm")}`, "", 1)}
      ${row(`<div class="gr"><b>Contoso Extension</b><small>${t("version 1.8.3", "version 1.8.3")} · ${t("23 felmeddelanden", "23 error messages")} · ${t("94 namn på sidor, åtgärder och fält", "94 page, action and field names")}</small></div>${btn("Ta bort", "Remove", "sm")}`, "", 2)}</div>`, { cls: "slim" }),

    // ---- Inställningar
    "sprak-installningar": () => app("set", `<div class="sn"><div class="nv">${t("Allmänt", "General", "span", 'class="on"')}${t("Kunder", "Customers")}${t("Dokument", "Document", "span", 'class="on"')}${t("Inspelning", "Recording")}${t("Felrapporter", "Bug reports")}${t("Egna appar", "Your own apps")}${t("Licens", "License")}</div><div class="gr col">
      <div class="cd" ${a(1)}>${t("Allmänt", "General", "small")}${field("Gränssnittsspråk", "Interface language", t("Svenska", "English"), { sel: 1, hit: 1 })}${t("Knappar och texter i BC Process Studio.", "Buttons and texts in BC Process Studio.", "small")}</div>
      <div class="cd" ${a(2)}>${t("Dokument", "Document", "small")}${field("Dokumentspråk", "Document language", t("Engelska", "Swedish"), { sel: 1 })}${t("Stegen i dokumenten du skapar.", "The steps in the documents you create.", "small")}</div></div></div>`, { cls: "slim" }),
    "integritet-maskera": () => win(`<div class="rh">${t("Justera maskering", "Adjust masking", "b")}</div>
      <div class="ann msk">${bc("card", "")}<svg viewBox="0 0 320 180"><g>${[[84, 78, 34, 9], [236, 78, 52, 9], [114, 152, 80, 9], [222, 152, 20, 9]].map(([x, y, w, k], i) => `<rect x="${x}" y="${y}" width="${w}" height="${k}" rx="1" ${a(i)}/>`).join("")}</g><rect x="83" y="91" width="74" height="12" class="cr"/></svg>${cur}</div><div class="tl">${btn("Lägg till område", "Add region")}${btn("Återställ automatiska områden", "Restore automatic regions")}${btn("Klar", "Done", "pri")}${btn("Avbryt", "Cancel")}</div>`),

    // ---- Go-live
    "golive-svar": () => app("ov", `<div class="g2"><div>${field("Bedöm mot", "Assess against", t("Go-live Kund AB", "Go-live Contoso"), { sel: 1 })}</div><div>${field("Omfattning", "Scope", t("Hela biblioteket", "The whole library"), { sel: 1 })}</div></div>
      <div class="cd"><div class="r"><i class="exm">!</i>${t("6 av 9 processer är klara för go-live", "6 of 9 processes are ready for go-live", "h4")}</div>
        <div class="ti">${[["Granskade", "Reviewed", 8], ["Testade och godkända", "Tested and passed", 7]].map(([s, e, n], i) => `<div ${a(i)}>${t(s, e, "small")}<b>${t(`${n} av 9`, `${n} of 9`)}</b></div>`).join("")}<div ${a(2)}>${t("Öppna felrapporter", "Open bug reports", "small")}<b>1</b></div></div></div>
      ${t("Per område", "By area", "h4")}<div class="cd bars">${[["Inköp", "Purchasing", 3, 3], ["Försäljning", "Sales", 2, 3], ["Lager", "Inventory", 1, 3]].map(([s, e, n, all], i) => `<div>${t(s, e)}<div class="pg"><i style="--w:${n / all * 100}%;--i:${i}"></i></div>${t(`${n} av ${all} klara`, `${n} of ${all} ready`, "small")}</div>`).join("")}</div>`),
    "golive-aterstar": () => win(`<div class="rh">${t("Det här återstår", "What is left", "b")}<small>3</small></div><div class="pad">${[
      ["fix", "Rätta fel", "Fix failures", "ret", "Öppna felrapport", "Open bug report"], ["test", "Testa", "Test", "inven", "Kör test", "Run test"], ["rev", "Slutför granskningen", "Complete the review", "close", "Öppna dokumentet", "Open document"]].map(([c, s, e, k, bs, be], i) =>
      `<div class="gp ${c}" ${a(i)}><div class="gh">${t(s, e, "b")}<small>(1)</small></div><div class="rw">${name(k, "span", 'class="gr"')}${btn(bs, be, "sm", { hit: i === 0 })}</div></div>`).join("")}</div>`),

    // ---- Ny version
    "version-ge-ut": () => dlg("doc", `${t("Ge ut version", "Publish version", "h4")}${field("Vad har ändrats?", "What has changed?", t("Nytt godkännandesteg före släpp", "New approval step before release"), { hit: 1 })}${field("Granskad av", "Reviewed by", "Anna Berg")}
      ${check(0, "Större ändring – ge ut som 2.0", "Major change – publish as 2.0")}${foot(btn("Avbryt", "Cancel"), btn("Ge ut version 1.1", "Publish version 1.1", "pri", { hit: 1 }))}`),
    "version-nytt": () => paper(`${t("Arbetsinstruktion", "Work instruction", "div", 'class="ey"')}${title("h5")}
      <div class="fa"><div>${t("Version", "Version", "small")}<b>1.1</b></div><div>${t("Datum", "Date", "small")}<b>2026-11-22</b></div><div>${t("Steg", "Steps", "small")}<b>6</b></div></div>
      ${t("Nytt sedan version 1.0", "New since version 1.0", "h6")}<div class="tb2"><div>${t("Steg", "Step")}${t("Ändring", "Change")}${t("Instruktion", "Instruction")}</div>
      <div ${a(1)}><b>5</b>${t("Nytt steg", "New step")}${t("Välj <i>Skicka begäran om godkännande</i>.", "Choose <i>Send Approval Request</i>.")}</div><div ${a(2)}><b>6</b>${t("Ändrad text", "Changed text")}${say("release")}</div></div>
      ${t("Arbetsgång", "Workflow", "h6")}${dstep(1, "create", 3)}${dstep(2, "vendor", 4)}`),

    // ---- Kunder
    "kunder-lista": () => app("set", `${h1("Kunder", "Customers")}<div class="cd kl">${row(`<div class="gr">${t("Mitt bibliotek", "My library", "b")}</div>${btn("Byt till", "Switch to", "sm")}${btn("Byt namn", "Rename", "sm")}`, "", 0)}
      ${row(`<div class="gr"><b class="inl">Fjordfisk AS</b> ${t("Används nu", "In use", "b", 'class="inl y"')}</div>${btn("Byt namn", "Rename", "sm")}`, "", 1)}${row(`<div class="gr"><b>Nordvik AB</b></div>${btn("Byt till", "Switch to", "sm", { hit: 1 })}${btn("Byt namn", "Rename", "sm")}`, "", 2)}
      <div class="r"><span class="in gr">${t("Ny kund", "New customer", "span", 'class="ph"')}</span>${btn("Lägg till kund", "Add customer")}</div></div>`, { cust: "Fjordfisk AS", cls: "slim" }),
    "kunder-oversikt": () => app("ov", `${h1("2 kunder har fel att rätta", "2 customers have errors to fix")}<div class="cd ct"><div class="hd">${t("Kund", "Customer")}${t("Klara för go-live", "Ready for go-live")}${t("Fel att rätta", "Errors to fix")}${t("Tester till dig", "Tests for you")}${t("Siffrorna från", "Numbers from")}<span></span></div>
      ${[["F", "a2", "Fjordfisk AS", 12, 14, 1, 2, ["Den här datorn", "This computer"]], ["N", "a3", "Nordvik AB", 5, 11, 3, 0, ["Delad mapp, i går", "Shared folder, yesterday"]], ["A", "a1", "Alpin Sport AB", 8, 8, 0, 0, ["Delad mapp, i går", "Shared folder, yesterday"]]].map(([l, c, n, r, all, f, mine, from], i) =>
        `<div ${a(i)}><span class="nm"><b>${n}</b></span><span class="br2"><span class="pg"><i style="--w:${Math.round(r / all * 100)}%"></i></span>${t(`${r} av ${all} klara`, `${r} of ${all} ready`)}</span><span>${f || "–"}</span><span>${mine || "–"}</span>${t(from[0], from[1], "small")}${i ? btn("Öppna", "Open", "sm", { hit: i === 1 }) : t("Används nu", "In use", "b", 'class="y"')}</div>`).join("")}</div>`, { cust: "Fjordfisk AS" }),

    // ---- Interaktiv guide och lathund
    "interaktiv-meny": () => review("share", btn("Anpassa bredd", "Fit width") + btn("100%", "100%") + `<span class="b">−</span><span class="b">+</span>`,
      `<div class="shp"><div class="shd">${paper(`${t("Arbetsinstruktion", "Work instruction", "div", 'class="ey"')}${title("h5")}${t("Arbetsgång", "Workflow", "h6")}${dstep(1, "create")}${dstep(2, "vendor")}`)}</div><div class="shs">
        ${t("1. Ge ut", "1. Publish", "b")}<div class="drf">${t("Dokumentet är ett utkast", "The document is a draft", "b")}${btn("Ge ut version 1.0…", "Publish version 1.0…", "pri sm")}</div>
        ${t("2. Ladda ner som fil", "2. Download as a file", "b")}${[["W", "Word", "Word", "För att redigera vidare", "To keep editing"], ["P", "PDF", "PDF", "För att läsa och skriva ut", "To read and print"], ["▷", "Interaktiv guide", "Interactive guide", "Klicka sig igenom, med övning", "Click through, with practice", 1], ["▦", "Lathund", "Quick card", "En sida att skriva ut", "One page to print"]].map(([ic, s, e, hs, he, on], i) => `<div class="shi${on ? " on tap" : ""}" ${a(i + 1)}><i>${ic}</i><div>${t(s, e, "b")}${t(hs, he, "small")}</div>${on ? cur : ""}</div>`).join("")}
        ${t("3. Skicka som länk", "3. Send as a link", "b")}<div class="shi" ${a(5)}><i>↗</i><div>${t("Dela länk", "Share link", "b")}${t("Word-filen i din OneDrive", "The Word file in your OneDrive", "small")}</div></div></div></div>`),
    "interaktiv-steg": () => win(`${chrome("skapa-inkopsorder.html")}<div class="ig"><div class="ip">${title("b", 'class="mu"')}<span class="dots5">${[1, 2, 3, 4, 5].map(k => `<i class="${k < 4 ? "n" : ""}"></i>`).join("")}</span><div class="mid">${t("Steg 3 av 5", "Step 3 of 5", "b", 'class="tl1"')}${say("vendor", "p", 'class="big3"')}${btn("Öva själv", "Practice", "out")}</div><div class="nvb">${btn("Bakåt", "Back")}${btn("Spela upp", "Play")}${btn("Nästa", "Next", "pri", { hit: 1 })}</div></div><div class="is">${bc("card", "vendor")}</div></div>`),
    "interaktiv-lathund": () => paper(`<div class="qch">${title("h5")}${t("Lathund", "Quick card")}</div><div class="qc">${["open", "create", "vendor", "qty", "release"].map((k, i) => `<div ${a(i)}><div><span class="no">${i + 1}</span>${say(k, "p")}</div><div class="im">${pic(k)}</div></div>`).join("")}</div>`),

    // ---- Delad mapp
    "delad-anslut": () => dlg("doc", `${t("Hur arbetar ni med Kund AB?", "How do you work with Contoso?", "h4")}
      ${option(1, "Jag startar ett projekt med andra", "I am starting a project with others", 1, t("Du ansluter kundens mapp och bjuder in de andra.", "You connect the customer’s folder and invite the others.", "small"))}
      ${option(0, "Jag har fått en inbjudan", "I have received an invitation", 2, t("Mappen är redan gjord i ordning.", "The folder is already prepared.", "small"))}
      ${option(0, "Jag använder flera egna datorer", "I use several computers of my own", 3, t("Biblioteket blir detsamma på alla dina datorer.", "The library is the same on all your computers.", "small"))}
      ${foot(btn("Avbryt", "Cancel"), btn("Fortsätt", "Continue", "pri", { hit: 1 }))}`, { side: rail(0) }),
    "delad-bjud-in": () => dlg("doc", `${t("Bjud in de andra", "Invite the others", "h4")}${field("Länk till mappen", "Link to the folder", "https://contoso.sharepoint.com/sites/golive")}
      <div class="inv">${t("Inbjudan", "Invitation", "b")}${t("Hej! Vi samlar processdokument och tester för Kund AB i mappen Go-live.<br>1. Öppna mappen och lägg till den på datorn.<br>2. Öppna biblioteket i BC Process Studio och välj Jag har fått en inbjudan.", "Hi! We are gathering process documents and tests for Contoso in the folder Go-live.<br>1. Open the folder and add it to your computer.<br>2. Open the library in BC Process Studio and choose I have received an invitation.")}<code>${t("Kod: BCPS1-WyJmb2…", "Code: BCPS1-WyJmb2…")}</code>${btn("Kopiera inbjudan", "Copy the invitation", "", { hit: 1 })}</div>
      ${foot(btn("Visa biblioteket", "Show the library", "pri"))}`, { side: rail(3) }),
    "delad-klart": () => beside(panel("", "", `${title("h4")}<div>${t("Steg 5 av 5", "Step 5 of 5", "b")}${t("5 godkända, 0 underkända, 0 överhoppade, 0 ej testade", "5 passed, 0 failed, 0 skipped, 0 not run", "small")}</div>${t("Sparat automatiskt", "Saved automatically", "small")}<div class="cd one"><div>${t("Steg 5", "Step 5", "small", 'class="stn"')}${say("release", "p")}</div>${t("Resultat för steg 5", "Result for step 5", "b", 'class="lb"')}${radios(0)}</div><div class="cd dnb" ${a(1)}>${t("Klart! Alla steg är godkända.", "Done! Every step passed.", "h4")}${t("Resultatet finns i den delade mappen.", "The result is in the shared folder.", "p", 'class="mu"')}<div class="r">${btn("Nästa test: Ta emot varor", "Next test: Receive goods", "pri")}${btn("Visa Översikt", "Show Overview")}</div></div>`), "card", "", { val: { released: 1 } }),
    "delad-nytt": () => app("ov", `<div class="cd nw"><div class="r">${t("Nytt sedan 21 nov.", "New since 21 Nov", "b")}<span class="sp"></span>${btn("Markera som läst", "Mark as read", "sm")}</div>
      ${[["Anna Berg har testat 2 processer", "Anna Berg has tested 2 processes", "Godkänt: Ta emot varor", "Passed: Receive goods"], ["Du har fått 1 nytt test", "You have 1 new test", "Skapa försäljningsorder", "Create a sales order"], ["1 fel är rättat", "1 error has been fixed", "Registrera retur", "Register a return"]].map(([s, e, s2, e2], n) => row(`<div class="gr">${t(s, e, "b")}${t(s2, e2, "small")}</div>`, "flat", n + 1)).join("")}</div>`, { cls: "slim" }),

    // ---- Översikt
    "oversikt-vantar": () => app("ov", `${h1("3 saker väntar på dig", "3 things are waiting for you")}
      <div class="ct1 tap" ${a(1)}><div class="gr">${t("Fortsätt där du slutade", "Continue where you left off", "small")}${title("b")}<div class="sb">${[1, 1, 0, 0, 0].map((y, i) => `<i class="${y ? "w" : ""}" ${a(i)}></i>`).join("")}</div>${t("2 av 5 steg är testade.", "2 of 5 steps are tested.", "b", 'class="ct2"')}</div>${btn("Fortsätt test", "Continue test", "pri", { hit: 1 })}</div>
      <div class="g2"><div class="cd">${t("Tester som väntar på dig (2)", "Tests waiting for you (2)", "b")}${row(`${name("so", "span", 'class="gr"')}${btn("Kör test", "Run test", "sm")}`, "", 2)}${row(`${name("inven", "span", 'class="gr"')}${btn("Kör test", "Run test", "sm")}`, "", 3)}</div>
      <div class="cd">${t("Att granska (1)", "To review (1)", "b")}${row(`${name("close", "span", 'class="gr"')}${btn("Öppna dokumentet", "Open document", "sm")}`, "", 4)}</div></div>`),
    "oversikt-datum": () => app("ov", `<div class="r">${t("Go-live 7 dec., 13 dagar kvar", "Go-live 7 Dec, 13 days left", "b", 'class="big1"')}<span class="sp"></span>${btn("Ändra datum", "Change date", "sm", { hit: 1 })}</div>${t("I den här takten hinner ni testa allt före go-live.", "At this pace, everything will be tested before go-live.", "p", 'class="al ok"')}
      <div class="cd an1">${ring(6, 9)}${curve()}</div>${t("Alla processer", "All processes", "b")}${map([["po", "ok"], ["rec", "ok"], ["pay", "ok"], ["so", "ok"], ["inv", "ok"], ["cust", "ok"], ["close", "rev"], ["inven", "test"], ["ret", "fix"]])}`),

    // ---- Utbildning
    "utbildning-skapa": () => dlg("train", `${t("Ny utbildning", "New training", "h4")}${field("Vad heter rollen?", "What is the role called?", t("Inköpare", "Purchaser"))}
      <div class="fl">${t("Det här ska rollen kunna, i den här ordningen", "What the role should know, in this order", "b")}${["po", "rec", "ret"].map((k, i) => `<div class="rw ch" ${a(i + 1)}><span class="no">${i + 1}</span>${name(k, "span", 'class="gr"')}<span class="b sm">↑</span>${btn("Ta bort", "Remove", "sm")}</div>`).join("")}</div>
      ${field("Uppgift för Visa att jag kan", "Task for Show that I can", t("Beställ 5 hurtsar från leverantör 10000 och släpp ordern.", "Order 5 pedestals from vendor 10000 and release the order."))}
      ${foot(btn("Avbryt", "Cancel"), btn("Skapa utbildningen", "Create the training", "pri", { hit: 1 }))}`),
    "utbildning-person": () => dlg("train", `${t("Lägg till person", "Add a person", "h4")}
      <div class="fl">${t("Välj personer", "Choose people", "b")}<span class="in">${t("Sök person", "Search for a person", "span", 'class="ph"')}</span>${[["Erik Lund", "erik", 1], ["Sara Holm", "sara", 1], ["Omar Said", "omar", 0]].map(([who, mail, on], i) => `<div class="rw" ${a(i + 1)}><div class="ck"><i class="${on ? "y" : ""}"></i><span><b class="inl">${who}</b> <small>${mail}@contoso.com</small></span></div></div>`).join("")}</div>
      ${t("▸ Någon som inte finns i listan", "▸ Someone who is not in the list", "p", 'class="fold"')}
      ${check(1, "Mejla personerna direkt", "Email the people right away")}${t("Skickas från ditt Outlook med länken till utbildningen, ett mejl till var och en.", "Sent from your Outlook with the link to the training, one email to each person.", "small")}
      ${foot(btn("Avbryt", "Cancel"), btn("Lägg till", "Add", "pri", { hit: 1 }))}`),
    "utbildning-folj": () => app("train", `<div class="cd"><div class="r">${t("Inköpare", "Purchaser", "b", 'class="big1"')}<span class="sp"></span>${btn("Ändra", "Edit", "sm")}</div>
      <small>${t("Ansvarig: Anna Berg", "Responsible: Anna Berg")} · ${t("1 av 3 personer kan allt", "1 of 3 people know everything")}</small>
      ${[["Erik Lund", 3, "kkk"], ["Sara Holm", 2, "kck"], ["Omar Said", 1, "kpn"]].map(([who, n, st], i) => `<div class="lrn" ${a(i + 1)}><div><b>${who}</b>${t(`Kan ${n} av 3`, `Knows ${n} of 3`, "small")}</div><div class="mp">${["po", "rec", "ret"].map((k, j) => `<div class="${{ k: "ok", c: "chg", p: "prc", n: "" }[st[j]]}">${name(k)}${{ k: () => t("✓ Kan", "✓ Knows it", "small"), c: () => t("Har ändrats", "Has changed", "small"), p: () => t("Har övat", "Has practiced", "small"), n: () => t("Inte börjat", "Not begun", "small") }[st[j]]()}</div>`).join("")}</div></div>`).join("")}</div>`),
    "utbildning-din": () => app("train", `${h1("Din utbildning", "Your training")}${t("Du kan 1 av 3 processer", "You know 1 of 3 processes", "p")}<div class="pg"><i style="--w:33%"></i></div>
      <div class="cd nxt">${t("Nästa för dig", "Next for you", "small")}${name("rec", "b", 'class="big1"')}
      <div class="prt">${[["✓ Visa mig", "✓ Show me", "Se hela processen i bilder, steg för steg.", "See the whole process in pictures, step by step.", "Gör om", "Do it again"], ["Låt mig öva", "Let me practice", "Klicka och skriv själv i bilderna. Inget händer i Business Central.", "Click and type in the pictures yourself. Nothing happens in Business Central.", "Öva", "Practice"], ["Visa att jag kan", "Show that I can", "Gör processen själv i ett testföretag, utan hjälp.", "Do the process yourself in a test company, without help.", "Börja", "Begin"]].map(([s, e, ps, pe, bs, be], i) => `<div class="${["y", "on", ""][i]}" ${a(i + 1)}>${t(s, e, "b")}${t(ps, pe, "small")}${btn(bs, be, i === 1 ? "pri sm" : "sm", { hit: i === 1 })}</div>`).join("")}</div></div>`),
    "utbildning-visa": () => beside(panel("", "", `<div class="gdh"><div class="stp">${t("Visa att jag kan", "Show that I can", "div", 'class="ey up"')}${btn("Avsluta", "End", "sm")}</div>${title("b")}<div class="stp"><div class="pg"><i style="--w:80%"></i></div>${t("4 av 5 steg", "4 of 5 steps", "small")}</div></div>
      ${t("Din uppgift", "Your task", "div", 'class="ey up"')}${t("Beställ 5 hurtsar från leverantör 10000 och släpp ordern.", "Order 5 pedestals from vendor 10000 and release the order.", "b", 'class="big"')}<p class="gd" ${a(1)}>${t("✓ Bra, det steget är gjort.", "✓ Good, that step is done.")}</p>
      ${t("Stegen bockas av när du gör dem. Bara du ser om du ber om hjälp.", "The steps are ticked off as you do them. Only you see if you ask for help.", "small")}`, btn("Jag behöver hjälp", "I need help")), "card"),

    // ---- Användare och roller
    "anvandare-roller": () => app("users", `${h1("Användare", "Users")}<div class="cd">${[["anna", "Anna Berg", "Administratör", "Administrator"], ["erik", "Erik Lund", "Redaktör", "Editor"], ["sara", "Sara Holm", "Användare", "User"], ["mia", "Mia Kask", "Redaktör", "Editor", 1]].map(([mail, who, s, e, ext], i) => row(`<div class="gr"><b class="inl">${who}</b> ${ext ? chip("Extern", "External", "line") : ""}<small>${mail}@contoso.com</small></div><span class="in sel">${t(s, e)}</span>`, "flat", i + 1)).join("")}</div>
      ${field("Nya personer börjar som", "New people start as", t("Användare", "User"), { sel: 1 })}`, { cls: "slim" }),

    // ---- Flera värden
    "varden-lagg-till": () => win(`<div class="rh"><div>${title("b")}${t("Sparat automatiskt", "Saved automatically", "small")}</div>${btn("Kör bredvid Business Central", "Run beside Business Central", "pri")}</div><div class="pad"><div class="sc"><div class="st1"><span class="no">3</span>${say("vendor", "p")}</div>
      <div class="vals">${t("Värden för Leverantörsnr", "Values for Vendor No.", "b")}${["10000", "20000", "30000"].map((v, i) => `<div ${a(i)}><span>${i + 1}.</span><span class="in${i === 2 ? " foc" : ""}">${v}${i === 2 ? '<i class="caret"></i>' : ""}</span>${i ? '<span class="b sm">×</span>' : ""}</div>`).join("")}${btn("Lägg till värde", "Add value", "sm", { hit: 1 })}</div></div></div>`),
    "varden-kor": () => beside(testPanel({ n: 3, key: "vendor", done: 2, hit: 0, bar: ROW2, now: NOW2 }), "card", "vendor", { val: { no: "20000", name: "First Up Cons." } }),
    "varden-protokoll": () => protocol(1, t("2 av 3 godkända", "2 of 3 passed", "b"), t("Rad 3 av 3 föll på steg 5.", "Row 3 of 3 failed on step 5."),
      `<div class="tb2 v"><div><span>#</span>${t("Leverantörsnr", "Vendor No.")}${t("Resultat", "Result")}${t("Orsak", "Reason")}</div>${[["30000", 0, 3], ["10000", 1, 1], ["20000", 1, 2]].map(([v, ok, no], i) => `<div ${a(i + 2)}><span>${no}</span><span>${v}</span>${ok ? t("✓ Godkänt", "✓ Passed", "b", 'class="y"') : t("✕ Underkänt", "✕ Failed", "b", 'class="x"')}${ok ? "<span></span>" : t("Steg 5: Momsgrupp saknas", "Step 5: VAT group is missing")}</div>`).join("")}</div>`),

    // ---- Handbok
    "handbok-skapa": () => dlg("doc", `${t("Processhandbok", "Process handbook", "h4")}${field("Titel", "Title", t("Handbok för inköp", "Purchasing handbook"))}
      <div class="fl">${t("Kapitel", "Chapters", "b")}${["po", "rec", "pay"].map((k, i) => `<div class="rw ch" ${a(i + 1)}><span class="no">${i + 1}</span>${name(k, "span", 'class="gr"')}<span class="b sm">↑</span><span class="b sm">↓</span><span class="b sm">✕</span></div>`).join("")}</div>
      <div class="g2">${field("Dokumentspråk", "Document language", lang, { sel: 1 })}${field("Format", "Format", "Word", { sel: 1 })}</div>${foot(btn("Stäng", "Close"), btn("Skapa processhandbok", "Create process handbook", "pri", { hit: 1 }))}`),

    // ---- Spela in (handskriven sida)
    "spela-in-starta": start,
    "spela-in-arbeta": () => beside(panel("rec", "02:35", `${sec("Skapa inköpsorder", "Create purchase order", btn("Byt namn", "Rename", "lnk sm"))}${live(1, "open", { i: 0 })}${live(2, "create", { i: 1 })}${live(3, "vendor", { i: 2 })}${live(4, "qty", { last: 1, count: 3, tools: chips(), i: 3, pin: 1 })}${waiting(2)}`,
      btn("Avsluta och spara", "Finish and save", "pri")), "card", "qty"),
    "spela-in-sektion": () => win(panel("rec", "02:41", `${live(4, "qty", { last: 1, count: 3, i: 0, tools: chips(1, 1) })}<div class="ns pin" data-pin="2" ${a(3)}><span class="in foc">${t("Släpp ordern", "Release the order")}<i class="caret"></i></span>${btn("Klar", "Done", "pri")}</div>${waiting()}`), "solo"),
    "spela-in-bild": () => win(panel("rec", "02:48", live(4, "qty", { last: 1, count: 2, i: 0, tpin: 1, pick: 1, more: `<div class="pk" ${a(2)}>${t("Steget har 2 bilder. Välj den som ska visas i dokumentet.", "The step has 2 images. Choose the one to show in the document.", "small")}${btn("Visa större", "Show larger", "sm")}<div>${[["vendor"], ["qty", 1]].map(([k, on], i) => `<span class="${on ? "on tap pin" : ""}"${on ? ' data-pin="2"' : ""}>${bc("card", k === "qty" ? k : "")}${t(`Bild ${i + 1}`, `Image ${i + 1}`)}${on ? cur : ""}</span>`).join("")}</div>${btn("Välj automatiskt", "Choose automatically", "lnk sm")}</div><div class="to">${chips()}</div>` })), "solo"),
    "spela-in-ta-bort": () => win(panel("rec", "03:20", `${live(5, "release", { i: 0 })}<div class="pin" data-pin="1">${live(6, "stats", { off: 1, i: 1, more: `<div class="to">${t("Visas inte i dokumentet.", "Not shown in the document.", "small")}${btn("Ta med igen", "Include again", "lnk sm")}</div>` })}</div>${waiting()}<div class="ts pin" data-pin="2" ${a(3)}>${t("Steg 6 tas inte med i dokumentet. Det finns kvar i inspelningen.", "Step 6 is left out of the document. It stays in the recording.")}${t("Ångra", "Undo", "b")}</div>`), "solo"),
    "spela-in-spara": saveForm,
    "spela-in-klart": () => win(panel("", "", `<div class="r"><i class="okc">✓</i>${t("Dokumentet är sparat som utkast", "The document is saved as a draft", "h4")}</div>
      <div class="stp">${btn("← Föregående", "← Previous", "sm")}${t("Steg 3 av 5", "Step 3 of 5", "b")}${btn("Nästa →", "Next →", "sm")}</div>
      <div class="pg1">${title("b")}${say("vendor", "p")}<div class="im">${pic("vendor")}</div>${btn("Visa hela bilden", "Show whole image", "lnk sm")}</div>
      <div class="sts">${t("Steg", "Steps")} <b>5</b>${t("Bilder", "Images")} <b>5</b>${t("Inspelningstid", "Recording time")} <b>04:12</b></div>
      <div class="cd rvf">${t("Granska dokumentet innan du delar det. Filerna märks som utkast tills du har gett ut det.", "Review the document before you share it. The files are marked as a draft until you have published it.", "small")}${btn("Granska dokumentet", "Review the document", "sm")}</div>
      ${t("Använd det direkt", "Use it right away", "small", 'class="up"')}${[
      [u.doc, "Dokument att dela", "A document to share", "Word-fil med alla steg, skärmbilder och markeringar.", "A Word file with every step, screenshot and highlight.", btn("Hämta Word-fil", "Download Word file", "sm pri") + btn("Dela länk", "Share link", "lnk sm")],
      ['<svg class="di" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/></svg>', "Testa processen", "Test the process", "Gör samma steg igen som ett test.", "Do the same steps again as a test.", btn("Starta test", "Start test", "sm")],
      ['<svg class="di" viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/></svg>', "Kort lista att klistra in", "A short list to paste", "En rad per steg.", "One line per step.", btn("Kopiera listan", "Copy the list", "sm")]].map(([ic, s, e, ps, pe, bs], i) => `<div class="cd us" ${a(i + 1)}><span class="ic">${ic}</span><div class="gr">${t(s, e, "b")}${t(ps, pe, "small")}<div class="r">${bs}</div></div></div>`).join("")}`, btn("Stäng panelen", "Close panel"), "white"), "solo")
  };
  function rail(on) {
    return [["Arbetssätt", "Way of working"], ["Mapp", "Folder"], ["Innehåll", "Contents"], ["Bjud in", "Invite"]].map(([s, e], i) => `<div class="${i === on ? "on" : i < on ? "y" : ""}"><i>${i < on ? "✓" : i + 1}</i>${t(s, e)}</div>`).join("");
  }
};
