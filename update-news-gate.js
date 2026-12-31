// Läser vilken version av BC Process Studio som ligger ute i Edge Add-ons och sparar den som
// storeVersion i news-gate.json:  node update-news-gate.js
// Körs av .github/workflows/news-after-edge.yml. Butikens öppna adress visar versionen först när
// Microsoft har certifierat den (även för dolda tillägg); innan dess svarar den 404.
// Vid nätverksfel eller okänt svar ändras ingenting, så att nästa körning försöker igen.
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "news-gate.json");
const gate = JSON.parse(fs.readFileSync(file, "utf8"));

const parse = v => {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(v || "").trim());
  return m ? m.slice(1).map(Number) : null;
};
const newer = (a, b) => {
  const x = parse(a), y = parse(b);
  if (!y) return true;
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

async function main() {
  const url = `https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/${gate.crxId}`;
  let response;
  try {
    response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(30000) });
  } catch (error) {
    console.log(`::warning::Kunde inte nå Edge Add-ons (${error.message}). Försöker igen vid nästa körning.`);
    return;
  }
  if (response.status === 404) {
    console.log("Edge Add-ons har ingen certifierad version av BC Process Studio än.");
    return;
  }
  if (!response.ok) {
    console.log(`::warning::Edge Add-ons svarade ${response.status}. Försöker igen vid nästa körning.`);
    return;
  }
  const body = await response.json().catch(() => null);
  const version = body && body.version;
  if (!parse(version)) {
    console.log("::warning::Edge Add-ons svar saknar ett versionsnummer. Ingenting ändrades.");
    return;
  }
  console.log(`Edge Add-ons har version ${version}.`);
  if (!newer(version, gate.storeVersion)) return;
  gate.storeVersion = version;
  // Dagen versionen kom ut i butiken (svensk tid). build-news.js visar den i stället för release notes egen dag.
  gate.storeDates = Object.assign({}, gate.storeDates,
    { [version]: new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" }) });
  fs.writeFileSync(file, JSON.stringify(gate, null, 2) + "\n", "utf8");
  console.log(`news-gate.json: storeVersion är nu ${version}.`);
}

main();
