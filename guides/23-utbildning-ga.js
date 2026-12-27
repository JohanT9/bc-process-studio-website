// Gå en utbildning. Etiketter från training.* i src/ui/i18n.js, beteende enligt docs/TRAINING.md.
module.exports = h => {
  const { p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-utbildning-ga.html", cat: "train",
    seo: ["Gå en utbildning i Business Central", "Take a Business Central training"],
    title: ["Gå en utbildning", "Take a training"],
    desc: ["Guide för nya medarbetare: se processen i bilder, öva i bilderna och visa i ett testföretag att du kan den.",
      "Guide for new employees: see the process in pictures, practise in the pictures and show in a test company that you can do it."],
    lead: ["Du lär dig en process i taget, i din egen takt: se den, öva på den och gör den sedan själv i ett testföretag.",
      "You learn one process at a time, at your own pace: see it, practise it and then do it yourself in a test company."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För dig som är ny", "For you who are new"],
    need: ["Kräver: en inbjudan från den som är ansvarig", "Requires: an invitation from whoever is responsible"],
    coming: ["Utbildning kommer med en kommande version av BC Process Studio.", "Training comes with an upcoming version of BC Process Studio."],
    sections: [
      { id: "oppna", title: ["Öppna din utbildning", "Open your training"], body:
        duo(txt(steps([
            ["Öppna länken i mejlet i Microsoft Edge. Saknar du BC Process Studio visar sidan hur du installerar det.", "Open the link in the email in Microsoft Edge. If you do not have BC Process Studio, the page shows how to install it."],
            ["Anslut den delade mappen med inbjudan du har fått.", "Connect the shared folder with the invitation you received."],
            ["Välj <span class=\"ui\">Utbildning</span> och logga in med ditt arbetskonto.", "Choose <span class=\"ui\">Training</span> and sign in with your work account."]
          ]),
          p("<b>Din utbildning</b> visar vilken process som är nästa. Den finns också i <span class=\"ui\">Översikt</span>, med en knapp som börjar.", "<b>Your training</b> shows which process is next. It is also in <span class=\"ui\">Overview</span>, with a button that begins it.")),
          fig("utbildning-din", "Nästa process och de tre delarna.", "The next process and its three parts."))
      },
      { id: "se-ova", title: ["Se och öva", "See and practise"], body:
        txt(p("<span class=\"ui\">Visa mig</span> går igenom hela processen i bilder, steg för steg.", "<span class=\"ui\">Show me</span> goes through the whole process in pictures, step by step."),
          p("I <span class=\"ui\">Låt mig öva</span> klickar och skriver du själv i bilderna. Inget händer i Business Central, så du kan inte göra något fel.", "In <span class=\"ui\">Let me practice</span> you click and type in the pictures yourself. Nothing happens in Business Central, so you cannot do anything wrong."))
      },
      { id: "visa", title: ["Visa att du kan", "Show that you can"], body:
        duo(txt(steps([
            ["Öppna ett testföretag i Business Central och välj <span class=\"ui\">Börja</span> vid <b>Visa att jag kan</b>.", "Open a test company in Business Central and choose <span class=\"ui\">Begin</span> at <b>Show that I can</b>."],
            ["Panelen bredvid visar din uppgift, men inte hur du gör. Stegen bockas av när du gör dem.", "The panel beside it shows your task, but not how to do it. The steps are ticked off as you do them."],
            ["När du är klar kan du skriva in numret på det du skapade, till exempel ordernumret.", "When you are done you can enter the number of what you made, such as the order number."]
          ])),
          fig("utbildning-visa", "Uppgiften står i panelen. Stegen bockas av medan du arbetar.", "The task is in the panel. The steps are ticked off as you work.")) +
        note("Arbeta alltid i ett testföretag, så att inget händer på riktigt. Panelen säger till om det ser ut att vara er riktiga miljö.", "Always work in a test company, so that nothing real happens. The panel tells you if it looks like your real environment.", true)
      },
      { id: "hjalp", title: ["Om du behöver hjälp", "If you need help"], body:
        txt(p("Välj <span class=\"ui\">Jag behöver hjälp</span>, så visas steget du är på. Gör sedan processen en gång till utan hjälp, så är den klar.", "Choose <span class=\"ui\">I need help</span> to see the step you are on. Then do the process once more without help, and it is done.")) +
        note("Bara du ser att du fick hjälp. Den ansvariga ser hur långt du har kommit, inte vad du behövde hjälp med.", "Only you see that you got help. Whoever is responsible sees how far you have come, not what you needed help with.")
      },
      { id: "sedan", title: ["När du kan processen", "When you know the process"], body:
        txt(p("Behöver du en påminnelse i vardagen väljer du <span class=\"ui\">Starta guidning</span> vid processen. Då visas stegen <a href=\"guide-visa-mig.html\">inne i Business Central</a>.", "If you need a reminder in your daily work, choose <span class=\"ui\">Start walkthrough</span> at the process. The steps are then shown <a href=\"guide-visa-mig.html\">inside Business Central</a>."),
          p("Ändras processen senare står det <b>Har ändrats</b>, och du ser vad som är nytt.", "If the process changes later, it says <b>Has changed</b>, and you see what is new."))
      }
    ],
    faq: [
      { q: ["Dokumentet har inte kommit till den här datorn", "The document has not reached this computer"],
        a: ["Kontrollera att den delade mappen är ansluten och att OneDrive är igång. Öppna sedan Utbildning igen.", "Check that the shared folder is connected and that OneDrive is running. Then open Training again."] },
      { q: ["Visa att jag kan går inte att börja", "Show that I can does not begin"],
        a: ["Den delen kräver ert företags licens eller provperiod, precis som ett test. Att se och öva fungerar ändå.", "That part needs your company's license or trial, just as a test does. Seeing and practising works anyway."] }
    ],
    next: [
      ["guide-visa-mig.html", "Guidning i Business Central", "Walkthrough in Business Central", "Få stegen visade medan du arbetar.", "Have the steps shown while you work."],
      ["guide-utbildning-skapa.html", "Skapa en utbildning och följ hur det går", "Create a training and follow the progress", "För den som är ansvarig.", "For whoever is responsible."]
    ]
  };
};
