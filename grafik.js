// Rörelse och diagram: filmen på startsidan, grafik som ritas när den syns, testomgångarna och takten till go-live.
// Allt fungerar utan rörelse: med prefers-reduced-motion visas slutläget direkt.
(function () {
  "use strict";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = (sv, en) => document.documentElement.lang === "en" ? en : sv;
  const onLang = [];
  new MutationObserver(() => onLang.forEach(f => f())).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // --- Grafik som ritas en gång, när den syns.
  function whenSeen(el, run) {
    if (calm || !("IntersectionObserver" in window)) return;
    el.classList.add("wait");
    new IntersectionObserver((entries, io) => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.remove("wait"); if (run) run(); }));
    }, { threshold: 0.3 }).observe(el);
  }
  function countUp(node) {
    const to = Number(node.dataset.count), t0 = performance.now(), ms = 1100;
    (function tick(now) {
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  for (const el of document.querySelectorAll("[data-draw]"))
    whenSeen(el, () => el.querySelectorAll("[data-count]").forEach(countUp));

  // --- Filmen på startsidan: en inspelning som blir dokument, test och go-live.
  const film = document.querySelector(".film");
  if (film) {
    const nav = document.querySelector(".film-nav");
    const $ = s => film.querySelector(s), $$ = s => [...film.querySelectorAll(s)];
    const buttons = [...nav.querySelectorAll("[data-go]")], pause = nav.querySelector(".film-pause");
    const cursor = $(".cursor"), steps = $$(".rec li"), lines = $$(".fdoc li");
    const field = name => film.querySelector(`[data-f="${name}"]`);
    const full = { name: "Demokund AB", qty: "12", sum: "47 880,00" };
    const unlit = () => $$(".lit").forEach(n => n.classList.remove("lit"));
    // På mobil visas inte knappraden i panelen, så den sista rörelsen hoppas över där.
    const box = name => name === "post" ? $(".hit") : name === "stop" ? $(".rec-foot .h-rec") : name === "name" ? field("name").parentNode : field(name);
    function move(name) {
      const a = film.getBoundingClientRect(), b = box(name).getBoundingClientRect();
      cursor.style.transform = `translate(${b.left - a.left + b.width * (name === "name" ? .72 : .5)}px,${b.top - a.top + b.height * .55}px)`;
    }
    function press(name) {
      unlit(); box(name).classList.add("lit");
      cursor.classList.remove("click"); void cursor.offsetWidth; cursor.classList.add("click");
    }
    // Tidslinjen för varje scen: [millisekund, händelse].
    const type = (at, name) => [...full[name]].map((_, i) => [at + i * 62, () => {
      field(name).textContent = full[name].slice(0, i + 1);
      field(name).classList.toggle("caret", i + 1 < full[name].length);
    }]);
    const record = i => () => steps[i].classList.add("on");
    const play = i => () => { steps.forEach((s, k) => s.classList.toggle("now", k === i)); };
    const pass = i => () => { steps[i].classList.remove("now"); steps[i].classList.add("pass"); };
    const scenes = {
      rec: { ms: 9400, start() { fill(false); steps.forEach(s => s.classList.remove("on", "pass", "now")); }, at: [
        [400, record(0)], [700, () => move("name")], [1500, () => press("name")], ...type(1800, "name"), [2700, record(1)],
        [3200, () => move("qty")], [4000, () => press("qty")], ...type(4300, "qty"), [4600, () => { field("sum").textContent = full.sum; }], [4900, record(2)],
        [5400, () => move("post")], [6200, () => press("post")], [6600, record(3)],
        [7300, () => { if (box("stop").offsetWidth) move("stop"); }], [8200, () => { if (!box("stop").offsetWidth) return; press("stop"); unlit(); box("stop").classList.add("hot"); }]] },
      doc: { ms: 6600, start() { fill(true); lines.forEach(l => l.classList.remove("on")); $(".stamp").classList.remove("on"); }, at: [
        ...lines.map((l, i) => [500 + i * 650, () => l.classList.add("on")]), [3900, () => $(".stamp").classList.add("on")]] },
      test: { ms: 8200, start() { fill(false); steps.forEach(s => { s.classList.add("on"); s.classList.remove("pass", "now"); }); }, at: [
        [500, play(0)], [1200, pass(0)], [1300, play(1)], [1400, () => move("name")], [2200, () => press("name")], ...type(2350, "name"), [3100, pass(1)],
        [3200, play(2)], [3300, () => move("qty")], [4100, () => press("qty")], ...type(4250, "qty"), [4500, () => { field("sum").textContent = full.sum; }], [4800, pass(2)],
        [4900, play(3)], [5000, () => move("post")], [5800, () => press("post")], [6500, pass(3)], [6600, unlit]] },
      live: { ms: 6200, start() { fill(true); $(".flive").classList.add("wait"); }, at: [
        [450, () => { $(".flive").classList.remove("wait"); if (!calm) $$(".flive [data-count]").forEach(countUp); }]] }
    };
    const order = Object.keys(scenes);
    function fill(done) {
      unlit(); $$(".hot").forEach(n => n.classList.remove("hot"));
      for (const k of Object.keys(full)) { field(k).textContent = done ? full[k] : "\u00a0"; field(k).classList.remove("caret"); }
    }
    let scene = "", clock = 0, next = 0, last = 0, stopped = calm, visible = true;
    function go(name) {
      scene = name; clock = 0; next = 0;
      film.dataset.scene = name;
      scenes[name].start();
      buttons.forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.go === name));
        b.style.setProperty("--p", order.indexOf(b.dataset.go) < order.indexOf(name) ? 1 : 0);
      });
      if (stopped) finish();
    }
    // Stillbild: scenen som den ser ut när den är klar.
    function finish() {
      while (next < scenes[scene].at.length) scenes[scene].at[next++][1]();
      cursor.classList.remove("click");
      clock = scenes[scene].ms;
      buttons.find(b => b.dataset.go === scene).style.setProperty("--p", 1);
    }
    function frame(now) {
      const dt = Math.min(100, now - last); last = now;
      if (!stopped && visible) {
        clock += dt;
        const s = scenes[scene];
        while (next < s.at.length && s.at[next][0] <= clock) s.at[next++][1]();
        buttons[order.indexOf(scene)].style.setProperty("--p", Math.min(1, clock / s.ms));
        if (clock >= s.ms) go(order[(order.indexOf(scene) + 1) % order.length]);
      }
      requestAnimationFrame(frame);
    }
    function setStopped(value) {
      stopped = value;
      pause.classList.toggle("off", value);
      pauseLabel();
    }
    const pauseLabel = () => pause.setAttribute("aria-label", stopped ? T("Spela upp", "Play") : T("Pausa", "Pause"));
    onLang.push(pauseLabel);
    for (const s of Object.values(scenes)) s.at.sort((a, b) => a[0] - b[0]);
    film.classList.add("js");
    buttons.forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
    pause.addEventListener("click", () => {
      const atEnd = clock >= scenes[scene].ms;
      setStopped(!stopped);
      if (!stopped && atEnd) go(order[(order.indexOf(scene) + 1) % order.length]);
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; }, { threshold: 0.15 }).observe(film);
    setStopped(calm);
    go("rec");
    requestAnimationFrame(t => { last = t; frame(t); });
  }

  // --- En förklarande ruta vid muspekaren.
  let tip;
  function showTip(x, y, title, text) {
    if (!tip) { tip = document.createElement("div"); tip.className = "tip"; tip.append(document.createElement("b"), document.createElement("span")); document.body.append(tip); }
    tip.firstChild.textContent = title; tip.lastChild.textContent = text;
    tip.classList.add("on");
    tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, x - tip.offsetWidth / 2)) + "px";
    tip.style.top = y - tip.offsetHeight - 10 + "px";
  }
  const hideTip = () => tip && tip.classList.remove("on");
  addEventListener("scroll", hideTip, { passive: true });

  // --- Testomgångar: 22 tester i fyra omgångar, en ruta per test. Påhittade exempeldata.
  const roundsEl = document.getElementById("rounds");
  if (roundsEl) {
    const tests = [
      ["Skapa och bokföra försäljningsorder", "Create and post a sales order"], ["Leverera och fakturera delorder", "Ship and invoice a partial order"],
      ["Kreditnota till kund", "Credit memo to customer"], ["Skapa ny kund", "Create a new customer"], ["Returorder", "Sales return order"],
      ["Påminnelse till kund", "Reminder to customer"], ["Försäljningsoffert", "Sales quote"], ["Skapa och släppa inköpsorder", "Create and release a purchase order"],
      ["Bokföra inköpsorder", "Post a purchase order"], ["Kreditnota från leverantör", "Credit memo from vendor"], ["Betalningsförslag", "Payment suggestions"],
      ["Skapa ny leverantör", "Create a new vendor"], ["Inleverans till lagerplats", "Receipt to bin"], ["Plocklista", "Pick list"],
      ["Överföringsorder", "Transfer order"], ["Inventering", "Physical inventory"], ["Artikelomklassificering", "Item reclassification"],
      ["Skapa ny artikel", "Create a new item"], ["Bankavstämning", "Bank reconciliation"], ["Momsredovisning", "VAT statement"],
      ["Bokföra anläggningstillgång", "Post a fixed asset"], ["Månadsavslut", "Month-end closing"]];
    const failed = [[1, 2, 10, 12, 14, 15, 19], [8, 14, 15], [4, 8, 13, 15, 18], []];
    const versions = ["27.0", "27.0", "28.0", "28.0"];
    const det = document.getElementById("round-detail");
    const status = (r, n) => {
      const now = failed[r].includes(n), before = r > 0 && failed[r - 1].includes(n);
      if (now) return r > 0 && !before ? "new" : "fail";
      return before ? "fixed" : "pass";
    };
    const words = s => ({ new: T("Nytt fel", "New failure"), fail: T("Underkänt", "Failed"), fixed: T("Åtgärdat", "Fixed"), pass: T("Godkänt", "Passed") })[s];
    let chosen = 2;
    const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    function draw() {
      roundsEl.innerHTML = failed.map((f, r) => (r === 2 ? `<div class="upd">${T("Business Central uppdateras till 28.0", "Business Central is updated to 28.0")}</div>` : "") +
        `<button type="button" class="round" data-r="${r}" aria-pressed="${r === chosen}"><span><b>${T("Omgång", "Round")} ${r + 1}</b><small>Business Central ${versions[r]}</small></span>
        <span class="cells" aria-hidden="true">${tests.map((_, n) => `<i data-n="${n}" class="${f.includes(n) ? "no" : ""}" style="--n:${n};--r:${r}"></i>`).join("")}</span>
        <span class="res"><b>${22 - f.length} ${T("godkända", "passed")}</b><small>${f.length ? f.length + " " + T("underkända", "failed") : T("inga fel", "no failures")}</small></span></button>`).join("");
      detail();
    }
    function detail() {
      const of = s => tests.map((_, n) => n).filter(n => status(chosen, n) === s);
      const news = of("new"), fixed = of("fixed"), still = of("fail");
      const title = chosen === 0 ? T("Första omgången visar var ni börjar", "The first round shows where you start")
        : `${T("Omgång", "Round")} ${chosen + 1}: ${news.length} ${T(news.length === 1 ? "nytt fel" : "nya fel", news.length === 1 ? "new failure" : "new failures")}, ${fixed.length} ${T(fixed.length === 1 ? "åtgärdat" : "åtgärdade", "fixed")}`;
      det.innerHTML = `<h3>${title}</h3><ul>${[...news, ...still, ...fixed].map(n => { const s = status(chosen, n);
        return `<li>${esc(T(...tests[n]))}<span class="st ${s === "fixed" ? "ok" : s === "new" ? "no" : "skip"}">${words(s)}</span></li>`; }).join("")}</ul>`;
      // I den valda omgången lyser det som ändrades; resten tonas ned.
      for (const b of roundsEl.querySelectorAll(".round")) {
        const on = Number(b.dataset.r) === chosen;
        b.setAttribute("aria-pressed", String(on));
        b.querySelectorAll("i").forEach((c, n) => c.classList.toggle("dim", on && chosen > 0 && status(chosen, n) === "pass"));
      }
    }
    draw();
    onLang.push(draw);
    roundsEl.addEventListener("click", e => {
      const b = e.target.closest(".round");
      if (b) { roundsEl.classList.add("set"); chosen = Number(b.dataset.r); detail(); }
    });
    roundsEl.addEventListener("pointermove", e => {
      const c = e.target.closest(".cells i");
      if (!c) return hideTip();
      const b = c.getBoundingClientRect(), r = Number(c.closest(".round").dataset.r), n = Number(c.dataset.n);
      showTip(b.left + b.width / 2, b.top, T(...tests[n]), words(status(r, n)));
    });
    roundsEl.addEventListener("pointerleave", hideTip);
    whenSeen(roundsEl);
  }

  // --- Takten till go-live. Samma regel som i tillägget (schedule i src/document/overview-model.js):
  // godkända per dag de senaste 14 dagarna, gånger dagarna som är kvar, ska räcka till det som är kvar att testa.
  const pace = document.getElementById("pace");
  if (pace) {
    const total = 20, days = 14, daily = [2, 3, 3, 4, 5, 5, 5, 6, 8, 8, 9, 10, 11, 11, 12];
    const now = daily[days], passed = now - daily[0], left = total - now, rate = passed / days, max = 21;
    const svg = pace.querySelector("svg"), input = pace.querySelector("input"), out = pace.querySelector("output"), label = pace.querySelector("[data-days]");
    function draw() {
      const w = svg.clientWidth, h = 270, l = 30, r = 14, top = 30, bottom = 30;
      if (!w) return;
      const d = Number(input.value);
      const x = v => l + (v + days) / (days + max) * (w - l - r), y = v => h - bottom - v / 22 * (h - top - bottom);
      const at = now + rate * d, end = Math.min(total, at), reach = Math.min(d, left / rate), slow = rate * d < left;
      const flip = x(d) > w - 90;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.innerHTML = [0, 10].map(v => `<line class="ax" x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("") +
        `<line class="goal" x1="${l}" x2="${w - r}" y1="${y(total)}" y2="${y(total)}"/><text x="${l - 8}" y="${y(total) + 4}" text-anchor="end">20</text><text x="${l + 4}" y="${y(total) - 8}">${T("Alla 20 processer", "All 20 processes")}</text>
        <line class="day" x1="${x(d)}" x2="${x(d)}" y1="${top - 8}" y2="${y(0)}"/><text class="k" x="${x(d) + (flip ? 4 : 0)}" y="${top - 14}" text-anchor="${flip ? "end" : "middle"}">Go-live</text>
        <line class="fc" x1="${x(0)}" y1="${y(now)}" x2="${x(reach)}" y2="${y(end)}"/>
        ${slow ? `<line class="gap" x1="${x(d)}" x2="${x(d)}" y1="${y(end) - 5}" y2="${y(total) + 5}"/>` : ""}
        <polyline class="act" points="${daily.map((v, i) => `${x(i - days)},${y(v)}`).join(" ")}"/>
        <circle class="dot" cx="${x(0)}" cy="${y(now)}" r="6"/><circle class="dot" cx="${x(reach)}" cy="${y(end)}" r="5"/>
        <text class="k" x="${x(0) - 10}" y="${y(now) - 10}" text-anchor="end">${now} ${T("godkända", "passed")}</text>
        <text x="${l}" y="${h - 8}">${w < 480 ? T("−14 dagar", "−14 days") : T("14 dagar sedan", "14 days ago")}</text><text x="${x(0)}" y="${h - 8}" text-anchor="middle">${T("I dag", "Today")}</text>`;
      label.textContent = T(`om ${d} dagar`, `in ${d} days`);
      out.className = slow ? "" : "ok";
      out.textContent = slow
        ? T(`I den här takten hinner ni inte testa allt före go-live. Godkända i test de senaste ${days} dagarna: ${passed}. Kvar att testa: ${left}.`, `At this pace, not everything will be tested before go-live. Passed in the last ${days} days: ${passed}. Left to test: ${left}.`)
        : T(`Takten räcker, så Översikt varnar inte. Kvar att testa: ${left}.`, `The pace is enough, so Overview gives no warning. Left to test: ${left}.`);
      input.setAttribute("aria-valuetext", label.textContent);
    }
    input.addEventListener("input", draw);
    onLang.push(draw);
    new ResizeObserver(draw).observe(svg);
    draw();
  }

  // --- Priser: räknaren. Listpriserna kommer från products/4-priser.js, i kronor; euro är en tiondel.
  const money = kr => T(String(kr).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0kr", "€" + String(kr / 10).replace(/\B(?=(\d{3})+$)/g, ","));
  const calc = document.getElementById("calc");
  if (calc) {
    const p = JSON.parse(calc.dataset.prices), $ = s => calc.querySelector(s);
    const envs = $("#calc-envs"), users = $("#calc-users"), max = p.direct + p.directExtra * (envs.max - 1);
    const sum = (el, kr) => { el.textContent = money(kr) + " "; const small = document.createElement("small"); small.textContent = T("per månad", "per month"); el.append(small); };
    // Det totala priset delat med antalet användare. Licensen gäller per miljö, så det här är bara en jämförelse.
    const perUser = (el, kr) => {
      const each = kr / T(1, 10) / Number(users.value), digits = each < T(10, 1000) && each % 1 ? 2 : 0;
      const shown = each.toLocaleString(T("sv-SE", "en-IE"), { minimumFractionDigits: digits, maximumFractionDigits: digits });
      const exact = Math.abs(each - Number(each.toFixed(digits))) < 1e-9;
      const b = document.createElement("b");
      b.textContent = T(shown + "\u00a0kr", "€" + shown);
      el.replaceChildren(T(exact ? "Motsvarar " : "Motsvarar ca ", exact ? "Equals " : "Equals about "), b, T(" per användare och månad", " per user and month"));
    };
    function draw() {
      const n = Number(envs.value), direct = p.direct + p.directExtra * (n - 1), partner = p.partner + p.partnerExtra * (n - 1);
      const how = (base, extra) => n === 1 ? "" : `${money(base)} + ${n - 1} × ${money(extra)}. `;
      $("[data-envs]").textContent = n;
      $("[data-users]").textContent = users.value + T(", samma totalpris", ", same total");
      sum($("[data-direct]"), direct); sum($("[data-partner]"), partner);
      perUser($("[data-direct-per]"), direct); perUser($("[data-partner-per]"), partner);
      $("[data-direct-bar]").style.setProperty("--w", 100 * direct / max + "%");
      $("[data-partner-bar]").style.setProperty("--w", 100 * partner / max + "%");
      $("[data-direct-how]").textContent = how(p.direct, p.directExtra) + T("Kan sägas upp varje månad.", "Can be cancelled every month.");
      $("[data-partner-how]").textContent = how(p.partner, p.partnerExtra) + T(`${money(partner * 12)} per år, ${money((direct - partner) * 12)} lägre än månadsvis.`, `${money(partner * 12)} per year, ${money((direct - partner) * 12)} less than monthly.`);
    }
    envs.addEventListener("input", draw); users.addEventListener("input", draw);
    onLang.push(draw); draw();
  }

  // --- Partnersidan: nivå och rabatt efter antal betalande kunder.
  const levels = document.getElementById("levels");
  if (levels) {
    const steps = JSON.parse(levels.dataset.levels), list = Number(levels.dataset.list), input = levels.querySelector("input");
    const names = [["Partner", "Partner"], ["Premiumpartner", "Premium partner"], ["Elitpartner", "Elite partner"]];
    function draw() {
      const n = Number(input.value), at = steps.filter(([from]) => n >= from).length - 1, rate = steps[at][1];
      levels.querySelectorAll(".lvl-names > div").forEach((d, i) => d.classList.toggle("on", i === at));
      levels.querySelectorAll(".lvl-bars i").forEach((b, i) => b.classList.toggle("on", i < n));
      levels.querySelector("[data-what]").textContent = T(`${n} ${n === 1 ? "betalande kund" : "betalande kunder"}, ${rate} % rabatt`, `${n} paying ${n === 1 ? "customer" : "customers"}, ${rate}% discount`);
      const sum = levels.querySelector("[data-sum]"), small = document.createElement("small");
      sum.textContent = money(n * list * rate / 100) + " ";
      small.textContent = T("i rabatt per år", "in discount per year");
      sum.append(small);
      input.setAttribute("aria-valuetext", levels.querySelector("[data-what]").textContent);
    }
    input.addEventListener("input", draw);
    onLang.push(draw); draw();
  }
})();
