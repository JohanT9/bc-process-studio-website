// Sidan som visas när en adress inte finns (404). .htaccess pekar hit med ErrorDocument.
// base="/" gör att länkar, CSS och JS fungerar även när den saknade adressen ligger i en undermapp.
module.exports = () => ({
  file: "404.html", cls: "p-doc", current: "", base: "/",
  title: ["Sidan finns inte", "Page not found"],
  desc: ["Sidan du letade efter finns inte på BC Process Studios webbplats.",
    "The page you were looking for does not exist on the BC Process Studio website."],
  eyebrow: ["404", "404"],
  h1: ["Sidan finns inte", "Page not found"],
  lead: ["Länken kan vara gammal eller felstavad. Börja på startsidan eller leta bland guiderna.",
    "The link may be old or misspelled. Start on the home page or look through the guides."],
  primary: ["index.html", "Till startsidan", "Go to the home page"],
  guide: ["guider.html", "Visa guiderna", "Browse the guides"],
  blocks: []
});
