// Översikt. Etiketter från overview.* och goLive.* i src/ui/i18n.js, beteende enligt src/ui/overview.js och
// src/document/overview-model.js. Kommer med versionen efter 5.0.4.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-oversikt.html", cat: "test",
    title: ["Översikt: vad som väntar och hur långt ni har kommit", "Overview: what is waiting and how far you have come"],
    desc: ["Guide: använd Översikt i BC Process Studio för att se vad som väntar på dig, sätta datum för go-live och påminna den ni väntar på.",
      "Guide: use Overview in BC Process Studio to see what is waiting for you, set a go-live date and remind the person you are waiting for."],
    lead: ["Översikt är första sidan i biblioteket. Den svarar på två frågor: vad ska jag göra nu, och hinner vi till go-live?",
      "Overview is the first page of the library. It answers two questions: what should I do now, and will we make it to go-live?"],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För testare, projektledare och konsulter", "For testers, project managers and consultants"],
    need: ["Kräver: minst ett dokument i biblioteket", "Requires: at least one document in the library"],
    soon: ["Översikt kommer med nästa version av BC Process Studio. I version 5.0.4 finns go-live-analysen under Tester: se <a href=\"guide-go-live.html\">Förbered go-live</a>.",
      "Overview comes with the next version of BC Process Studio. In version 5.0.4 the go-live analysis is under Tests: see <a href=\"guide-go-live.html\">Prepare for go-live</a>."],
    sections: [
      { id: "oppna", title: ["Öppna Översikt", "Open Overview"], body:
        txt(p("Öppna biblioteket från BC Process Studio-knappen och välj <span class=\"ui\">Översikt</span> högst upp. Har du fått nya tester öppnas biblioteket där av sig självt.",
          "Open the library from the BC Process Studio button and choose <span class=\"ui\">Overview</span> at the top. If you have new tests, the library opens there by itself."),
          p("Överst står om siffrorna gäller bara den här datorn eller en delad mapp, och när mappen hämtades. Arbetar ni flera behövs en <a href=\"guide-delad-mapp.html\">delad mapp</a> för att de andras tester ska räknas med.",
          "At the top it says whether the numbers cover this computer only or a shared folder, and when the folder was fetched. If there are several of you, a <a href=\"guide-delad-mapp.html\">shared folder</a> is needed for the others' tests to count."),
          p("En del visas först när den har något att visa. Välj en rubrik för att fälla ihop den.", "A part appears once it has something to show. Choose a heading to fold it."))
      },
      { id: "vantar", title: ["Det som väntar på dig", "What is waiting for you"], body:
        duo(txt(p("Rubriken säger hur många saker som väntar. Varje rad har en knapp som tar dig dit:", "The heading says how many things are waiting. Each line has a button that takes you there:"),
          steps([
            ["<b>Fortsätt där du slutade</b>: testet du arbetade med senast, med steget du är på.", "<b>Continue where you left off</b>: the test you worked on last, with the step you are at."],
            ["<b>Tester som väntar på dig</b>: tester som är tilldelade dig.", "<b>Tests waiting for you</b>: tests assigned to you."],
            ["<b>Att granska</b>: dokument där granskningen inte är klar.", "<b>To review</b>: documents whose review is not finished."]
          ])),
          fig("oversikt-vantar", `<div class="xp"><div class="xp-body">${t("3 saker väntar på dig", "3 things are waiting for you", "b", 'style="font-size:13px"')}
            <div class="xs info" style="flex-direction:column;gap:5px">${t("Fortsätt där du slutade", "Continue where you left off", "small")}<b>${t("Skapa inköpsorder", "Create purchase order")}</b><div class="xprog" style="align-self:stretch"><i style="width:57%"></i></div>${t("4 av 7 steg är testade. Nästa steg är 5: Välj Släpp.", "4 of 7 steps are tested. The next step is 5: Choose Release.")}${t("Fortsätt test", "Continue test", "span", 'class="xb pri" style="justify-self:start;align-self:flex-start"')}</div>
            <div class="xtbl"><div>${t("Tester som väntar på dig (1)", "Tests waiting for you (1)", "span", 'style="grid-column:1/-1"')}</div><div>${t("Bokför inköpsfaktura", "Post purchase invoice", "span")}${t("9 steg", "9 steps", "span")}${t("Kör test", "Run test", "span", 'class="xt info"')}</div></div>
            <div class="xtbl"><div>${t("Att granska (1)", "To review (1)", "span")}<span></span><span></span></div><div>${t("Skapa kreditnota", "Create credit memo", "span")}${t("2 av 6 steg", "2 of 6 steps", "span")}${t("Öppna", "Open", "span", 'class="xt info"')}</div></div></div></div>`,
            "Det du höll på med senast står först.", "What you worked on last comes first.")) +
        note("Logga in med ditt Microsoft-konto i BC Process Studio, så att tester som är tilldelade dig visas.", "Sign in to BC Process Studio with your Microsoft account, so tests assigned to you are shown.")
      },
      { id: "laget", title: ["Läget i projektet", "Where the project stands"], body:
        txt(p("Den här delen visas när det finns en testsvit eller ett påbörjat test. Den säger hur många processer som är klara för go-live, alltså granskade, testade och utan öppna felrapporter.",
          "This part appears once there is a test suite or a started test. It says how many processes are ready for go-live, that is, reviewed, tested and free of open bug reports."),
          p("Under <b>Viktigast nu</b> står de tre saker som är viktigast att göra. Kritiska processer kommer först, och det någon annan redan tar hand om är inte med.",
          "Under <b>Most important now</b> are the three most important things to do. Critical processes come first, and what someone else is already taking care of is left out."),
          p("<span class=\"ui\">Visa hela analysen</span> öppnar resten, med alla processer och rapporten till styrgruppen. Den beskrivs i guiden <a href=\"guide-go-live.html\">Förbered go-live</a>.",
          "<span class=\"ui\">Show the whole analysis</span> opens the rest, with every process and the report for the steering group. It is described in the guide <a href=\"guide-go-live.html\">Prepare for go-live</a>."))
      },
      { id: "datum", title: ["Sätt datum för go-live", "Set a go-live date"], body:
        duo(txt(steps([
            ["Välj <span class=\"ui\">Ange datum för go-live</span>.", "Choose <span class=\"ui\">Set a go-live date</span>."],
            ["Välj datumet och <span class=\"ui\">Spara</span>. Översikt räknar ned dagarna.", "Choose the date and <span class=\"ui\">Save</span>. Overview counts down the days."],
            ["Flyttas go-live väljer du <span class=\"ui\">Ändra datum</span>.", "If go-live moves, choose <span class=\"ui\">Change date</span>."]
          ]),
          p("Översikt jämför hur många processer som har godkänts den senaste tiden, högst två veckor, med hur många som är kvar att testa. Räcker inte takten säger den till. Under projektets första fem dagar säger den ingenting om takten.",
            "Overview compares how many processes have passed lately, over at most two weeks, with how many are left to test. If the pace is not enough, it tells you. During the project's first five days it says nothing about the pace.")),
          fig("oversikt-datum", `<div class="xp"><div class="xp-body">${t("14 av 20 processer är klara för go-live", "14 of 20 processes are ready for go-live", "b", 'style="font-size:13px"')}<div class="xprog"><i style="width:70%"></i></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px">${t("Go-live 1 mars, 9 dagar kvar", "Go-live March 1, 9 days left")}${t("Ändra datum", "Change date", "span", 'class="xb"')}</div>
            <div class="xs warn">${t("I den här takten hinner ni inte testa allt före go-live. Godkända i test de senaste 14 dagarna: 5. Kvar att testa: 5.", "At this pace, not everything will be tested before go-live. Passed in the last 14 days: 5. Left to test: 5.")}</div></div></div>`,
            "Datumet delas med alla som har projektets testsviter.", "The date is shared with everyone who has the project's test suites."))
      },
      { id: "paminn", title: ["Påminn den ni väntar på", "Remind the person you are waiting for"], body:
        txt(p("<b>Vi väntar på</b> visar vilka som har tester kvar och hur många tester som inte är tilldelade någon.", "<b>We are waiting for</b> shows who has tests left and how many tests are not assigned to anyone."),
          steps([
            ["Välj <span class=\"ui\">Påminn</span> vid personen.", "Choose <span class=\"ui\">Remind</span> next to the person."],
            ["Ditt e-postprogram öppnas med ett färdigt mejl: personens tester, med länkar, och datumet för go-live.", "Your email program opens with a finished email: the person's tests, with links, and the go-live date."],
            ["Läs igenom, ändra om du vill och skicka.", "Read it through, change it if you like and send it."]
          ])) +
        note("BC Process Studio skickar inga påminnelser själv. Inget går iväg förrän du skickar mejlet.", "BC Process Studio sends no reminders itself. Nothing leaves until you send the email.")
      },
      { id: "nytt", title: ["Nytt från de andra", "News from the others"], body:
        txt(p("Med en delad mapp visar <b>Nytt sedan</b> vad andra har testat, vilka nya tester du har fått och vilka fel som är rättade sedan du läste senast. Välj <span class=\"ui\">Markera som läst</span> när du är klar med listan.",
          "With a shared folder, <b>New since</b> shows what others have tested, which new tests you have and which errors have been fixed since you last read it. Choose <span class=\"ui\">Mark as read</span> when you are done with the list."),
          p("Arbetar du med flera kunder får varje kund en rad högst upp. Se <a href=\"guide-kunder.html#oversikt\">Arbeta med flera kunder</a>.", "If you work with several customers, each customer has a row at the top. See <a href=\"guide-kunder.html#oversikt\">Work with several customers</a>."))
      }
    ],
    faq: [
      { q: ["Ange datum för go-live visas inte", "Set a go-live date is not shown"],
        a: ["Datumet hör till ett projekt eller till testsviterna för en miljö och version. Öppna Visa hela analysen och välj ett sådant under Bedöm mot.", "The date belongs to a project or to the test suites for an environment and version. Open Show the whole analysis and choose one of those under Assess against."] },
      { q: ["De andras tester syns inte", "The others' tests do not show"], says: ["Översikt visar: ”Tester är tilldelade andra, men ingen delad mapp är ansluten.”", "Overview shows: “Tests are assigned to others, but no shared folder is connected.”"],
        a: ["Välj Anslut en delad mapp och följ guiden.", "Choose Connect a shared folder and follow the guide."] },
      { q: ["Mappen kunde inte hämtas", "The folder could not be fetched"],
        a: ["Siffrorna är då från förra gången, och tiden står bredvid. Kontrollera att OneDrive är igång och öppna Översikt igen.", "The numbers are then from the last time, and the time is shown beside them. Check that OneDrive is running and open Overview again."] },
      { q: ["Jag arbetar själv, behöver jag en mapp?", "I work on my own, do I need a folder?"],
        a: ["Nej. Välj Jag arbetar själv när guiden öppnas första gången. Du kan ansluta en mapp senare.", "No. Choose I work on my own when the guide opens the first time. You can connect a folder later."] }
    ],
    next: [
      ["guide-delad-mapp.html", "Testa tillsammans i en delad mapp", "Test together in a shared folder", "Samla allas resultat på ett ställe.", "Gather everyone's results in one place."],
      ["guide-go-live.html", "Förbered go-live", "Prepare for go-live", "Hela analysen och rapporten till styrgruppen.", "The whole analysis and the report for the steering group."]
    ]
  };
};
