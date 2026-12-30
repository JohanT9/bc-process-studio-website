// Körs i deploy.yml före uppladdningen. Webbhotellets FTP kortar inte av en fil som skrivs över
// med en kortare: slutet av den gamla filen blir kvar och syns längst ner på sidan. Filer som
// blivit kortare än den publicerade fylls därför ut med radbrytningar till samma längd.
// Längderna står i listan som FTP-Deploy-Action själv sparar på servern vid varje publicering.
// Listan hämtas med samma FTP-uppgifter som uppladdningen; webbplatsens robotskydd stoppar skript.
const fs = require("fs");
const { spawnSync } = require("child_process");
const TEXT = /(\.(html|css|js|xml|txt|php)|\.htaccess)$/;

function download() {
  const { FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_SERVER_DIR = "" } = process.env;
  if (!FTP_SERVER || !FTP_USERNAME || !FTP_PASSWORD) throw new Error("FTP-uppgifterna saknas");
  // En inledande / betyder serverns rot, vilket curl skriver som %2F.
  const dir = FTP_SERVER_DIR.replace(/^\.\//, "").split("/").map(encodeURIComponent).join("/").replace(/^\//, "%2F");
  const quote = (v) => `"${v.replace(/[\\"]/g, "\\$&")}"`;
  // Uppgifterna skickas via stdin så att de inte syns i processlistan. "insecure" är samma
  // certifikatkontroll som FTP-Deploy-Action använder; anslutningen är krypterad.
  const input = [
    `url = ${quote(`ftp://${FTP_SERVER}/${dir}.ftp-deploy-sync-state.json`)}`,
    `user = ${quote(`${FTP_USERNAME}:${FTP_PASSWORD}`)}`,
    "ssl-reqd", "insecure", "silent", "show-error", "connect-timeout = 20", "max-time = 60", "retry = 3",
  ].join("\n");
  const run = spawnSync("curl", ["--config", "-"], { input, encoding: "utf8" });
  if (run.status === 78) return null; // listan finns inte: första publiceringen
  if (run.status !== 0) throw new Error(`curl ${run.status}: ${run.stderr || run.error}`);
  return run.stdout;
}

try {
  const text = download();
  // Listan kan själv ha fått kvar ett gammalt slut. Den slutar vid första "}" i radens början.
  const end = text ? text.search(/^\}/m) : -1;
  const files = text ? JSON.parse(end < 0 ? text : text.slice(0, end + 1)).data : [];
  let padded = 0;
  for (const { type, name, size } of files) {
    if (type !== "file" || !TEXT.test(name) || !fs.existsSync(name)) continue;
    const missing = size - fs.statSync(name).size;
    if (missing <= 0) continue;
    fs.appendFileSync(name, "\n".repeat(missing));
    console.log(`${name}: ${missing} tomma rader`);
    padded++;
  }
  console.log(`${files.length} publicerade filer lästa, ${padded} filer fylldes ut.`);
} catch (e) {
  console.error(`Kunde inte läsa listan över publicerade filer, så inget laddas upp. ${e.message}`);
  process.exit(1);
}
