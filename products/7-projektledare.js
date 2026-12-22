// För vem: test- och projektledare. Bygger på guiderna Testsviter, Testa en process och Förbered go-live.
module.exports = () => ({
  file: "projektledare.html", cls: "p-doc", current: "who3",
  title: ["Test- och projektledare", "Test and project managers"],
  desc: ["BC Process Studio för test- och projektledare i Business Central-projekt: testsviter, testomgångar, testprotokoll och go-live-analys.",
    "BC Process Studio for test and project managers in Business Central projects: test suites, test rounds, test protocols and go-live analysis."],
  eyebrow: ["För test- och projektledare", "For test and project managers"],
  h1: ["Följ testläget fram till go-live", "Follow test status all the way to go-live"],
  lead: ["Samla processerna i testsviter, fördela testerna i teamet och se vilka processer som är granskade, testade och utan öppna fel.",
    "Gather the processes in test suites, assign the tests in the team and see which processes are reviewed, tested and free of open bugs."],
  guide: ["guide-testsviter.html", "Läs guiden om testsviter", "Read the guide on test suites"],
  blocks: [
    { type: "steps", title: ["Från testsvit till go-live", "From test suite to go-live"], items: [
      ["Skapa en testsvit", "Create a test suite", "Ett test skapas för varje valt dokument, med miljön och versionen som testas.",
        "A test is created for each chosen document, with the environment and version being tested."],
      ["Fördela testerna", "Assign the tests", "Välj tester och person. Kollegan får ett mejl med länk till sina tester.",
        "Choose the tests and the person. The colleague gets an email with a link to their tests."],
      ["Följ läget till go-live", "Follow status to go-live", "Go-live-analysen visar vad som återstår och ger en rapport att skicka till styrgruppen.",
        "The go-live analysis shows what is left and gives a report to send to the steering group."]
    ] },
    { type: "feats", alt: true, title: ["Allt för acceptanstest och go-live", "Everything for acceptance testing and go-live"], items: [
      ["Testomgångar", "Test rounds", "Kör en ny omgång efter varje uppdatering och se vad som är nytt fel och vad som är åtgärdat.",
        "Run a new round after every update and see what is a new failure and what is fixed."],
      ["Testprotokoll", "Test protocols", "Protokoll för ett test eller hela sviten. Första sidan säger hur det gick och vad som inte fungerade, med plats för underskrift.",
        "A protocol for one test or the whole suite. The first page says how it went and what did not work, with room for a signature."],
      ["Kritiska processer först", "Critical processes first", "Markera processer som kritiska eller som inte behövs för go-live.",
        "Mark processes as critical or as not needed for go-live."],
      ["Luckor i testningen", "Gaps in testing", "Processer som ingen testsvit täcker visas, och kan läggas till med ett klick.",
        "Processes that no test suite covers are shown, and can be added with one click."],
      ["Felrapporter i samma bild", "Bug reports in the same view", "Öppna felrapporter från processernas tester räknas in i analysen.",
        "Open bug reports from the processes' tests count in the analysis."],
      ["Go-live-rapport", "Go-live report", "Börjar med hur många processer som är klara och säger vad som ska göras för resten. Skriv ut eller spara som PDF.",
        "Starts with how many processes are ready and says what to do about the rest. Print it or save it as PDF."]
    ] }
  ],
  next: { title: ["Se hur analysen fungerar", "See how the analysis works"],
    text: ["En process är redo när den är granskad, testad och godkänd och saknar öppna felrapporter.", "A process is ready when it is reviewed, tested and passed and has no open bug reports."],
    href: "go-live.html", label: ["Läs om go-live →", "Read about go-live →"] }
});
