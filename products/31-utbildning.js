// Produktsidan Utbildning. Begrepp som i tillägget (training.* i src/ui/i18n.js), beteende enligt docs/TRAINING.md.
module.exports = ({ t }) => {
  const STATE = {
    known: ["✓ Kan", "✓ Knows it"], practised: ["Har övat", "Has practiced"], seen: ["Har sett", "Has seen it"],
    none: ["Inte börjat", "Not begun"], changed: ["Har ändrats", "Has changed"]
  };
  const PROCESS = [["Skapa inköpsorder", "Create a purchase order"], ["Ta emot varor", "Receive goods"], ["Bokföra faktura", "Post an invoice"], ["Registrera retur", "Register a return"]];
  const person = (name, known, states) => `<li><div><b>${name}</b>${t(`Kan ${known} av 4`, `Knows ${known} of 4`, "small")}</div>
          <div class="tr-tiles">${states.map((s, i) => `<span class="${s}">${t(PROCESS[i][0], PROCESS[i][1], "b")}${t(STATE[s][0], STATE[s][1], "small")}</span>`).join("")}</div></li>`;
  return {
    file: "utbildning.html", cls: "p-learn", current: "training", coming: true,
    seo: ["Utbilda nya medarbetare i Business Central", "Train new employees in Business Central"],
    title: ["Utbildning", "Training"],
    desc: ["Lär nya medarbetare era egna processer i Business Central. De ser processen i bilder, övar och gör den sedan själva i ett testföretag.",
      "Teach new employees your own Business Central processes. They see the process in pictures, practise and then do it themselves in a test company."],
    eyebrow: ["Utbildning i Business Central", "Business Central training"],
    h1: ["Lär nya medarbetare ert sätt att arbeta", "Teach new employees your way of working"],
    lead: ["Välj vilka processer en roll ska kunna. Den nya medarbetaren ser dem i bilder, övar och gör dem sedan själv i ett testföretag. Allt bygger på dokumenten ni redan har.",
      "Choose which processes a role should know. The new employee sees them in pictures, practises and then does them in a test company. It all builds on the documents you already have."],
    guide: ["guide-utbildning-skapa.html", "Läs guiden", "Read the guide"],
    exLabel: ["Exempel på en utbildning för rollen Inköpare: en rad per person och en ruta per process som visar hur långt personen har kommit",
      "Example of a training for the role Purchaser: one row per person and one tile per process showing how far the person has come"],
    example: `<h3>${t("Inköpare", "Purchaser")}</h3>
      <p class="sub">${t("Ansvarig: Anna Berg", "Responsible: Anna Berg")} · ${t("1 av 3 personer kan allt", "1 of 3 people know everything")}</p>
      <ul class="tr-people">
        ${person("Erik Lund", 4, ["known", "known", "known", "known"])}
        ${person("Sara Holm", 2, ["known", "changed", "known", "practised"])}
        ${person("Omar Said", 1, ["known", "practised", "seen", "none"])}
      </ul>`,
    blocks: [
      { type: "steps", title: ["Tre delar för varje process", "Three parts for every process"],
        lead: ["Den nya medarbetaren tar en process i taget, i sin egen takt.", "The new employee takes one process at a time, at their own pace."], items: [
        ["Visa mig", "Show me", "Se hela processen i bilder, steg för steg.", "See the whole process in pictures, step by step.", "showme"],
        ["Låt mig öva", "Let me practice", "Klicka och skriv själv i bilderna. Inget händer i Business Central.", "Click and type in the pictures yourself. Nothing happens in Business Central.", "guide"],
        ["Visa att jag kan", "Show that I can", "Gör processen själv i ett testföretag. Stegen bockas av när de är gjorda.", "Do the process yourself in a test company. The steps are ticked off as they are done.", "prove"]
      ] },
      { type: "html", alt: true, title: ["Själv, men inte ensam", "On your own, but not alone"],
        lead: ["En panel bredvid Business Central visar uppgiften, men inte hur man gör. Hjälpen finns ett klick bort.", "A panel beside Business Central shows the task, but not how to do it. Help is one click away."],
        html: `<div class="tr-prove">
          <div class="bf" aria-hidden="true">
            <div class="bf-bar">Dynamics 365 Business Central</div>
            <div class="bf-body">
              <p class="bf-title">${t("Inköpsorder · Ny", "Purchase Order · New")}</p>
              <div class="bf-acts"><span>${t("Släpp", "Release")}</span><span>${t("Bokför", "Post")}</span></div>
              <div class="bf-f"><span>${t("Leverantörsnr", "Vendor No.")}</span><i>10000</i></div>
              <div class="bf-f"><span>${t("Leverantörsnamn", "Vendor Name")}</span><i>Fabrikam, Inc.</i></div>
              <div class="bf-f"><span>${t("Antal", "Quantity")}</span><i></i></div>
            </div>
          </div>
          <div class="tr-task">
            ${t("Exempel", "Example", "span", 'class="ex"')}
            ${t("Din uppgift", "Your task", "small")}
            ${t("Beställ 5 kontorsstolar från leverantör 10000 och släpp ordern.", "Order 5 office chairs from vendor 10000 and release the order.", "p", 'class="q"')}
            <span class="ex-bar" aria-hidden="true"><i style="width:60%"></i></span>
            <p><b>${t("3 av 5 steg", "3 of 5 steps")}</b> · ${t("✓ Bra, det steget är gjort.", "✓ Good, that step is done.")}</p>
            ${t("Jag behöver hjälp", "I need help", "span", 'class="tr-help"')}
          </div>
        </div>` },
      { type: "feats", title: ["För dig som är ansvarig", "For whoever is responsible"], items: [
        ["Ingen ny inspelning", "Nothing new to record", "Välj processer bland dokumenten ni redan har, i den ordning de ska läras.", "Choose processes among the documents you already have, in the order they should be learned."],
        ["Alla får länken direkt", "People get the link right away", "Välj personer i listan över dem som har loggat in, flera på en gång. Var och en får ett mejl med länken från ditt Outlook.", "Choose people in the list of those who have signed in, several at a time. Each gets an email with the link from your Outlook."],
        ["Se vem som behöver hjälp", "See who needs help", "Översikt visar vem som inte har kommit vidare på en vecka, med ett färdigt mejl som du skickar själv.", "Overview shows who has made no progress for a week, with a finished email that you send yourself."],
        ["När processen ändras", "When the process changes", "Den som lärde sig en äldre version ser att processen har ändrats och vad som är nytt.", "Whoever learned an older version sees that the process has changed and what is new."],
        ["Tryggt att be om hjälp", "Safe to ask for help", "Bara den som lär sig ser om det behövdes hjälp. Det sparas aldrig i den delade mappen.", "Only the learner sees whether help was needed. It is never saved in the shared folder."],
        ["Lätt att lämna över", "Easy to hand over", "Utse fler ansvariga eller låt en kollega ta över. Alla ser vem som tog över och när.", "Make more people responsible or let a colleague take over. Everyone sees who took over and when."],
        ["Alla användare ingår", "Every user is included", "Licensen gäller hela er Business Central-tenant, så en ny medarbetare kostar inget extra. Se <a href=\"priser.html\">priser</a>.", "The license covers your whole Business Central tenant, so a new employee costs nothing extra. See <a href=\"priser.html\">pricing</a>."]
      ] },
      { type: "faq", title: ["Bra att veta", "Good to know"], items: [
        ["Kontrollerar programmet att allt blev rätt?", "Does the program check that everything was right?",
          "Det ser att stegen är gjorda, men inte om värdena är rätt. Den nya medarbetaren kan skriva in till exempel ordernumret, så att den ansvariga kan titta på resultatet i Business Central.",
          "It sees that the steps were done, but not whether the values were right. The new employee can enter, for example, the order number, so that whoever is responsible can look at the result in Business Central."],
        ["Vad behöver den nya medarbetaren?", "What does the new employee need?",
          "Microsoft Edge med BC Process Studio, sitt arbetskonto och tillgång till er <a href=\"guide-delad-mapp.html\">delade mapp</a>. För sista delen behövs också ett testföretag i Business Central och er licens eller provperiod.",
          "Microsoft Edge with BC Process Studio, their work account and access to your <a href=\"guide-delad-mapp.html\">shared folder</a>. The last part also needs a test company in Business Central and your license or trial."],
        ["Vem kan se hur det går?", "Who can see the progress?",
          "På sidan ser de ansvariga allas framsteg och andra bara sina egna. Framstegen sparas i den delade mappen, så den som har tillgång till mappen kan läsa filerna i den.",
          "On the page, those responsible see everyone's progress and others only their own. The progress is saved in the shared folder, so whoever has access to the folder can read the files in it."]
      ] }
    ],
    next: { title: ["Börja med ett dokument", "Start with a document"],
      text: ["Utbildningen bygger på processerna ni har dokumenterat.", "The training builds on the processes you have documented."],
      href: "processdokument.html", label: ["Läs om processdokument →", "Read about process documents →"] }
  };
};
