// Byggstenar för bilderna i guiderna: BC Process Studios egna sidor och paneler, ritade i HTML så att de
// är skarpa, går att läsa i mobilen och finns på båda språken. Jämförda med version 5.1.0 som den ser ut
// när den körs. Själva bilderna står i guide-shots.js, stilen i guide-bilder.css.
module.exports = h => {
  const { t, extIcon } = h;
  // Rörelse när bilden syns: a(n) är ordningen. Utan rörelse visas slutläget.
  const a = i => `data-a style="--i:${i}"`;
  const cur = '<i class="cur"><svg viewBox="0 0 24 24"><path d="M5 2.500l13.500 11-6.200.7 3.500 6.600-2.900 1.500-3.400-6.700L5 20z"/></svg></i>';
  const logo = '<svg class="lg" viewBox="0 0 128 128"><rect x="4" y="4" width="120" height="120" rx="26" fill="#00838a"/><text x="67" y="85" fill="#fff" font-family="Segoe UI,Arial" font-size="64" font-weight="700" text-anchor="middle">B</text></svg>';
  const doc = '<svg class="di" viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M10 11h5M10 14.500h5M10 18h3"/></svg>';
  const bug = '<svg class="di" viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>';

  // Knapp: k = "pri" (fylld), "lnk" (länk), "off". hit: pekaren klickar här. pin: siffra som bildtexten nämner.
  const btn = (sv, en, k = "", { hit, pin } = {}) =>
    `<span class="b ${k}${hit ? " tap" : ""}${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""}>${t(sv, en)}${hit ? cur : ""}</span>`;
  const chip = (sv, en, k = "") => t(sv, en, "span", `class="chip2 ${k}"`);
  const field = (sv, en, value, { help, sel, hit, pin } = {}) =>
    `<div class="fl${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""}>${t(sv, en, "b")}<span class="in${sel ? " sel" : ""}${hit ? " foc" : ""}">${value || "&nbsp;"}</span>${help ? t(help[0], help[1], "small") : ""}</div>`;
  const check = (on, sv, en, off) => `<div class="ck${off ? " off" : ""}"><i class="${on ? "y" : ""}"></i>${t(sv, en)}</div>`;

  // ---- Business Central, som i skärmbilderna. page: "list" eller "card". hot: det som är markerat.
  // crop: bara delen runt markeringen, så som dokumentet visar den.
  const HOT = { new: [10, 49, 34, 13], vendor: [82, 77, 74, 12], qty: [204, 151, 40, 12], release: [10, 49, 38, 13], date: [82, 91, 74, 12], stats: [88, 49, 40, 13] };
  function bc(page, hot, { crop, val = {}, frame = "red", cls = "", tall } = {}) {
    const s = (sv, en, x, y, c = "", size = 6.5, more = "") => t(sv, en, "text", `x="${x}" y="${y}" font-size="${size}" class="${c}" ${more}`);
    const n = (txt, x, y, c = "", size = 6.5, more = "") => `<text x="${x}" y="${y}" font-size="${size}" class="${c}" ${more}>${txt}</text>`;
    const line = (x, y, w) => `<path d="M${x} ${y}h${w}" class="u"/>`;
    const v = Object.assign({ no: "10000", name: "Fabrikam, Inc.", date: "2026-11-22", qty: "5" }, val);
    let body;
    if (page === "list") {
      const rows = [["106016", "10000", "Fabrikam, Inc.", 1], ["106017", "20000", "First Up Consultants", 0], ["106018", "30000", "Graphic Design Institute", 1], ["106019", "40000", "Wide World Importers", 0], ["106020", "50000", "Nod Publishers", 0]];
      body = s("Inköpsorder", "Purchase Orders", 14, 44, "h", 9) +
        `<path d="M15 55.500h5M17.500 53v5" class="i"/>` + s("Ny", "New", 23, 58) + s("Redigera lista", "Edit List", 50, 58) + s("Ta bort", "Delete", 100, 58) +
        `<path d="M8 66h304" class="l"/>` +
        s("Nr", "No.", 14, 77, "s") + s("Leverantörsnr", "Vendor No.", 64, 77, "s") + s("Leverantörsnamn", "Vendor Name", 124, 77, "s") + s("Status", "Status", 236, 77, "s") + line(14, 81, 292) +
        rows.map(([no, vn, name, rel], k) => { const y = 91 + k * 14; return n(no, 14, y, "k") + n(vn, 64, y) + n(name, 124, y) + (rel ? s("Släppt", "Released", 236, y) : s("Öppen", "Open", 236, y)) + `<path d="M14 ${y + 4}h292" class="l"/>`; }).join("");
    } else {
      body = s("Inköpsorder", "Purchase Order", 14, 44, "h", 9) + n("106021", 88, 44, "s") +
        `<path d="M14 55.500l2 2 4-4.500" class="i"/>` + s("Släpp", "Release", 23, 58) + s("Bokför", "Post", 56, 58) + s("Statistik", "Statistics", 92, 58) +
        `<path d="M8 66h304" class="l"/>` + s("Allmänt", "General", 14, 74, "h", 6.5) +
        s("Leverantörsnr", "Vendor No.", 14, 85, "s") + n(v.no, 86, 85) + line(84, 88, 70) +
        s("Leverantörsnamn", "Vendor Name", 168, 85, "s") + n(v.name, 238, 85) + line(236, 88, 70) +
        s("Bokföringsdatum", "Posting Date", 14, 99, "s") + n(v.date, 86, 99) + line(84, 102, 70) +
        s("Status", "Status", 168, 99, "s") + (val.released ? s("Släppt", "Released", 238, 99) : s("Öppen", "Open", 238, 99)) + line(236, 102, 70) +
        s("Rader", "Lines", 14, 122, "h", 6.5) + `<path d="M14 127h292" class="l"/>` +
        s("Typ", "Type", 14, 137, "s") + s("Nr", "No.", 60, 137, "s") + s("Beskrivning", "Description", 116, 137, "s") + s("Antal", "Quantity", 240, 137, "s", 6.5, 'text-anchor="end"') + s("Enhet", "Unit", 262, 137, "s") + line(14, 141, 292) +
        s("Artikel", "Item", 14, 159) + n("1906-S", 60, 159) + n("ATHENS Mobile Pedestal", 116, 159) + n(v.qty, 240, 159, "", 6.5, 'text-anchor="end"') + s("ST", "PCS", 262, 159) + `<path d="M14 165h292" class="l"/>`;
    }
    // Resten av kortet, för paneler som är högre än sidan ovan.
    const more = s("Fakturering", "Invoicing", 14, 196, "h", 6.5) + `<path d="M14 201h292" class="l"/>` +
      [["Valutakod", "Currency Code", "Leveransdatum", "Shipment Date"], ["Betalningsvillkor", "Payment Terms", "Momsbokföringsmall", "VAT Bus. Posting"], ["Förfallodatum", "Due Date", "Lagerställe", "Location Code"]].map(([l, le, r, re], k) => { const y = 213 + k * 14; return s(l, le, 14, y, "s") + line(84, y + 3, 70) + s(r, re, 168, y, "s") + line(236, y + 3, 70); }).join("");
    const box = HOT[hot];
    // Beskärningen börjar i sidans kant när markeringen ryms där, så att ledtexten syns hel.
    const view = crop && box ? (() => {
      const w = crop === true ? 172 : crop, hh = w * .5625;
      return [box[0] + box[2] + 8 <= w + 4 ? 4 : Math.min(320 - w, box[0] + box[2] - w + 30), Math.max(28, Math.min(180 - hh, box[1] + box[3] / 2 - hh * .5)), w, hh];
    })() : [0, 0, 320, tall ? 330 : 180];
    return `<svg class="bcs ${cls}" viewBox="${view.map(x => +x.toFixed(1)).join(" ")}"><path d="M0 0h320v330H0z" fill="#f1efee"/><path d="M0 0h320v13H0z" fill="#00404f"/>${n("Dynamics 365 Business Central", 7, 9, "w", 6)}<path d="M0 13h320v13H0z" fill="#fff"/>${n("CRONUS", 7, 22, "h", 6)}${s("Kunder", "Customers", 44, 22, "s", 6)}${s("Leverantörer", "Vendors", 84, 22, "s", 6)}${s("Artiklar", "Items", 132, 22, "s", 6)}<rect x="6" y="31" width="308" height="${tall ? 294 : 146}" rx="2" class="c"/>${body}${tall && page === "card" ? more : ""}${box ? `<rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" rx="1.500" class="hot ${frame}"/>` : ""}</svg>`;
  }

  // ---- Stegen i exempelprocessen, med dokumentets egna ord.
  const STEPS = {
    open: ["Öppna sidan <i>Inköpsorder</i>.", "Open the <i>Purchase Orders</i> page.", "list", ""],
    create: ["Börja skapa en ny <i>inköpsorder</i> genom att välja <i>Ny</i> på sidan <i>Inköpsorder</i>.", "Start creating a new <i>purchase order</i> by selecting <i>New</i> on the <i>Purchase Orders</i> page.", "list", "new"],
    vendor: ["Ange <b>10000</b> i <i>Leverantörsnr</i>.", "Enter <b>10000</b> in <i>Vendor No.</i>", "card", "vendor"],
    qty: ["Ange <b>5</b> i <i>Antal</i>.", "Enter <b>5</b> in <i>Quantity</i>.", "card", "qty"],
    release: ["Välj <i>Släpp</i> på sidan <i>Inköpsorder</i>.", "Choose <i>Release</i> on the <i>Purchase Order</i> page.", "card", "release"],
    stats: ["Välj <i>Statistik</i> på sidan <i>Inköpsorder</i>.", "Choose <i>Statistics</i> on the <i>Purchase Order</i> page.", "card", "stats"]
  };
  const say = (key, tag = "span", attrs = "") => t(STEPS[key][0], STEPS[key][1], tag, attrs);
  const pic = (key, opts = {}) => bc(STEPS[key][2], STEPS[key][3], Object.assign({ crop: true }, opts));

  // ---- Fönster och sidor
  const win = (inner, cls = "") => `<div class="win ${cls}">${inner}</div>`;
  const TABS = [["ov", "Översikt", "Overview"], ["doc", "Dokument", "Documents"], ["test", "Tester", "Tests"], ["set", "Inställningar", "Settings"]];
  // Flikarna som kom efter 5.1.0 visas bara i bilderna som handlar om dem.
  const MORE = { train: ["train", "Utbildning", "Training"], users: ["users", "Användare", "Users"] };
  const bar = (on, cust) => `<div class="ab">${logo}<b class="an">BC Process Studio</b>${cust ? `<span class="cu">${t("Kund", "Customer")}<span class="in sel">${cust}</span></span>` : ""}<span class="tb${on === "users" ? " end" : ""}">${(on === "users" ? [...TABS, MORE.users] : on === "train" ? [...TABS.slice(0, 3), MORE.train, TABS[3]] : TABS).map(([k, sv, en]) => t(sv, en, "span", k === on ? 'class="on"' : "")).join("")}</span></div>`;
  const app = (on, body, { cust, cls = "" } = {}) => win(bar(on, cust) + `<div class="cv">${body}</div>`, cls);
  // Dialog över en nedtonad sida. side: stegen till vänster i guiden för den delade mappen.
  const dlg = (on, body, { side } = {}) => win(`<div class="dim">${bar(on)}<div class="sk"><i></i><i></i><i></i><i></i></div></div><div class="dl${side ? " two" : ""}" ${a(1)}>${side ? `<div class="ds">${side}</div>` : ""}<div class="db">${body}</div></div>`, "dlw");
  const foot = (...b) => `<div class="ft2">${b.join("")}</div>`;
  const h1 = (sv, en, more = "") => `<div class="hd1">${t(sv, en, "h4")}${more}</div>`;
  const card = (inner, cls = "", more = "") => `<div class="cd ${cls}" ${more}>${inner}</div>`;

  // Granskningen: huvud, spår (Spela in, Granska, Dela), verktygsrad och innehåll.
  const review = (tab, tools, body) => win(`<div class="rh"><div>${t("Dokumentation: Skapa och släppa inköpsorder", "Documentation: Create and release a purchase order", "b")}${t("Dokument: Svenska · Gränssnitt: Svenska", "Document: English · Interface: English", "small")}</div>${btn("Stäng", "Close")}</div>
    <div class="tr">${t("✓ Spela in", "✓ Record", "span", 'class="ok"')}<i>→</i>${t("Granska", "Review", "span", `class="p${tab === "review" ? " on" : ""}"`)}<i>→</i>${t("Dela", "Share", "span", `class="p${tab === "share" ? " on" : ""}"`)}<span class="sp"></span><span>${t("Version", "Version", "b")} ${chip("Utkast 1.0", "Draft 1.0", "draft")}</span></div>
    <div class="tl">${tools}</div>${body}`);
  // Stegets kort i granskningen: bilden till vänster, texten till höger.
  const stepCard = (n, key, { ok, text, below = "", under = "" } = {}) => `<div class="sc${ok ? " ok" : ""}"><div class="st1"><span class="no">${n}</span>${t("Instruktion", "Instruction", "b")}${ok ? t("Godkänt", "Approved", "span", 'class="gd"') : chip("Ej granskat", "Not reviewed", "gray")}<span class="sp"></span>${btn("Redigera", "Edit", "sm")}${btn("Dölj", "Hide", "sm")}<span class="b sm">···</span></div>
    <div class="s2"><div><div class="im">${pic(key, { crop: 230 })}</div><div class="r">${btn("Visa större", "Show larger", "sm")}${btn("Redigera bild", "Edit image", "sm")}${btn("Byt bild", "Change image", "sm")}</div>${under}</div><div class="tx2">${text || say(key, "p")}${below}</div></div></div>`;
  const stepList = (items, on, done) => `<div class="sl">${t("Steg", "Steps", "b")}${t(`${done} av 5 godkända`, `${done} of 5 approved`, "small")}<div class="pg"><i style="--w:${Math.round(done / 5 * 100)}%"></i></div>${items.map(([n, key], k) => `<div class="si${n === on ? " on" : ""}${n <= done ? " ok" : ""}" ${a(k)}><span class="no">${n}</span><div>${say(key)}${n <= done ? t("Godkänt", "Approved", "small") : t("Ej granskat", "Not reviewed", "small")}</div></div>`).join("")}</div>`;

  // Menyn under knappen i verktygsfältet, över Business Central.
  const popup = (body, { pin } = {}) => win(h.chrome(undefined, extIcon(pin)) + `<div class="bw"><div class="bk">${bc("list", "")}</div><div class="pp" ${a(1)}><div class="pp-h">${logo}<b>BC Process Studio</b><span class="lgc">${t("SV", "EN")} ▾</span><small>Record once. Document, test and go live.</small></div><div class="pp-b">${body}</div></div></div>`);
  const idle = t("Inte aktiv", "Not active", "div", 'class="idle"');
  const opt = (sv, en, hSv, hEn, { k = "", hit, pin, more = "" } = {}) => `<div class="op ${k}${hit ? " tap" : ""}${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""}>${t(sv, en, "b")}${t(hSv, hEn)}${more}${hit ? cur : ""}</div>`;
  const optDoc = o => opt("Dokumentera en process", "Document a process", "Spela in och skapa steg-för-steg-dokumentation.", "Record a workflow as step-by-step documentation.", Object.assign({ k: "pri" }, o));
  const optBug = more => opt("Rapportera ett problem", "Report a problem", "Syns problemet i Business Central nu?", "Is the problem showing in Business Central now?", { more: more || `<span class="yn">${btn("Ja, rapportera det nu", "Yes, report it now")}${btn("Nej, spela in stegen", "No, record the steps")}</span>` });
  const optLib = () => opt("Öppna BC Process Studio", "Open BC Process Studio", "Se vad som väntar på dig, dina dokument och tester.", "See what is waiting for you, your documents and tests.");

  // Panelen bredvid Business Central. state: "rec", "bug" (rött band) eller "" (utan band).
  const panel = (state, time, body, ft = "", cls = "") => `<div class="pn ${state || "plain"} ${cls}">${state ? `<div class="bn ${state}"><i></i>${state === "bug" ? t("Spelar in ett fel", "Recording an error") : t("Spelar in en process", "Recording a process")}<em>${time}</em></div>` : ""}${state ? `<div class="mt">Sandbox · CRONUS<br>${t("Händelser: 31 · Skärmbilder: 5", "Events: 31 · Screenshots: 5")}</div>` : ""}<div class="bd">${body}</div>${ft ? `<div class="pf">${ft}</div>` : ""}</div>`;
  const sec = (sv, en, links = "") => `<div class="se">${t(sv, en, "b")}<span class="sp"></span>${links}</div>`;
  const live = (n, key, { last, off, count, tools, i = 0, more = "", pin, tpin, pick } = {}) => `<div class="ls${last ? " last" : ""}${off ? " off" : ""}${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""} ${a(i)}><span class="no">${off ? "–" : n}</span><div class="lx">${say(key, "p")}${t("Inköpsorder", key === "create" || key === "open" ? "Purchase Orders" : "Purchase Order", "small")}</div><span class="th${tpin ? " pin sel" : ""}"${tpin ? ` data-pin="${tpin}"` : ""}>${pic(key, { crop: 200 })}${count ? `<em>${count}</em>` : ""}</span>${tools ? `<div class="to">${tools}</div>` : off || pick ? "" : `<div class="to">${btn("Ändra…", "Change…", "lnk sm")}</div>`}${more}</div>`;
  const glyph = d => `<svg class="gl2" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const LINES = glyph("M4 6h16M4 12h16M4 18h9"), HIDE = glyph("M4 4l16 16M9 6.500A9 9 0 0 1 21 12a13 13 0 0 1-2.500 3.300M6 8.500A13 13 0 0 0 3 12a9 9 0 0 0 12 5.500");
  const chips = (hit, pin) => `${btn(`${LINES}Ny sektion efter`, `${LINES}New section after`, "sm", { hit, pin })}${btn(`${HIDE}Ta inte med`, `${HIDE}Leave out`, "sm")}`;
  const waiting = pin => `<div class="wt${pin ? " pin" : ""}"${pin ? ` data-pin="${pin}"` : ""}><i></i><i></i><i></i>${t("Fortsätt i Business Central – nästa steg visas här.", "Continue in Business Central – the next step appears here.")}</div>`;
  // Panelen med Business Central bakom.
  const beside = (pnl, page = "card", hot = "", opts = {}) => win(h.chrome() + `<div class="bs"><div class="bl">${bc(page, hot, Object.assign({ tall: 1 }, opts))}</div>${pnl}</div>`);

  // Papper: dokument, protokoll och lathund.
  const paper = (inner, { stack = true, acc } = {}) => `<div class="ps${stack ? " stack" : ""}"${acc ? ` style="--doc:${acc}"` : ""}><div class="pr">${inner}</div></div>`;
  const dstep = (n, key, i = n) => `<div class="dr" ${a(i)}><div>${t(`Steg ${n}`, `Step ${n}`, "b", 'class="sn1"')}${say(key, "p")}</div><div class="im">${pic(key)}</div></div>`;
  const radios = (on, sv = ["Godkänd", "Underkänd", "Överhoppad", "Ej testad"], en = ["Passed", "Failed", "Skipped", "Not run"], hit) => `<div class="ra">${sv.map((s, k) => `<span class="${k === on ? "on" : ""}${hit === k ? " tap" : ""}">${t(s, en[k])}${hit === k ? cur : ""}</span>`).join("")}</div>`;

  return { a, cur, logo, doc, bug, btn, chip, field, check, bc, say, pic, win, bar, app, dlg, foot, h1, card, review, stepCard, stepList, popup, idle, opt, optDoc, optBug, optLib, panel, sec, live, chips, waiting, beside, paper, dstep, radios };
};
