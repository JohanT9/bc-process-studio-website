// Sätter ?v=<innehållshash> på sajtens egna CSS- och JS-filer i alla sidor, så att webbläsare
// hämtar en ny version när filen ändras i stället för att visa den gamla ur cachen.
// Kör efter build-guides/build-news/build-products och efter varje ändring i en CSS- eller JS-fil:
//   node stamp-assets.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const root = __dirname;
const assets = ["grafik.css", "grafik.js", "prova.css", "prova.js", "guide.css", "guide-bilder.css", "produkt.css", "site-nav.css", "guide.js", "site-menu.js", "sprak.js", "kontakt.js", "partner.js"];
const hash = Object.fromEntries(assets.map(a =>
  [a, crypto.createHash("sha1").update(fs.readFileSync(path.join(root, a))).digest("hex").slice(0, 8)]));
const pattern = new RegExp(`((?:href|src)=")(${assets.map(a => a.replace(".", "\\.")).join("|")})(?:\\?v=[0-9a-f]+)?(")`, "g");
let changed = 0;
for (const file of fs.readdirSync(root).filter(f => f.endsWith(".html"))) {
  const full = path.join(root, file);
  const before = fs.readFileSync(full, "utf8");
  const after = before.replace(pattern, (m, pre, name, post) => `${pre}${name}?v=${hash[name]}${post}`);
  if (after !== before) { fs.writeFileSync(full, after, "utf8"); changed++; }
}
console.log(`Stämplade ${changed} sidor: ` + assets.map(a => `${a}?v=${hash[a]}`).join(", "));

// Canonical, Open Graph-taggar och sitemap.xml.
require("./seo-tags");
