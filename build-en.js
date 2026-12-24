// Bygger de engelska sidorna i en/ från de svenska:  node build-en.js
// Varje svensk sida har sin engelska text i window.GUIDE_EN. Här sätts den in i sidan, så att
// sökmotorer och länkförhandsvisningar får en riktig engelsk sida på en egen adress, /en/sida.html.
// Körs av "Publish website" vid varje publicering och av serve.js. en/ sparas inte i repot.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { NAV_EN } = require("./site-nav");
const { apply, pages, ONE_ADDRESS } = require("./seo-tags");
const root = __dirname;
const out = path.join(root, "en");

const attr = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Byter innehållet i varje element med data-i18n, och attributen i data-i18n-attr.
function translate(file, html, en) {
  const missing = new Set();
  const tag = /<([a-z][a-z0-9]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
  let result = "", pos = 0, m;
  while ((m = tag.exec(html))) {
    const [all, name, attrs] = m;
    let open = all;
    for (const pair of ((attrs.match(/\sdata-i18n-attr="([^"]*)"/) || [])[1] || "").split(";").filter(Boolean)) {
      const [a, key] = pair.split(":");
      if (en[key] == null) { missing.add(key); continue; }
      open = open.replace(new RegExp(`(\\s${a}=")[^"]*"`), (x, start) => start + attr(en[key]) + '"');
    }
    result += html.slice(pos, m.index) + open;
    pos = tag.lastIndex;
    const key = (attrs.match(/\sdata-i18n="([^"]*)"/) || [])[1];
    if (key == null) continue;
    if (en[key] == null) { missing.add(key); continue; }
    // Sluttaggen: räkna med element av samma sort inuti.
    const same = new RegExp(`<(/?)${name}\\b[^>]*>`, "gi");
    same.lastIndex = pos;
    let depth = 1, end;
    while (depth && (end = same.exec(html))) depth += end[1] ? -1 : 1;
    if (depth) throw new Error(`${file}: <${name} data-i18n="${key}"> saknar sluttagg`);
    result += en[key];
    pos = tag.lastIndex = end.index;
  }
  if (missing.size) console.warn(`${file}: saknar engelsk text för ${[...missing].join(", ")}`);
  return result + html.slice(pos);
}

function english(file, source) {
  const dict = /<script>\s*(?:\/\/[^\n]*\n\s*)*(window\.GUIDE_EN = \{[\s\S]*?)<\/script>\n?/;
  const found = source.match(dict);
  if (!found) throw new Error(`${file}: hittar inte window.GUIDE_EN`);
  const window = {};
  vm.runInNewContext(found[1], { window });
  const en = { ...window.GUIDE_EN, ...NAV_EN };
  let html = translate(file, source.replace(dict, ""), en)
    .replace(/<html lang="sv"/, '<html lang="en"')
    .replace(/<title>[^<]*<\/title>/, () => `<title>${attr(en._title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, (all, start) => start + attr(en._desc) + '"');
  // En mapp ner: filer och sidor som bara finns en gång ligger ett steg upp.
  html = html.replace(/(\s(?:href|src|action)=")([a-z0-9-]+\.(?:html|css|js|php|png))([^"]*")/gi, (all, start, target, rest) => {
    if (!target.endsWith(".html")) return start + "../" + target + rest;
    if (!ONE_ADDRESS.has(target)) return all;
    return start + "../" + target + rest.replace("?lang=sv", "?lang=en");
  });
  return apply(file, html, "en");
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
const files = pages.filter(f => !ONE_ADDRESS.has(f));
for (const file of files) fs.writeFileSync(path.join(out, file), english(file, fs.readFileSync(path.join(root, file), "utf8")), "utf8");
console.log(`Byggde ${files.length} engelska sidor i en/`);
