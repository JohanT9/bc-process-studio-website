// Lokal förhandsvisning: node serve.js  ->  http://localhost:4173
const http = require("http"), fs = require("fs"), path = require("path");
require("./build-en"); // De engelska sidorna i en/.
const root = __dirname, port = Number(process.env.PORT) || 4173;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  const name = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(root, name.endsWith("/") ? name + "index.html" : name);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { fs.readFile(path.join(root, "404.html"), (e, page) => res.writeHead(404, { "Content-Type": types[".html"] }).end(e ? "Not found" : page)); return; }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" }).end(data);
  });
}).listen(port, "127.0.0.1", () => console.log("http://localhost:" + port));
