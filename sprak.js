// Språkval på sidor som finns på både svenska (/sida.html) och engelska (/en/sida.html).
// SV och EN i toppmenyn är vanliga länkar. Här sparas valet, så att den som har valt ett språk
// får det även vid nästa besök. .htaccess väljer språk vid första besöket.
(function () {
  const links = [...document.querySelectorAll(".lang a[data-lang]")];
  for (const a of links) a.addEventListener("click", () => {
    try { localStorage.setItem("bcps-lang", a.dataset.lang); } catch { /* Länken fungerar ändå. */ }
    if (location.hash) a.hash = location.hash;
  });
  // Byt bara vid ett direkt besök: inte inne på sajten, inte från en länk på en annan webbplats och inte när adressen anger språk.
  if (document.referrer || new URLSearchParams(location.search).has("lang")) return;
  let saved = null;
  try { saved = localStorage.getItem("bcps-lang"); } catch { /* Inget sparat val. */ }
  const other = saved !== document.documentElement.lang && links.find(a => a.dataset.lang === saved);
  if (!other) return;
  const to = new URL(other.href);
  to.search = location.search;
  // ?lang=sv hindrar .htaccess från att skicka tillbaka en webbläsare på engelska.
  if (saved === "sv") to.searchParams.set("lang", "sv");
  to.hash = location.hash;
  location.replace(to);
})();
