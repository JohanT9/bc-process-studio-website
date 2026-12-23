// Testa tillsammans i en delad mapp. Etiketter från folderGuide.*, suite.*, test.sync* och overview.* i src/ui/i18n.js,
// flöde enligt src/ui/folder-guide.js och src/ui/test-done.js. Kommer med versionen efter 5.0.4.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig, soon } = h;
  const radio = (on, sv, en, nSv, nEn) => `<div class="xs${on ? " info" : ""}" style="flex-direction:column;gap:2px;${on ? "" : "border:1px solid #dbe3ea"}">${t((on ? "◉ " : "○ ") + sv, (on ? "◉ " : "○ ") + en, "b")}${t(nSv, nEn)}</div>`;
  return {
    file: "guide-delad-mapp.html", cat: "test",
    title: ["Testa tillsammans i en delad mapp", "Test together in a shared folder"],
    desc: ["Guide: anslut en delad mapp i BC Process Studio, bjud in en testare och följ resultatet utan att skicka filer fram och tillbaka.",
      "Guide: connect a shared folder in BC Process Studio, invite a tester and follow the result without sending files back and forth."],
    lead: ["Med en delad mapp får alla i projektet samma dokument och tester, och allas resultat samlas på ett ställe. Du ansluter mappen, bjuder in testarna och ser i Översikt hur det går.",
      "With a shared folder, everyone in the project has the same documents and tests, and everyone's results are gathered in one place. You connect the folder, invite the testers and see in Overview how it is going."],
    time: ["ca 6 minuter att läsa", "about 6 minutes to read"],
    who: ["För den som leder testerna, och för testaren", "For whoever leads the tests, and for the tester"],
    need: ["Kräver: en mapp i Teams eller SharePoint, och en licens", "Requires: a folder in Teams or SharePoint, and a license"],
    learn: [["Anslut", "Connect", "Du väljer kundens mapp en gång. Sedan minns datorn den.", "You choose the customer's folder once. Then the computer remembers it."],
      ["Bjud in", "Invite", "Testaren får ett färdigt meddelande att klistra in.", "The tester gets a ready-made message to paste."],
      ["Följ", "Follow", "Resultaten kommer till mappen när ett test är klart.", "Results reach the folder when a test is done."]],
    soon: ["Guiden för att ansluta mappen, inbjudan och Översikt kommer med nästa version av BC Process Studio. I version 5.0.4 kan du redan dela biblioteket via en mapp: se <a href=\"guide-bibliotek.html#synka\">Dokumentbiblioteket</a>.",
      "The guide that connects the folder, the invitation and Overview come with the next version of BC Process Studio. In version 5.0.4 you can already share the library through a folder: see <a href=\"guide-bibliotek.html#synka\">Document Library</a>."],
    sections: [
      { id: "mapp", title: ["Förbered mappen", "Prepare the folder"], body:
        txt(steps([
          ["Skapa en tom mapp i kundens Teams eller SharePoint. Använd en mapp per kund.", "Create an empty folder in the customer's Teams or SharePoint. Use one folder per customer."],
          ["Ge alla som ska vara med rätt att redigera i mappen. Det gör den som äger mappen, oftast kunden.", "Give everyone taking part permission to edit in the folder. Whoever owns the folder does this, usually the customer."],
          ["Öppna mappen i SharePoint och välj <b>Lägg till genväg till OneDrive</b>, så finns den på din dator.", "Open the folder in SharePoint and choose <b>Add shortcut to OneDrive</b>, and it is on your computer."]
        ]), p("Har kunden ingen mapp än? Under <span class=\"ui\">Har kunden ingen mapp än?</span> i nästa del finns en färdig text att kopiera och skicka till kunden.",
          "Does the customer not have a folder yet? Under <span class=\"ui\">Does the customer not have a folder yet?</span> in the next part there is a text ready to copy and send to the customer.")) +
        note("Mappen innehåller inspelningar och skärmbilder från Business Central. Ge bara rätt personer tillgång. BC Process Studio skickar ingenting själv; det är OneDrive som flyttar filerna.",
          "The folder contains recordings and screenshots from Business Central. Give access only to the right people. BC Process Studio sends nothing itself; OneDrive moves the files.")
      },
      { id: "anslut", title: ["Anslut mappen", "Connect the folder"], body:
        duo(txt(steps([
            ["Öppna biblioteket. Första gången du går till <span class=\"ui\">Översikt</span> öppnas guiden av sig själv. Annars väljer du <span class=\"ui\">Överför</span> och <span class=\"ui\">Synka</span>.", "Open the library. The first time you go to <span class=\"ui\">Overview</span>, the guide opens by itself. Otherwise choose <span class=\"ui\">Transfer</span> and <span class=\"ui\">Sync</span>."],
            ["Välj <span class=\"ui\">Jag startar ett projekt med andra</span> och <span class=\"ui\">Fortsätt</span>.", "Choose <span class=\"ui\">I am starting a project with others</span> and <span class=\"ui\">Continue</span>."],
            ["Välj mappen. Den ligger under OneDrive eller organisationens namn i Utforskaren.", "Choose the folder. It is under OneDrive or the organization's name in File Explorer."],
            ["Guiden visar vad som finns i mappen. Stämmer det väljer du <span class=\"ui\">Anslut och synka</span>.", "The guide shows what is in the folder. If it is right, choose <span class=\"ui\">Connect and sync</span>."]
          ])),
          fig("delad-anslut", `<div class="xp"><div class="xd" style="margin:12px">${t("Hur vill du dela dokument och tester?", "How do you want to share documents and tests?", "h4")}
            ${radio(true, "Jag startar ett projekt med andra", "I am starting a project with others", "Du ansluter kundens mapp och bjuder in de andra.", "You connect the customer's folder and invite the others.")}
            ${radio(false, "Jag har fått en inbjudan", "I have received an invitation", "Mappen är redan gjord i ordning.", "The folder is already prepared.")}
            ${radio(false, "Jag använder flera egna datorer", "I use several computers of my own", "Biblioteket blir detsamma på alla dina datorer.", "The library is the same on all your computers.")}
            <div class="xbtns">${t("Avbryt", "Cancel", "span", 'class="xb"')}${t("Fortsätt", "Continue", "span", 'class="xb pri"')}</div></div></div>`,
            "Den som startar projektet väljer det första alternativet.", "Whoever starts the project chooses the first option."))
      },
      { id: "bjud-in", title: ["Bjud in testaren", "Invite the tester"], body:
        duo(txt(steps([
            ["Fyll i <span class=\"ui\">Kundens eller projektets namn</span>, om guiden frågar efter det.", "Fill in <span class=\"ui\">The customer's or project's name</span>, if the guide asks for it."],
            ["Klistra in <span class=\"ui\">Länk till mappen</span> från Teams eller SharePoint, så hittar testaren rätt mapp direkt.", "Paste the <span class=\"ui\">Link to the folder</span> from Teams or SharePoint, so the tester finds the right folder straight away."],
            ["Välj <span class=\"ui\">Kopiera inbjudan</span> och skicka texten i Teams eller mejl. Koden längst ned ska vara med.", "Choose <span class=\"ui\">Copy the invitation</span> and send the text in Teams or by email. The code at the bottom must be included."]
          ]),
          p("Fler personer bjuder du in senare med <span class=\"ui\">Bjud in andra…</span> under <span class=\"ui\">Synka</span>.", "You invite more people later with <span class=\"ui\">Invite others…</span> under <span class=\"ui\">Sync</span>.")),
          fig("delad-bjud-in", `<div class="xp"><div class="xd" style="margin:12px">${t("Bjud in de andra", "Invite the others", "h4")}
            <span class="xf">${t("Länk till mappen", "Link to the folder")}<i>https://…</i></span>
            <div class="xs info" style="flex-direction:column;gap:5px">${t("Hej! Vi samlar processdokument och tester för Kund AB i mappen Go-live.", "Hi! We are gathering process documents and tests for Contoso in the folder Go-live.")}${t("1. Öppna mappen och lägg till den på datorn …", "1. Open the folder and add it to your computer …")}${t("2. Öppna biblioteket i BC Process Studio …", "2. Open the library in BC Process Studio …")}${t("Kod: …", "Code: …")}</div>
            <div class="xbtns">${t("Kopiera inbjudan", "Copy the invitation", "span", 'class="xb pri"')}</div></div></div>`,
            "Inbjudan säger vad testaren ska göra.", "The invitation tells the tester what to do."))
      },
      { id: "ga-med", title: ["Testaren: gå med", "The tester: join"], body:
        txt(p("Det här gör testaren, en gång, med BC Process Studio installerat i Edge:", "The tester does this, once, with BC Process Studio installed in Edge:"),
          steps([
            ["Öppna mappen med länken i inbjudan och välj <b>Lägg till genväg till OneDrive</b>.", "Open the folder with the link in the invitation and choose <b>Add shortcut to OneDrive</b>."],
            ["Öppna biblioteket i BC Process Studio, välj <span class=\"ui\">Överför</span> och <span class=\"ui\">Synka</span>, och sedan <span class=\"ui\">Jag har fått en inbjudan</span>.", "Open the library in BC Process Studio, choose <span class=\"ui\">Transfer</span> and <span class=\"ui\">Sync</span>, and then <span class=\"ui\">I have received an invitation</span>."],
            ["Klistra in hela meddelandet och välj mappen som guiden namnger. Är det fel mapp säger guiden till, innan något hämtas eller sparas.", "Paste the whole message and choose the folder the guide names. If it is the wrong folder, the guide says so before anything is fetched or saved."]
          ])) +
        note("Är testaren gäst i kundens organisation? Bocka i <span class=\"ui\">Jag är gäst i den organisation som har mappen</span>, så visar guiden rätt steg. Kräver kunden multifaktorinloggning av gäster kan synken vara spärrad. Då behövs ett eget konto hos kunden.",
          "Is the tester a guest in the customer's organization? Tick <span class=\"ui\">I am a guest in the organization that has the folder</span>, and the guide shows the right steps. If the customer requires multifactor authentication for guests, syncing may be blocked. Then an account of their own at the customer is needed.")
      },
      { id: "fordela", title: ["Fördela testerna", "Assign the tests"], body:
        txt(steps([
          ["Skapa en testsvit av processerna som ska testas. Hur du gör står i guiden <a href=\"guide-testsviter.html\">Testsviter</a>.", "Create a test suite of the processes to test. The guide <a href=\"guide-testsviter.html\">Test suites</a> explains how."],
          ["Välj <span class=\"ui\">Tilldela tester</span>, markera testerna och ange personen.", "Choose <span class=\"ui\">Assign tests</span>, select the tests and enter the person."],
          ["Bocka i <span class=\"ui\">Skicka ett e-postmeddelande till personen</span>. Mejlet har en länk till varje test.", "Tick <span class=\"ui\">Email the person</span>. The email has a link to each test."],
          ["Välj <span class=\"ui\">Synka</span> i biblioteket, så att sviten finns i mappen när testaren öppnar länken.", "Choose <span class=\"ui\">Sync</span> in the library, so the suite is in the folder when the tester opens the link."]
        ]))
      },
      { id: "testa", title: ["Testaren: gör testet", "The tester: do the test"], body:
        duo(txt(steps([
            ["Öppna länken i mejlet i Edge. Testet hämtas från mappen och öppnas. Tilldelade tester finns också i <span class=\"ui\">Översikt</span>.", "Open the link in the email in Edge. The test is fetched from the folder and opens. Assigned tests are also in <span class=\"ui\">Overview</span>."],
            ["Gör testet som vanligt. Hur står i guiden <a href=\"guide-testa.html\">Testa en process</a>.", "Do the test as usual. The guide <a href=\"guide-testa.html\">Test a process</a> explains how."],
            ["När alla steg har ett resultat skickas det till mappen av sig självt. Sidan säger när det är framme.", "When every step has a result, it is sent to the folder by itself. The page says when it is there."],
            ["Välj <span class=\"ui\">Skapa felrapport</span> om ett steg underkändes, eller gå vidare med <span class=\"ui\">Nästa test</span>.", "Choose <span class=\"ui\">Create bug report</span> if a step failed, or go on with <span class=\"ui\">Next test</span>."]
          ])),
          fig("delad-klart", `<div class="xp"><div class="xp-body">
            <div class="xs ok"><b>${t("Klart! Alla steg är godkända.", "Done! Every step passed.")}</b></div>
            ${t("Resultatet finns i den delade mappen.", "The result is in the shared folder.", "small", 'style="font-size:11.5px;color:#526273"')}
            <div class="xbtns" style="justify-content:flex-start">${t("Nästa test: Bokför inköpsfaktura", "Next test: Post purchase invoice", "span", 'class="xb pri"')}${t("Visa Översikt", "Show Overview", "span", 'class="xb"')}</div></div></div>`,
            "Testaren behöver inte skicka någonting.", "The tester does not have to send anything."))
      },
      { id: "folj", title: ["Följ resultatet", "Follow the result"], body:
        duo(txt(p("Öppna <span class=\"ui\">Översikt</span>. Mappen hämtas när sidan öppnas.", "Open <span class=\"ui\">Overview</span>. The folder is fetched when the page opens."),
          steps([
            ["<b>Nytt sedan</b> visar vad de andra har testat, med godkänt och underkänt för sig. Listan ligger kvar tills du väljer <span class=\"ui\">Markera som läst</span>.", "<b>New since</b> shows what the others have tested, passed and failed separately. The list stays until you choose <span class=\"ui\">Mark as read</span>."],
            ["<b>Vi väntar på</b> visar vem som har tester kvar. <span class=\"ui\">Påminn</span> öppnar ett färdigt mejl som du skickar själv.", "<b>We are waiting for</b> shows who has tests left. <span class=\"ui\">Remind</span> opens a finished email that you send yourself."]
          ]),
          p("Mer om sidan står i guiden <a href=\"guide-oversikt.html\">Översikt</a>.", "More about the page is in the guide <a href=\"guide-oversikt.html\">Overview</a>.")),
          fig("delad-nytt", `<div class="xp"><div class="xp-body">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${t("Nytt sedan 12 jan.", "New since Jan 12", "b", 'style="font-size:12.5px"')}${t("Markera som läst", "Mark as read", "span", 'class="xb"')}</div>
            <div class="xs" style="flex-direction:column;gap:3px;border:1px solid #dbe3ea">${t("Anna Berg har testat 3 processer", "Anna Berg has tested 3 processes", "b")}${t("Underkänt: Bokför inköpsfaktura", "Failed: Post purchase invoice", "span", 'style="color:#a4262c"')}${t("Godkänt: Skapa inköpsorder, Ta emot varor", "Passed: Create purchase order, Receive goods")}</div>
            <div class="xs" style="border:1px solid #dbe3ea"><b>${t("1 fel är rättat", "1 error has been fixed")}</b></div></div></div>`,
            "Det som har hänt sedan du läste senast.", "What has happened since you last read it."))
      }
    ],
    tips: [
      ["Flera kan testa samma process", "Several can test the same process", "Allas tester behålls. Har två personer gjort samma test gäller det senaste i sviten, och det äldre finns i historiken.", "Everyone's tests are kept. If two people did the same test, the latest counts in the suite and the older one is in the history."],
      ["Samma version hos alla", "The same version for everyone", "Se till att alla har den nya versionen av BC Process Studio innan ni börjar. Då skyddas allas tester i mappen.", "Make sure everyone has the new version of BC Process Studio before you start. Then everyone's tests in the folder are protected."],
      ["Prova med ett test först", "Try with one test first", "Tilldela ett enda test och se att resultatet kommer fram innan du bjuder in hela gruppen.", "Assign a single test and see that the result arrives before you invite the whole group."]
    ],
    faq: [
      { q: ["Inbjudan går inte att klistra in", "The invitation cannot be pasted"], says: ["Guiden visar: ”Det finns ingen giltig inbjudan i texten.”", "The guide shows: “There is no valid invitation in the text.”"],
        a: ["Kopiera hela meddelandet, även koden längst ned.", "Copy the whole message, including the code at the end."] },
      { q: ["Mappen är tom hos testaren", "The folder is empty for the tester"], says: ["Guiden visar: ”Mappen du valde är tom.”", "The guide shows: “The folder you chose is empty.”"],
        a: ["OneDrive kan fortfarande hålla på att hämta filerna. Vänta en stund och försök igen. Annars är det fel mapp.", "OneDrive may still be fetching the files. Wait a moment and try again. Otherwise it is the wrong folder."] },
      { q: ["Testet finns inte när länken öppnas", "The test is not there when the link is opened"], says: ["Sidan visar: ”Testet finns inte i den delade mappen än. Det öppnas här så snart det kommer.”", "The page shows: “The test is not in the shared folder yet. It opens here as soon as it arrives.”"],
        a: ["Be den som skapade sviten att välja Synka i biblioteket, och låt sidan vara öppen.", "Ask the person who created the suite to choose Sync in the library, and leave the page open."] },
      { q: ["Resultatet skickades inte", "The result was not sent"], says: ["Sidan visar: ”Webbläsaren behöver ditt tillstånd för den delade mappen.”", "The page shows: “The browser needs your permission for the shared folder.”"],
        a: ["Välj Tillåt och skicka. Resultatet är sparat på datorn under tiden.", "Choose Allow and send. The result is saved on the computer in the meantime."] },
      { q: ["Samma dokument har ändrats på två datorer", "The same document was changed on two computers"],
        a: ["Välj Synka i biblioteket och bestäm vilken version som ska gälla. Testerna behålls oavsett vad du väljer, och synken kan ångras.", "Choose Sync in the library and decide which version applies. The tests are kept whichever you choose, and the sync can be undone."] },
      { q: ["Testaren kan inte starta testet", "The tester cannot start the test"],
        a: ["Tester kräver en licens för den Business Central-tenant som dokumentet spelades in i: kundens egen licens eller provperioden på 14 dagar.", "Tests need a license for the Business Central tenant the document was recorded in: the customer's own license or the 14-day trial."] }
    ],
    next: [
      ["guide-oversikt.html", "Översikt", "Overview", "Se vad som väntar på dig och hur långt ni har kommit.", "See what is waiting for you and how far you have come."],
      ["guide-testsviter.html", "Testsviter efter en uppdatering", "Test suites after an update", "Samla testerna och fördela dem i teamet.", "Gather the tests and spread them across the team."],
      ["guide-testa.html", "Testa en process", "Test a process", "Så går ett enskilt test till.", "How a single test works."]
    ]
  };
};
