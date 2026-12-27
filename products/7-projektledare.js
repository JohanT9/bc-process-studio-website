// För vem: test- och projektledare. Bygger på guiderna Testsviter, Testa en process och Förbered go-live.
module.exports = ({ t, ring, units }) => ({
  file: "projektledare.html", cls: "p-doc", current: "who3",
  seo: ["Testledning i Business Central-projekt", "Test management for Business Central projects"],
  title: ["Test- och projektledare", "Test and project managers"],
  desc: ["BC Process Studio för test- och projektledare i Business Central-projekt: testsviter, testomgångar, testprotokoll och go-live-analys.",
    "BC Process Studio for test and project managers in Business Central projects: test suites, test rounds, test protocols and go-live analysis."],
  eyebrow: ["För test- och projektledare", "For test and project managers"],
  h1: ["Följ testläget fram till go-live", "Follow test status all the way to go-live"],
  lead: ["Samla processerna i testsviter, fördela testerna i teamet och se vilka processer som är granskade, testade och utan öppna fel.",
    "Gather the processes in test suites, assign the tests in the team and see which processes are reviewed, tested and free of open bugs."],
  guide: ["guide-testsviter.html", "Läs guiden om testsviter", "Read the guide on test suites"],
  exLabel: ["Exempel på översikten: 14 av 20 processer är klara, 9 dagar kvar och vem ni väntar på", "Example of the overview: 14 of 20 processes are ready, 9 days left and who you are waiting for"],
  example: `<div class="ex-ans" style="margin-bottom:0">${ring(14, 20)}<div>
        <h3>${t("14 av 20 processer är klara för go‑live", "14 of 20 processes are ready for go‑live")}</h3>
        <p class="sub">${t("9 dagar kvar till go‑live", "9 days left until go‑live")}</p>
        <p class="ex-dsec">${t("Vi väntar på", "We are waiting for")}</p>
        <ul class="wait-for">${[["Anna", "Anna", 3], ["Erik", "Erik", 2], ["Inte tilldelade", "Not assigned", 1]].map(([sv, en, n]) =>
          `<li>${t(sv, en)}${units(n, n)}${t(n === 1 ? "1 test" : n + " tester", n === 1 ? "1 test" : n + " tests", "b")}</li>`).join("")}</ul>
      </div></div>`,
  blocks: [
    { type: "steps", title: ["Från testsvit till go-live", "From test suite to go-live"], items: [
      ["Skapa en testsvit", "Create a test suite", "Ett test skapas för varje valt dokument, med miljön och versionen som testas.",
        "A test is created for each chosen document, with the environment and version being tested.", "suite"],
      ["Fördela testerna", "Assign the tests", "Välj tester och person. Kollegan får ett mejl med länk till sina tester.",
        "Choose the tests and the person. The colleague gets an email with a link to their tests.", "assign"],
      ["Följ läget till go-live", "Follow status to go-live", "Översikten visar hur många processer som är klara och vem ni väntar på. Därifrån gör du en rapport att skicka till styrgruppen.",
        "Overview shows how many processes are ready and who you are waiting for. From there you make a report to send to the steering group.", "follow"]
    ] },
    { type: "feats", alt: true, title: ["Allt för acceptanstest och go-live", "Everything for acceptance testing and go-live"], items: [
      ["Testomgångar", "Test rounds", "Kör en ny omgång efter varje uppdatering och se vad som är nytt fel och vad som är åtgärdat.",
        "Run a new round after every update and see what is a new failure and what is fixed."],
      ["Testprotokoll", "Test protocols", "Protokoll för ett test eller hela sviten. Första sidan säger hur det gick och vad som inte fungerade, med plats för underskrift.",
        "A protocol for one test or the whole suite. The first page says how it went and what did not work, with room for a signature."],
      ["Datum för go-live", "A go-live date", "Se hur många dagar som är kvar, och få veta om ni inte hinner testa allt i den takt ni har.",
        "See how many days are left, and find out if you will not have time to test everything at your current pace."],
      ["Påminnelser", "Reminders", "Påminn öppnar ett färdigt mejl med de tester som en kollega har kvar. Du skickar det själv.",
        "Remind opens a finished email with the tests a colleague has left. You send it yourself."],
      ["Hela teamet i samma mapp", "The whole team in one folder", "Anslut en delad mapp och bjud in de andra. Allas tester behålls, och du ser vad som är nytt sedan sist.",
        "Connect a shared folder and invite the others. Everyone's tests are kept, and you see what is new since last time."],
      ["Go-live-rapport", "Go-live report", "Börjar med hur många processer som är klara och säger vad som ska göras för resten. Skriv ut eller spara som PDF.",
        "Starts with how many processes are ready and says what to do about the rest. Print it or save it as PDF."]
    ] }
  ],
  next: { title: ["Se hur analysen fungerar", "See how the analysis works"],
    text: ["En process är redo när den är granskad, testad och godkänd och saknar öppna felrapporter.", "A process is ready when it is reviewed, tested and passed and has no open bug reports."],
    href: "go-live.html", label: ["Läs om go-live →", "Read about go-live →"] }
});
