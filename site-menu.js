// Toppmenyns beteende på alla sidor (markeringen kommer från site-nav.js, stilen från site-nav.css).
(function () {
  // Toppmenyn: en meny öppen i taget, stängs vid klick utanför och med Esc. Hamburgermenyn på smala skärmar.
  const menus = [...document.querySelectorAll(".top details.menu")];
  for (const menu of menus) {
    document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
    menu.addEventListener("toggle", () => { if (menu.open) for (const m of menus) if (m !== menu) m.open = false; });
    menu.addEventListener("keydown", e => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
    for (const a of menu.querySelectorAll("a")) a.addEventListener("click", () => { menu.open = false; });
  }
  const burger = document.querySelector(".top .burger");
  if (burger) {
    const top = burger.closest(".top");
    const setOpen = open => { top.classList.toggle("nav-open", open); burger.setAttribute("aria-expanded", String(open)); };
    burger.addEventListener("click", () => setOpen(!top.classList.contains("nav-open")));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("nav-open")) { setOpen(false); burger.focus(); } });
    for (const a of top.querySelectorAll("nav a")) a.addEventListener("click", () => setOpen(false));
  }
})();
