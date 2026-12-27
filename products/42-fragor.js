// FAQ. Startsidan visar fyra av dem (vad som behövs, var data sparas, anpassningar och licensen):
// ändras ett sådant svar här ska det ändras i index.html också.
const { coming: released } = require("../guides/lib/release"); // Utbildning och roller, se guides/lib/release.js.
module.exports = () => ({
  file: "vanliga-fragor.html", cls: "p-doc", current: "faq", noFinal: true, script: "kontakt.js",
  seo: ["FAQ: vanliga frågor och svar", "FAQ: questions and answers"],
  title: ["FAQ", "FAQ"],
  desc: ["Svar på vanliga frågor om BC Process Studio: licens, inloggning, var data sparas, dokumentmallar, gemensamt bibliotek och tester.",
    "Answers to common questions about BC Process Studio: licensing, sign-in, where data is stored, document templates, shared library and tests."],
  eyebrow: ["Frågor och svar", "Questions and answers"],
  h1: ["FAQ", "FAQ"],
  lead: ["Hittar du inte svaret här? <a href=\"#fraga\">Skriv till oss</a>, så hjälper vi dig.",
    "Can't find the answer here? <a href=\"#fraga\">Write to us</a> and we will help you."],
  blocks: [
    { type: "faq", title: ["Kom igång och licens", "Getting started and licensing"], items: [
      ["Vad behöver jag för att komma igång?",
        "What do I need to get started?",
        "Microsoft Edge och tillgång till Business Central online. BC Process Studio är ett webbläsartillägg, så inget installeras i Business Central och ingen utvecklare behövs. Följ <a href=\"kom-igang.html\">Kom igång-guiden</a>, så har du din första inspelning klar på fem minuter.",
        "Microsoft Edge and access to Business Central online. BC Process Studio is a browser extension, so nothing is installed in Business Central and no developer is needed. Follow the <a href=\"kom-igang.html\">Get started guide</a> and your first recording is done in five minutes."],
      ["Inloggningen stoppas och säger att organisationen måste godkänna appen. Vad gör jag?",
        "Sign-in stops and says my organization must approve the app. What do I do?",
        "Er organisation låter inte användare godkänna appar själva. Be er IT-administratör att godkänna BC Process Studio en gång för hela organisationen på <a href=\"admin-consent.html?lang=sv\">sidan för administratörsgodkännande</a>. Starta sedan inspelningen igen.",
        "Your organization does not let users approve apps themselves. Ask your IT administrator to approve BC Process Studio once for the whole organization on the <a href=\"admin-consent.html\">admin consent page</a>. Then start the recording again."],
      ["Hur fungerar licensen?",
        "How does licensing work?",
        "Licensen gäller per Business Central-tenant, så alla användare i samma tenant delar den. En testperiod på 14 dagar startar du med Starta 14-dagars trial i BC Process Studio-knappens meny, en gång per tenant. Under testperioden exporteras era dokument som PDF med vattenstämpel; Word och PDF utan vattenstämpel ingår i licensen. För konsulter som arbetar i flera kunders miljöer finns konsultlicenser: de dokumenterar hos alla kunder, men tester hos en kund kräver kundens egen licens eller provperiod. Licensen kostar 1 800 kr per månad exkl. moms med alla användare, eller 1 500 kr per månad med 12 månaders licens via er partner, se <a href=\"priser.html\">priser</a>.",
        "The license applies per Business Central tenant, so every user in the same tenant shares it. You start a 14-day trial with Start 14-day trial in the BC Process Studio button's menu, once per tenant. During the trial your documents are exported as PDF with a watermark; Word and PDF without a watermark are included in the license. Consultants who work in several customers' environments can get a consultant license: it documents at every customer, but tests at a customer need the customer's own license or trial. The license costs €180 per month excluding VAT with every user included, or €150 per month with a 12-month license through your partner, see <a href=\"priser.html\">pricing</a>."]
    ] },
    { type: "faq", alt: true, title: ["Inspelning och data", "Recording and data"], items: [
      ["Var sparas inspelningarna?",
        "Where are the recordings stored?",
        "Lokalt i tilläggets lagring i din webbläsare. Du väljer själv när ett dokument exporteras, skickas eller delas via en gemensam mapp.",
        "Locally, in the extension's storage in your browser. You decide when a document is exported, sent or shared through a shared folder."],
      ["Använder ni AI för att skriva stegen?",
        "Do you use AI to write the steps?",
        "Nej. Stegen härleds ur det som observerades under inspelningen, tillsammans med kunskapspaketen. Därför går varje steg att spåra tillbaka till en händelse.",
        "No. The steps are derived from what was observed during the recording, together with the knowledge packs. That is why every step can be traced back to an event."],
      ["Fungerar det med våra tillägg och anpassningar?",
        "Does it work with our extensions and customizations?",
        "Ja. Sidor från tillägg och egna anpassningar går att spela in och dokumentera även om det inte finns något kunskapspaket för dem. Control Add-ins och inbäddade ramar stöds.",
        "Yes. Pages from extensions and your own customizations can be recorded and documented even when there is no knowledge pack for them. Control add-ins and embedded frames are supported."]
    ] },
    { type: "faq", title: ["Dokument, team och tester", "Documents, teams and tests"], items: [
      ["Kan dokumenten se ut som våra egna?",
        "Can the documents look like our own?",
        "Ja. Kopiera en dokumentmall och ge den er logotyp, ert företagsnamn, er färg, ert typsnitt och er sidfot. Du väljer också vilka avsnitt dokumenten ska ha, till exempel syfte och innehållsförteckning. En ändring i mallen syns i alla dokument som använder den, och innehållet i dokumenten ändras aldrig.",
        "Yes. Copy a document template and give it your logo, company name, colour, font and footer. You also choose which sections documents have, such as purpose and a table of contents. A change to the template shows in every document that uses it, and the content of the documents is never changed."],
      ["Kan teamet dela ett gemensamt bibliotek?",
        "Can the team share one library?",
        "Ja. Biblioteket kan synkas via en delad mapp, till exempel i OneDrive eller i en Teams-kanals filer. Dokumentmallar och testsviter följer med, så alla ser samma sak.",
        "Yes. The library can be synchronized through a shared folder, for example in OneDrive or in the files of a Teams channel. Document templates and test suites come along, so everyone sees the same thing."],
      ["Kan vi använda det för att utbilda nyanställda?",
        "Can we use it to train new employees?",
        "Ja. Redan nu kan en ny kollega öva i en <a href=\"guide-interaktiv.html\">interaktiv guide</a> eller få stegen visade inne i Business Central. " + (released ? "Eller så samlar du processerna" : "I en kommande version samlar du processerna") + " i en <a href=\"utbildning.html\">utbildning</a> för rollen och ser hur långt var och en har kommit.",
        "Yes. A new colleague can already practise in an <a href=\"guide-interaktiv.html\">interactive guide</a> or have the steps shown inside Business Central. " + (released ? "Or gather the processes" : "In an upcoming version you gather the processes") + " in a <a href=\"utbildning.html\">training</a> for the role and see how far each person has come."],
      ["Kan vi styra vem som får göra vad?",
        "Can we control who may do what?",
        (released ? "Ja" : "Ja, i en kommande version") + ". Varje användare får en roll: Administratör, Redaktör, Användare eller Avstängd. Rollen styr vad BC Process Studio visar, medan SharePoint eller Teams avgör vem som kan öppna filerna i er delade mapp. Se <a href=\"guide-anvandare.html\">Användare och roller</a>.",
        (released ? "Yes" : "Yes, in an upcoming version") + ". Each user gets a role: Administrator, Editor, User or No access. The role decides what BC Process Studio shows, while SharePoint or Teams decides who can open the files in your shared folder. See <a href=\"guide-anvandare.html\">Users and roles</a>."],
      ["Kan testerna köras automatiskt?",
        "Can the tests run automatically?",
        "Ja. Med tillägget BC Process Studio Player spelar BC Process Studio upp testet åt dig i Business Central, ett steg i taget eller alla i följd. Player fyller i fält, klickar på knappar och väntar tills Business Central är klart innan nästa steg. Varje steg får ett resultat och en skärmbild, och ett steg där Business Central visar ett fel underkänns med felmeddelandet. Före bokföring, släpp och borttagning stannar uppspelningen om du vill, och steg den inte kan göra lämnar den till dig. Som alternativ kan du spara testet som ett Page Scripting-test och spela upp det med Business Central Page Scripting, till exempel där Player inte kan installeras.",
        "Yes. With the BC Process Studio Player extension, BC Process Studio plays the test for you in Business Central, one step at a time or all in a row. Player fills in fields, clicks buttons and waits until Business Central is ready before the next step. Every step gets a result and a screenshot, and a step where Business Central shows an error fails with its message. Playback can stop before posting, releasing and deleting, and leaves steps it cannot do to you. As an alternative you can save the test as a Page Scripting test and play it back with Business Central Page Scripting, for example where Player cannot be installed."],
      ["Varför inte bara använda Page Scripting?",
        "Why not just use Page Scripting?",
        "Page Scripting, Microsofts verktyg i Business Central, räcker om ni bara vill spela upp steg igen. BC Process Studio ger dessutom ett dokument med skärmbilder, tester att tilldela, testprotokoll, felrapporter och go-live-analys från samma inspelning. Ni kan också använda båda, se <a href=\"tester.html#page-scripting\">jämförelsen</a>.",
        "Page Scripting, Microsoft's tool in Business Central, is enough if you only want to replay steps. BC Process Studio also gives you a document with screenshots, tests to assign, test protocols, bug reports and a go-live analysis from the same recording. You can also use both, see <a href=\"tester.html#page-scripting\">the comparison</a>."]
    ] },
    { type: "questionForm", id: "fraga", alt: true, title: ["Finns inte din fråga här?", "Is your question not here?"],
      lead: ["Skriv den här, så svarar vi via e-post.", "Write it here and we will reply by email."] }
  ]
});
