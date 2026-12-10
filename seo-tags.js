// Lägger in canonical-länk, Open Graph- och Twitter-taggar i <head> på alla sidor och skriver sitemap.xml.
// Taggarna tas från sidans <title> och <meta name="description">, och står mellan <!-- seo --> och <!-- /seo -->.
// Körs automatiskt av stamp-assets.js (och därmed av alla build-skript). Kan också köras själv: node seo-tags.js
const fs = require("fs");
const path = require("path");
const root = __dirname;
const SITE = "https://bc-process-studio.com/";
// Sidor som inte ska synas i sökmotorer eller i sitemap.xml.
const NOINDEX = new Set(["404.html", "admin-consent-done.html"]);

const url = file => SITE + (file === "index.html" ? "" : file);
const attr = s => s.replace(/"/g, "&quot;");

function tags(file, html) {
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "BC Process Studio";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const lang = (html.match(/<html lang="([a-z]+)"/) || [])[1] || "sv";
  const lines = !NOINDEX.has(file) ? [`<link rel="canonical" href="${url(file)}">`]
    : /<meta name="robots"/.test(html) ? [] : ['<meta name="robots" content="noindex">'];
  lines.push(
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="BC Process Studio">',
    `<meta property="og:title" content="${attr(title)}">`,
    ...(desc ? [`<meta property="og:description" content="${desc}">`] : []),
    ...(NOINDEX.has(file) ? [] : [`<meta property="og:url" content="${url(file)}">`]),
    `<meta property="og:image" content="${SITE}og-image.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:locale" content="${lang === "en" ? "en_US" : "sv_SE"}">`,
    `<meta property="og:locale:alternate" content="${lang === "en" ? "sv_SE" : "en_US"}">`,
    '<meta name="twitter:card" content="summary_large_image">');
  return "<!-- seo -->\n" + lines.join("\n") + "\n<!-- /seo -->";
}

const pages = fs.readdirSync(root).filter(f => f.endsWith(".html")).sort();
let changed = 0;
for (const file of pages) {
  const full = path.join(root, file);
  const before = fs.readFileSync(full, "utf8");
  let html = before.replace(/\n?<!-- seo -->[\s\S]*?<!-- \/seo -->/, "");
  const block = tags(file, html);
  const desc = html.match(/<meta name="description"[^>]*>/);
  html = desc ? html.replace(desc[0], desc[0] + "\n" + block) : html.replace("</head>", block + "\n</head>");
  if (html !== before) { fs.writeFileSync(full, html, "utf8"); changed++; }
}

// Startsidan först, sedan övriga sidor i bokstavsordning.
const indexed = pages.filter(f => !NOINDEX.has(f)).sort((a, b) => (b === "index.html") - (a === "index.html"));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + indexed.map(f => `  <url><loc>${url(f)}</loc></url>`).join("\n") + "\n</urlset>\n";
const smPath = path.join(root, "sitemap.xml");
if (!fs.existsSync(smPath) || fs.readFileSync(smPath, "utf8") !== sitemap) fs.writeFileSync(smPath, sitemap, "utf8");
console.log(`SEO-taggar: uppdaterade ${changed} sidor, sitemap.xml med ${indexed.length} adresser`);
