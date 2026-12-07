// Kontaktsidan med formuläret (byggs av contactForm i build-products.js, skickas av kontakt.js till contact.php).
module.exports = () => ({
  file: "kontakt.html", cls: "p-doc", current: "contact", noFinal: true, script: "kontakt.js",
  title: ["Kontakt", "Contact"],
  desc: ["Kontakta BC Process Studio: boka en demo, ställ en fråga eller fråga om licenser.",
    "Contact BC Process Studio: book a demo, ask a question or ask about licenses."],
  eyebrow: ["Kontakt", "Contact"],
  h1: ["Hör av dig", "Get in touch"],
  lead: ["Boka en demo, ställ en fråga eller fråga om licenser. Skriv några rader, så svarar vi.",
    "Book a demo, ask a question or ask about licenses. Write a few lines and we will reply."],
  blocks: [{ type: "form" }]
});
