// Lägger in canonical, hreflang, Open Graph, strukturerade data och språklänkar på alla sidor och skriver sitemap.xml.
// Taggarna tas från sidans <title> och <meta name="description">, och står mellan <!-- seo --> och <!-- /seo -->.
// Körs automatiskt av stamp-assets.js (och därmed av alla build-skript). Kan också köras själv: node seo-tags.js
//
// Varje språk har en egen adress: svenska /sida.html och engelska /en/sida.html (byggs av build-en.js).
const fs = require("fs");
const path = require("path");
const root = __dirname;
const SITE = "https://bc-process-studio.com/";
const NAME = "BC Process Studio";
// Sidor som inte ska synas i sökmotorer eller i sitemap.xml.
const NOINDEX = new Set(["404.html", "admin-consent-done.html"]);
// Sidor med en enda adress, som byter språk i webbläsaren. Tillägget och Microsoft Entra länkar till dem.
const ONE_ADDRESS = new Set([...NOINDEX, "admin-consent.html", "privacy.html"]);

const url = (file, lang) => SITE + (lang === "en" ? "en/" : "") + (file === "index.html" ? "" : file);
const attr = s => s.replace(/"/g, "&quot;");
const text = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const alternates = file => [["sv", url(file, "sv")], ["en", url(file, "en")], ["x-default", url(file, "en")]];

function structured(file, html, lang) {
  // Namnet som Google visar ovanför träffen hämtas från WebSite på startsidan.
  if (file === "index.html") return [
    { "@type": "WebSite", "@id": SITE + "#website", name: NAME, alternateName: ["BCPS", "bc-process-studio.com"], url: SITE, inLanguage: ["sv", "en"], publisher: { "@id": SITE + "#org" } },
    { "@type": "Organization", "@id": SITE + "#org", name: NAME, url: SITE, email: "info@bc-process-studio.com" }];
  if (/^guide-/.test(file)) {
    const h1 = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
    return [{ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "en" ? "Guides" : "Guider", item: url("guider.html", lang) },
      { "@type": "ListItem", position: 2, name: h1 }] }];
  }
  return null;
}

function seoBlock(file, html, lang) {
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || NAME;
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const one = ONE_ADDRESS.has(file);
  const address = url(file, one ? "sv" : lang);
  const data = structured(file, html, lang);
  const lines = !NOINDEX.has(file) ? [
    `<link rel="canonical" href="${address}">`,
    ...(one ? [] : alternates(file).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}">`))]
    : /<meta name="robots"/.test(html) ? [] : ['<meta name="robots" content="noindex">'];
  lines.push(
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${NAME}">`,
    `<meta property="og:title" content="${attr(title)}">`,
    ...(desc ? [`<meta property="og:description" content="${desc}">`] : []),
    ...(NOINDEX.has(file) ? [] : [`<meta property="og:url" content="${address}">`]),
    `<meta property="og:image" content="${SITE}og-image.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:locale" content="${lang === "en" ? "en_US" : "sv_SE"}">`,
    `<meta property="og:locale:alternate" content="${lang === "en" ? "sv_SE" : "en_US"}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    ...(data ? [`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>`] : []));
  return "<!-- seo -->\n" + lines.join("\n") + "\n<!-- /seo -->";
}

// SV och EN i toppmenyn som länkar mellan de två adresserna.
function langLinks(file, html, lang) {
  if (ONE_ADDRESS.has(file)) return html;
  const link = (l, href) => `<a href="${href}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`;
  const [sv, en] = lang === "en" ? ["../" + file, file] : [file, "en/" + file];
  return html.replace(/(<div class="lang"[^>]*>)[\s\S]*?(\n\s*<\/div>)/, (all, open, close) =>
    `${open}\n      ${link("sv", sv)}\n      ${link("en", en)}${close}`);
}

function apply(file, source, lang) {
  let html = source.replace(/\n?<!-- seo -->[\s\S]*?<!-- \/seo -->/, "");
  const block = seoBlock(file, html, lang);
  const desc = html.match(/<meta name="description"[^>]*>/);
  html = desc ? html.replace(desc[0], () => desc[0] + "\n" + block) : html.replace("</head>", () => block + "\n</head>");
  // Sidorna med en enda adress är på engelska om inte adressen säger något annat.
  if (lang === "sv" && !ONE_ADDRESS.has(file)) html = html.replace(/(\shref="(?:privacy|admin-consent)\.html)(#[^"]*)?"/g, (all, start, hash) => `${start}?lang=sv${hash || ""}"`);
  return langLinks(file, html, lang);
}

const pages = fs.readdirSync(root).filter(f => f.endsWith(".html")).sort();
let changed = 0;
for (const file of pages) {
  const full = path.join(root, file);
  const before = fs.readFileSync(full, "utf8");
  const html = apply(file, before, (before.match(/<html lang="([a-z]+)"/) || [])[1] || "sv");
  if (html !== before) { fs.writeFileSync(full, html, "utf8"); changed++; }
}

// Startsidan först, sedan övriga sidor i bokstavsordning. Båda språkversionerna, med hreflang-länkar till varandra.
const indexed = pages.filter(f => !NOINDEX.has(f)).sort((a, b) => (b === "index.html") - (a === "index.html"));
const entries = indexed.flatMap(f => ONE_ADDRESS.has(f) ? [`  <url><loc>${url(f, "sv")}</loc></url>`] : ["sv", "en"].map(l =>
  `  <url><loc>${url(f, l)}</loc>${alternates(f).map(([h, href]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${href}"/>`).join("")}</url>`));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + entries.join("\n") + "\n</urlset>\n";
const smPath = path.join(root, "sitemap.xml");
if (!fs.existsSync(smPath) || fs.readFileSync(smPath, "utf8") !== sitemap) fs.writeFileSync(smPath, sitemap, "utf8");
console.log(`SEO-taggar: uppdaterade ${changed} sidor, sitemap.xml med ${entries.length} adresser`);

module.exports = { apply, pages, ONE_ADDRESS };
