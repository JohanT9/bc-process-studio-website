// "Prova själv" på startsidan: besökaren spelar in en order, får ett dokument och ser testet spelas upp.
// Allt händer i sidan. Inget sparas eller skickas. Stilen finns i prova.css.
(function () {
  "use strict";
  const root = document.getElementById("prova");
  if (!root) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = (sv, en) => document.documentElement.lang === "en" ? en : sv;
  const app = root.querySelector(".try-app");
  const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 250) : ms));
  const PRICE = 3990;
  const choices = { name: T(["Demokund AB", "Exempel AB", "Testbolaget AB"], ["Demo Customer Ltd", "Example Ltd", "Test Company Ltd"]), qty: ["4", "12", "40"] };
  const label = { name: T("Kundnamn", "Customer Name"), qty: T("Antal", "Quantity") };
  const post = T("Bokför…", "Post…");
  let steps, values, run = 0;

  app.innerHTML = `
    <div class="try-coach"><p aria-live="polite"></p><div class="try-btns"></div></div>
    <div class="try-stage">
      <div class="try-bc">
        <div class="try-bar">Dynamics 365 Business Central</div>
        <h3>${T("Försäljningsorder", "Sales Order")} SO-1042</h3>
        <div class="try-act"><button type="button" data-t="post">${post}</button></div>
        <h4>${T("Allmänt", "General")}</h4>
        <div class="try-row"><span>${label.name}</span><div class="try-f"><button type="button" data-t="name" aria-expanded="false"></button></div></div>
        <h4>${T("Rad: Cykel, standard", "Line: Bicycle, standard")}</h4>
        <div class="try-row"><span>${label.qty}</span><div class="try-f"><button type="button" data-t="qty" aria-expanded="false"></button></div></div>
        <div class="try-row"><span>${T("Radbelopp", "Line Amount")}</span><b class="try-sum"></b></div>
        <svg class="try-cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2l14 11-6.5.8 3.7 6.8-2.7 1.4-3.6-6.9L5 19.5z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>
      </div>
      <div class="try-panel"><div class="try-ph"></div><p class="try-empty"></p><ol class="try-steps"></ol></div>
    </div>`;
  const $ = s => app.querySelector(s);
  const stage = $(".try-stage"), bc = $(".try-bc"), list = $(".try-steps"), cur = $(".try-cur");
  const target = t => $(`[data-t="${t}"]`);

  function coach(text, sub, buttons) {
    const p = $(".try-coach p"), had = $(".try-coach").contains(document.activeElement);
    p.textContent = text;
    if (sub) p.append(Object.assign(document.createElement("small"), { textContent: sub }));
    $(".try-btns").replaceChildren(...(buttons || []).map(([name, cls, act]) => {
      const el = document.createElement(typeof act === "string" ? "a" : "button");
      el.textContent = name; el.className = cls;
      if (typeof act === "string") el.href = act; else { el.type = "button"; el.addEventListener("click", act); }
      return el;
    }));
    const first = $(".try-btns").firstElementChild;
    if (had && first) first.focus({ preventScroll: true });
  }
  function phase(name, head) { app.dataset.p = name; $(".try-ph").textContent = head; }
  function show(t, value) {
    const b = target(t);
    b.textContent = value || T(t === "name" ? "Välj kund" : "Välj antal", t === "name" ? "Choose a customer" : "Choose a quantity");
    b.classList.toggle("empty", !value);
    if (t === "qty") $(".try-sum").textContent = value ? (value * PRICE).toLocaleString(T("sv-SE", "en-GB"), { minimumFractionDigits: 2 }) : "";
  }
  function clearOrder() { show("name"); show("qty"); app.querySelectorAll(".hit,.next").forEach(n => n.classList.remove("hit", "next")); app.querySelectorAll(".try-msg,.try-doc,.try-opts").forEach(n => n.remove()); }
  function enable(on) { for (const t of ["name", "qty", "post"]) target(t).disabled = !on || (t !== "post" && !!values[t]); }
  const plain = s => s.t === "open" ? T("Öppna sidan Försäljningsorder", "Open the Sales Order page") : s.t === "post" ? T(`Välj ${post}`, `Choose ${post}`)
    : T(`Ange ${s.v} i ${label[s.t]}`, `Enter ${s.v} in ${label[s.t]}`);
  function addStep(s) {
    const li = document.createElement("li");
    const n = document.createElement("i"), text = document.createElement("span");
    n.textContent = list.children.length + 1; text.textContent = plain(s);
    li.append(n, text); list.append(li);
    return li;
  }
  function message(title, text, good) {
    const m = document.createElement("div"), b = document.createElement("b");
    m.className = "try-msg" + (good ? " good" : ""); b.textContent = title; m.append(b, text); bc.append(m);
  }

  function start() {
    run++; steps = []; values = {};
    clearOrder(); list.replaceChildren(); enable(false);
    $(".try-empty").hidden = false;
    $(".try-empty").textContent = T("Här skrivs stegen medan du arbetar.", "The steps are written here while you work.");
    phase("idle", "BC Process Studio");
    coach(T("Starta en inspelning och lägg en order.", "Start a recording and enter an order."), T("Välj kund och antal och bokför. BC Process Studio skriver.", "Choose a customer and a quantity, then post. BC Process Studio does the writing."),
      [[T("Spela in", "Record"), "rec-b", record]]);
  }
  function record() {
    $(".try-empty").hidden = true;
    phase("rec", T("Spelar in en process", "Recording a process"));
    steps.push({ t: "open" }); addStep(steps[0]);
    enable(true); hint();
    target(values.name ? "qty" : "name").focus({ preventScroll: true });
  }
  function hint() {
    const next = !values.name ? "name" : !values.qty ? "qty" : "post";
    for (const t of ["name", "qty", "post"]) target(t).classList.toggle("next", t === next);
    coach({ name: T("Välj en kund.", "Choose a customer."), qty: T("Välj ett antal.", "Choose a quantity."), post: T("Bokför ordern.", "Post the order.") }[next],
      steps.length > 1 ? T("Steget skrevs åt dig. Fortsätt som vanligt.", "The step was written for you. Carry on as usual.") : T("Klicka i det gulmarkerade fältet.", "Click the field marked in yellow."));
  }
  // Det valda värdet flyger från Business Central till panelen och blir ett steg.
  function fly(from, text, li) {
    if (calm || !from.animate) return;
    const a = from.getBoundingClientRect(), b = li.getBoundingClientRect();
    const f = document.createElement("div");
    f.className = "try-fly"; f.textContent = text; f.style.left = a.left + "px"; f.style.top = a.top + "px";
    document.body.append(f);
    f.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${(b.left - a.left) * .5}px,${(b.top - a.top) * .5 - 36}px) scale(1.06)`, opacity: 1, offset: .5 }, { transform: `translate(${b.left + 34 - a.left}px,${b.top + 6 - a.top}px) scale(.85)`, opacity: .2 }],
      { duration: 620, easing: "cubic-bezier(.4,0,.2,1)" }).finished.catch(() => {}).then(() => f.remove());
  }
  function took(t, v) {
    const s = { t, v }; steps.push(s);
    fly(target(t), v || post, addStep(s));
  }
  function closeOptions(back) {
    const o = $(".try-opts"); if (!o) return;
    const b = o.previousElementSibling; o.remove(); b.setAttribute("aria-expanded", "false"); if (back) b.focus({ preventScroll: true });
  }
  function options(t) {
    const open = target(t).getAttribute("aria-expanded") === "true";
    closeOptions();
    if (open) return;
    const o = document.createElement("div"); o.className = "try-opts";
    for (const v of choices[t]) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = v;
      b.addEventListener("click", () => {
        closeOptions(); values[t] = v; show(t, v); enable(true); took(t, v); hint();
        target(!values.name ? "name" : !values.qty ? "qty" : "post").focus({ preventScroll: true });
      });
      o.append(b);
    }
    target(t).after(o); target(t).setAttribute("aria-expanded", "true");
    o.firstChild.focus({ preventScroll: true });
  }
  for (const t of ["name", "qty"]) target(t).addEventListener("click", () => options(t));
  app.addEventListener("keydown", e => { if (e.key === "Escape") closeOptions(true); });
  document.addEventListener("click", e => { if (!e.target.closest(".try-f")) closeOptions(); });
  target("post").addEventListener("click", async () => {
    if (!values.name || !values.qty) { hint(); return; }
    const me = run;
    took("post"); target("post").classList.remove("next"); enable(false);
    coach(T("Klart. Dokumentet skrivs …", "Done. Writing the document …"));
    await wait(1000);
    if (me === run) paper();
  });

  function paper() {
    phase("doc", "BC Process Studio");
    const rich = { open: T("Öppna sidan <b>Försäljningsorder</b>.", "Open the <b>Sales Order</b> page."), post: T(`Välj <b>${post}</b> och bekräfta.`, `Choose <b>${post}</b> and confirm.`) };
    const line = s => rich[s.t] || T(`Ange <b>${s.v}</b> i fältet <b>${label[s.t]}</b>.`, `Enter <b>${s.v}</b> in the <b>${label[s.t]}</b> field.`);
    const d = document.createElement("div"); d.className = "try-doc";
    d.innerHTML = `<div class="try-paper"><h3>${T("Skapa och bokföra försäljningsorder", "Create and post a sales order")}</h3><p>${T("Processdokument, version 1", "Process document, version 1")}</p><ol>${steps.map((s, i) =>
      `<li style="--i:${i}"><i>${i + 1}</i><div>${line(s)}</div><div class="try-pic" aria-hidden="true">${label[s.t] || ""}<span>${s.v || (s.t === "post" ? post : "SO-1042")}</span></div></li>`).join("")}</ol></div>`;
    stage.append(d);
    coach(T("Ditt dokument är klart, med dina egna värden.", "Your document is ready, with your own values."), T("Samma inspelning är också ett test.", "The same recording is also a test."),
      [[T("Spela upp testet", "Play the test"), "", () => play(false)]]);
    $(".try-btns button").focus({ preventScroll: true });
  }

  async function play(updated) {
    const me = ++run, gone = () => me !== run;
    clearOrder(); enable(false);
    list.querySelectorAll("li").forEach(li => { li.className = ""; const e = li.querySelector("em"); if (e) e.remove(); });
    phase("test", T("Spelar upp testet", "Playing the test"));
    coach(updated ? T("Business Central har uppdaterats. Player testar igen …", "Business Central has been updated. Player tests again …") : T("Luta dig tillbaka. Player gör stegen åt dig …", "Sit back. Player does the steps for you …"));
    cur.classList.add("on");
    for (const [i, s] of steps.entries()) {
      const li = list.children[i]; li.classList.add("run");
      if (s.t !== "open") {
        const a = bc.getBoundingClientRect(), b = target(s.t).getBoundingClientRect();
        cur.style.transform = `translate(${b.left - a.left + Math.min(b.width * .6, 150)}px,${b.top - a.top + b.height * .5}px)`;
        await wait(700); if (gone()) return;
        app.querySelectorAll(".hit").forEach(n => n.classList.remove("hit"));
        target(s.t).classList.add("hit");
        if (s.v) for (let n = 1; n <= s.v.length; n++) { show(s.t, s.v.slice(0, n)); await wait(calm ? 0 : 45); if (gone()) return; }
      }
      await wait(450); if (gone()) return;
      const bad = updated && s.t === "post";
      li.className = bad ? "no" : "ok";
      const em = document.createElement("em"); em.textContent = bad ? T("Underkänd", "Failed") : T("Godkänd", "Passed"); li.append(em);
    }
    cur.classList.remove("on");
    app.querySelectorAll(".hit").forEach(n => n.classList.remove("hit"));
    if (!updated) {
      phase("done", T("Alla steg är godkända", "All steps passed"));
      message(T("Testet är klart", "The test is finished"), T("4 av 4 steg godkända. Du får ett protokoll att skriva under.", "4 of 4 steps passed. You get a protocol to sign."), true);
      coach(T("Alla steg godkända. Men vad händer när Business Central uppdateras?", "Every step passed. But what happens when Business Central is updated?"), "",
        [[T("Uppdatera och testa igen", "Update and test again"), "", () => play(true)]]);
    } else {
      phase("fail", T("Underkänt på steg 4", "Failed at step 4"));
      message(T("Lagerställekod måste ha ett värde i Försäljningsrad.", "Location Code must have a value in Sales Line."), T("Med ett klick blir det en felrapport med felmeddelande och skärmbild.", "One click turns it into a bug report with the error message and a screenshot."));
      coach(T("Player hittade felet innan dina användare gjorde det.", "Player found the error before your users did."), T("Prova med era egna processer i 14 dagar.", "Try it with your own processes for 14 days."),
        [[T("Kom igång", "Get started"), "", "kom-igang.html"], [T("Börja om", "Start over"), "quiet", start]]);
    }
    const first = $(".try-btns").firstElementChild; if (app.contains(document.activeElement) || document.activeElement === document.body) first.focus({ preventScroll: true });
  }

  root.hidden = false;
  start();
  // Sektionen visas först nu, så en länk hit måste hitta fram i efterhand.
  if (location.hash === "#prova") root.scrollIntoView();
})();
