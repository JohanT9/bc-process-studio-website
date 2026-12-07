// Toppmenyn för undersidorna, gemensam för build-guides.js, build-news.js och build-products.js.
// guider.html och guide-spela-in.html är handskrivna och har en kopia av samma meny.
// Engelska texter: nav_home, nav_guides, nav_news i sidans GUIDE_EN; produktmenyns texter står i guide.js.
const PRODUCT = [
  ["overview", "index.html", "nav_overview", "Översikt"],
  ["tests", "tester.html", "nav_tests", "Tester"],
  ["bugs", "felrapporter.html", "nav_bugs", "Felrapporter"],
  ["golive", "go-live.html", "nav_golive", "Go-live"]
];

module.exports = function nav(current) {
  const cur = id => (id === current ? ' aria-current="page"' : "");
  const inProduct = PRODUCT.some(([id]) => id === current);
  const items = PRODUCT.map(([id, href, key, sv]) => `<a href="${href}"${cur(id)} data-i18n="${key}">${sv}</a>`).join("\n          ");
  return `<nav aria-label="Webbplats" data-i18n-attr="aria-label:nav_label">
      <details class="menu">
        <summary${inProduct ? ' class="on"' : ""} data-i18n="nav_home">Produkten</summary>
        <div class="menu-panel">
          ${items}
        </div>
      </details>
      <a href="guider.html"${cur("guides")} data-i18n="nav_guides">Guider</a>
      <a href="nyheter.html"${cur("news")} data-i18n="nav_news">Nyheter</a>
    </nav>`;
};
