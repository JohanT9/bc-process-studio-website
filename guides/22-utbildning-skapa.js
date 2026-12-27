// Skapa en utbildning. Etiketter från training.* i src/ui/i18n.js, beteende enligt docs/TRAINING.md.
module.exports = h => {
  const { p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-utbildning-skapa.html", cat: "train",
    seo: ["Skapa en utbildning i Business Central", "Create a Business Central training"],
    title: ["Skapa en utbildning och följ hur det går", "Create a training and follow the progress"],
    desc: ["Guide: samla processerna en roll behöver kunna i en utbildning, lägg till nya medarbetare och se vem som behöver hjälp.",
      "Guide: gather the processes a role needs to know in a training, add new employees and see who needs help."],
    lead: ["Samla det som en roll behöver kunna i Business Central. Du använder dokumenten ni redan har, så inget behöver spelas in igen.",
      "Gather what a role needs to know in Business Central. You use the documents you already have, so nothing needs to be recorded again."],
    time: ["ca 5 minuter att läsa", "about 5 minutes to read"],
    who: ["För den som tar emot nya medarbetare", "For whoever receives new employees"],
    need: ["Kräver: minst ett dokument och en delad mapp", "Requires: at least one document and a shared folder"],
    coming: ["Utbildning kommer med en kommande version av BC Process Studio. Redan nu kan en ny kollega öva i en <a href=\"guide-interaktiv.html\">interaktiv guide</a>.",
      "Training comes with an upcoming version of BC Process Studio. A new colleague can already practise in an <a href=\"guide-interaktiv.html\">interactive guide</a>."],
    sections: [
      { id: "skapa", title: ["Skapa utbildningen", "Create the training"], body:
        duo(txt(steps([
            ["Öppna biblioteket, välj <span class=\"ui\">Utbildning</span> och logga in med ditt arbetskonto.", "Open the library, choose <span class=\"ui\">Training</span> and sign in with your work account."],
            ["Välj <span class=\"ui\">Ny utbildning</span> och skriv vad rollen heter, till exempel Lagermedarbetare.", "Choose <span class=\"ui\">New training</span> and write what the role is called, for example Warehouse worker."],
            ["Lägg till processerna i den ordning de ska läras.", "Add the processes in the order they should be learned."],
            ["Välj <span class=\"ui\">Skapa utbildningen</span>.", "Choose <span class=\"ui\">Create the training</span>."]
          ]),
          p("Under <b>Uppgift för Visa att jag kan</b> kan du skriva vad personen ska göra i testföretaget. Utan egen text gör personen om processen med värdena från inspelningen.",
            "Under <b>Task for Show that I can</b> you can write what the person should do in the test company. Without a text of your own, the person does the process with the values from the recording.")),
          fig("utbildning-skapa", "Rollens namn, processerna i ordning och en egen uppgift.", "The role's name, the processes in order and a task of your own."))
      },
      { id: "bjud-in", title: ["Lägg till personer", "Add people"], body:
        txt(steps([
          ["Välj <span class=\"ui\">Lägg till person</span> och skriv e-postadressen som personen loggar in med på jobbet.", "Choose <span class=\"ui\">Add a person</span> and write the email address the person signs in with at work."],
          ["Välj <span class=\"ui\">Öppna mejlet</span>. Ditt e-postprogram öppnas med ett färdigt mejl och länken till utbildningen.", "Choose <span class=\"ui\">Open the email</span>. Your email program opens with a finished email and the link to the training."],
          ["Läs igenom mejlet och skicka det själv.", "Read the email through and send it yourself."]
        ])) +
        note("Utbildningen når personen genom den delade mappen. Bjud in personen till den också, se <a href=\"guide-delad-mapp.html\">guiden om delad mapp</a>. Utan mapp syns utbildningen bara på din dator.",
          "The training reaches the person through the shared folder. Invite the person to it as well, see <a href=\"guide-delad-mapp.html\">the guide on the shared folder</a>. Without a folder the training shows on your computer only.")
      },
      { id: "folj", title: ["Se hur långt alla har kommit", "See how far everyone has come"], body:
        duo(txt(p("Varje person har en rad med en ruta för varje process:", "Each person has a row with a tile for every process:"),
          p("<b>Inte börjat</b>, <b>Har sett</b>, <b>Har övat</b> eller <b>Kan</b>. Välj en ruta för att se när.", "<b>Not begun</b>, <b>Has seen it</b>, <b>Has practiced</b> or <b>Knows it</b>. Choose a tile to see when."),
          p("<b>Har ändrats</b> betyder att dokumentet har fått en ny version sedan personen lärde sig processen. Då kan du skicka ett färdigt mejl om det nya.",
            "<b>Has changed</b> means that the document has a new version since the person learned the process. You can then send a finished email about what is new.")),
          fig("utbildning-folj", "En rad per person, en ruta per process.", "One row per person, one tile per process.")) +
        note("Kan betyder att stegen är gjorda utan hjälp, inte att värdena var rätt. Har personen skrivit in ett nummer, till exempel ordernumret, kan du titta på resultatet i Business Central.",
          "Knows it means that the steps were done without help, not that the values were right. If the person entered a number, such as the order number, you can look at the result in Business Central.")
      },
      { id: "hjalp", title: ["Hjälp den som har stannat upp", "Help someone who is stuck"], body:
        txt(p("I <span class=\"ui\">Översikt</span> visar <b>Kan behöva din hjälp i utbildningen</b> vem som inte har kommit vidare på en vecka och vem som behöver lära om en ändrad process. Varje rad har ett färdigt mejl som du skickar själv.",
          "In <span class=\"ui\">Overview</span>, <b>May need your help with the training</b> shows who has made no progress for a week and who needs to learn a changed process again. Each line has a finished email that you send yourself."),
          p("Den du har skrivit till visas inte igen den närmaste veckan, om inget nytt händer.", "Someone you have written to is not shown again for a week, unless something new happens."))
      },
      { id: "ansvar", title: ["Dela eller lämna över ansvaret", "Share or hand over the responsibility"], body:
        txt(p("Den som skapar utbildningen är ansvarig för den. Bara ansvariga kan ändra den och ser på sidan hur långt andra har kommit.", "Whoever creates the training is responsible for it. Only those responsible can change it and see on the page how far others have come."),
          steps([
            ["Välj <span class=\"ui\">Ändra</span> och sedan <span class=\"ui\">Lägg till ansvarig</span> för att dela ansvaret.", "Choose <span class=\"ui\">Edit</span> and then <span class=\"ui\">Add a person responsible</span> to share the responsibility."],
            ["Har någon slutat väljer en kollega <span class=\"ui\">Ta över</span>. Alla ser vem som tog över och när.", "If someone has left, a colleague chooses <span class=\"ui\">Take over</span>. Everyone sees who took over and when."]
          ])) +
        note("Alla som har den delade mappen kan läsa filerna i den, även namn och framsteg. Att någon behövde hjälp sparas aldrig där.",
          "Everyone who has the shared folder can read the files in it, including names and progress. That someone needed help is never saved there.")
      }
    ],
    faq: [
      { q: ["Ny utbildning går inte att välja", "New training cannot be chosen"],
        a: ["Det behövs minst ett dokument i biblioteket. <a href=\"guide-dokumentera.html\">Dokumentera en process</a> först.", "At least one document is needed in the library. <a href=\"guide-dokumentera.html\">Document a process</a> first."] },
      { q: ["Knappen Ny utbildning saknas", "The New training button is missing"],
        a: ["Kontrollera att du är inloggad. Har du rollen Användare ser du bara din egen utbildning; be en administratör om rollen Redaktör. Se <a href=\"guide-anvandare.html\">Användare och roller</a>.",
          "Check that you are signed in. With the role User you see only your own training; ask an administrator for the role Editor. See <a href=\"guide-anvandare.html\">Users and roles</a>."] },
      { q: ["Personen ser inte utbildningen", "The person does not see the training"],
        a: ["Personen behöver vara inbjuden till den delade mappen och inloggad med samma e-postadress som du skrev.", "The person needs to be invited to the shared folder and signed in with the same email address as you wrote."] }
    ],
    next: [
      ["guide-utbildning-ga.html", "Gå en utbildning", "Take a training", "Så ser det ut för den nya medarbetaren.", "What it looks like for the new employee."],
      ["guide-delad-mapp.html", "Testa tillsammans i en delad mapp", "Test together in a shared folder", "Anslut mappen och bjud in de andra.", "Connect the folder and invite the others."]
    ]
  };
};
