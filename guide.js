// Gemensamt för guidebiblioteket och guiderna: sök och innehållsförteckning.
// Den engelska sidan är en egen fil (build-en.js). Bara 404.html, som har en enda adress, byter språk i webbläsaren.
(function () {
  if (!document.querySelector('link[rel="alternate"][hreflang]')) switchInPlace();

  function switchInPlace() {
    // Toppmenyn finns på alla sidor, så dess engelska text står här (kopia av NAV_EN i site-nav.js).
    const NAV_EN = {"ft_tag": "From recorded process to go-live in Business Central.", "ft_co": "Company", "ft_policy": "Privacy policy", "ft_terms": "Terms", "nav_label": "Site", "nav_open": "Menu", "nav_product": "Product", "nav_who": "Who it's for", "nav_res": "Resources", "nav_cta": "Get started", "nav_doc": "Process documents", "nav_doc_d": "Record once, get a finished document with screenshots.", "nav_tests": "Tests", "nav_tests_d": "Turn documents into tests, test suites and test protocols.", "nav_bugs": "Bug reports", "nav_bugs_d": "Error message, technical details and screenshots in one report.", "nav_golive": "Go-live analysis", "nav_golive_d": "See which processes are reviewed, tested and ready.", "nav_training": "Training", "nav_training_d": "New employees learn your processes at their own pace.", "nav_who1": "Consultants and partners", "nav_who1_d": "Documentation and tests for every customer.", "nav_who2": "Key users", "nav_who2_d": "Teach colleagues your own processes step by step.", "nav_who3": "Test and project managers", "nav_who3_d": "Follow test status and see when you are ready for go-live.", "nav_start": "Get started", "nav_start_d": "Install and make your first recording.", "nav_guides": "Guides", "nav_guides_d": "Step by step for every feature.", "nav_faq": "FAQ", "nav_faq_d": "Answers about licensing, data, documents and tests.", "nav_news": "What's new", "nav_news_d": "What is new in each version.", "nav_privacy": "Privacy", "nav_privacy_d": "Where your data is stored and when it leaves your computer.", "nav_pricing": "Pricing", "nav_contact": "Contact", "nav_contact_d": "Book a demo or ask a question.", "nav_partner": "Become a partner"};
    const EN = Object.assign({}, window.GUIDE_EN || {}, NAV_EN);
    const nodes = [...document.querySelectorAll("[data-i18n]")];
    const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
    const desc = document.querySelector('meta[name="description"]');
    const SV = { _title: document.title, _desc: desc ? desc.content : "" };
    for (const el of nodes) if (!(el.dataset.i18n in SV)) SV[el.dataset.i18n] = el.innerHTML;
    // data-i18n-attr="placeholder:key;aria-label:key2"
    const pairs = el => el.dataset.i18nAttr.split(";").map(p => p.split(":"));
    for (const el of attrNodes) for (const [attr, key] of pairs(el)) if (!(key in SV)) SV[key] = el.getAttribute(attr);

    let current = "sv";
    function setLang(lang, remember) {
      current = lang;
      const dict = lang === "en" ? EN : SV;
      const text = key => (dict[key] != null ? dict[key] : SV[key]);
      for (const el of nodes) el.innerHTML = text(el.dataset.i18n);
      for (const el of attrNodes) for (const [attr, key] of pairs(el)) el.setAttribute(attr, text(key));
      document.documentElement.lang = lang;
      document.title = text("_title");
      if (desc) desc.content = text("_desc");
      for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      // Interna länkar behåller språket.
      for (const a of document.querySelectorAll("a[href]")) {
        const href = a.getAttribute("href");
        if (!/^[a-z0-9-]+\.html/i.test(href)) continue;
        const [path, hash] = href.split("#");
        const [file, query] = path.split("?");
        const params = new URLSearchParams(query || "");
        params.set("lang", lang);
        a.setAttribute("href", file + "?" + params + (hash ? "#" + hash : ""));
      }
      if (remember) { try { localStorage.setItem("bcps-lang", lang); } catch { /* Språket gäller ändå på sidan. */ } }
    }

    let start = new URLSearchParams(location.search).get("lang");
    if (start !== "sv" && start !== "en") { try { start = localStorage.getItem("bcps-lang"); } catch { start = null; } }
    if (start !== "sv" && start !== "en") start = (navigator.language || "sv").toLowerCase().startsWith("sv") ? "sv" : "en";
    setLang(start, false);
    for (const b of document.querySelectorAll("[data-lang]")) b.addEventListener("click", () => setLang(b.dataset.lang, true));
  }

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Guidebiblioteket: sök och kategorier.
  const search = document.getElementById("search");
  if (search) {
    const cards = [...document.querySelectorAll(".lib .card")];
    const cats = [...document.querySelectorAll(".lib .cat")];
    const buttons = [...document.querySelectorAll(".filters [data-filter]")];
    const empty = document.getElementById("empty");
    let filter = "all";
    const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    function apply() {
      const words = norm(search.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const card of cards) {
        const hay = norm(card.textContent + " " + (card.dataset.words || ""));
        const ok = (filter === "all" || card.dataset.cat === filter) && words.every(w => hay.includes(w));
        card.hidden = !ok;
        if (ok) shown++;
      }
      for (const cat of cats) cat.hidden = !cat.querySelector(".card:not([hidden])");
      empty.classList.toggle("on", shown === 0);
    }
    search.addEventListener("input", apply);
    for (const b of buttons) b.addEventListener("click", () => {
      filter = b.dataset.filter;
      for (const o of buttons) o.setAttribute("aria-pressed", String(o === b));
      apply();
    });
    document.getElementById("clear").addEventListener("click", () => {
      search.value = ""; filter = "all";
      for (const o of buttons) o.setAttribute("aria-pressed", String(o.dataset.filter === "all"));
      apply(); search.focus();
    });
    const q = new URLSearchParams(location.search).get("q");
    if (q) search.value = q;
    apply();
  }

  // Bilderna rör sig en gång när de syns. Utan stöd, eller med minskad rörelse, visas de färdiga från början.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const show = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { show.unobserve(e.target); requestAnimationFrame(() => e.target.classList.remove("wait")); }
    }, { rootMargin: "0px 0px -18% 0px", threshold: .12 });
    for (const m of document.querySelectorAll(".mock")) { m.classList.add("wait"); show.observe(m); }
    // Utskrift ska visa hela bilderna.
    addEventListener("beforeprint", () => document.querySelectorAll(".mock.wait").forEach(m => m.classList.remove("wait")));
  }

  // En guide: markera avsnittet som syns i innehållsförteckningen.
  const toc = [...document.querySelectorAll(".toc a[href^='#']")];
  if (toc.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting)
        toc.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }, { rootMargin: "-12% 0px -78% 0px" });
    for (const a of toc) { const s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); }
  }
})();
