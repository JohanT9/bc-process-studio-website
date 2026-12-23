// Arbeta med flera kunder. Etiketter från customer.* i src/ui/i18n.js (BC Process Studio 5.0.1).
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig, soon } = h;
  return {
    file: "guide-kunder.html", cat: "admin",
    title: ["Arbeta med flera kunder", "Work with several customers"],
    desc: ["Guide: ge varje kund ett eget bibliotek i BC Process Studio, med egna dokument, tester, felrapporter och synkmapp, och byt kund med ett val.",
      "Guide: give each customer a library of its own in BC Process Studio, with its own documents, tests, bug reports and sync folder, and switch customer with one choice."],
    lead: ["Arbetar du som konsult åt flera kunder vill du inte blanda ihop deras processer. Ge varje kund ett eget bibliotek och byt mellan dem med ett val.",
      "If you work as a consultant for several customers, you do not want to mix up their processes. Give each customer a library of its own and switch between them with one choice."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För konsulter och partner", "For consultants and partners"],
    need: ["Kräver: BC Process Studio installerat", "Requires: BC Process Studio installed"],
    sections: [
      { id: "vad", title: ["Vad hör till en kund?", "What belongs to a customer?"], body:
        `<div class="tips">
          <div>${t("Egna för varje kund", "Separate for each customer", "h3")}${p("Dokument, inspelningar, tester, testsviter, felrapporter och synkmappen.", "Documents, recordings, tests, test suites, bug reports and the sync folder.")}</div>
          <div>${t("Delas av alla kunder", "Shared by all customers", "h3")}${p("Inställningar, språk och dokumentmallar. Din logotyp och dina mallar följer med till varje kund.", "Settings, languages and document templates. Your logo and templates come along to every customer.")}</div>
          <div>${t("Mitt bibliotek", "My library", "h3")}${p("Det du hade innan du lade till kunder. Det kan inte tas bort, men du kan ge det ett namn, till exempel den kund du arbetat mest med.", "What you had before you added customers. It cannot be removed, but you can give it a name, for example the customer you have worked with most.")}</div>
        </div>`
      },
      { id: "lagg-till", title: ["Lägg till en kund", "Add a customer"], body:
        duo(txt(steps([
            ["Öppna <b>Dokumentbiblioteket</b> från BC Process Studio-knappen och välj <span class=\"ui\">Inställningar</span>.", "Open the <b>Document Library</b> from the BC Process Studio button and choose <span class=\"ui\">Settings</span>."],
            ["Gå till <span class=\"ui\">Kunder</span>.", "Go to <span class=\"ui\">Customers</span>."],
            ["Skriv kundens namn och välj <span class=\"ui\">Lägg till kund</span>.", "Type the customer's name and choose <span class=\"ui\">Add customer</span>."],
            ["Välj <span class=\"ui\">Byt till</span> när du vill arbeta med kunden. Biblioteket är tomt tills du spelar in eller importerar något.", "Choose <span class=\"ui\">Switch to</span> when you want to work with the customer. The library is empty until you record or import something."]
          ])),
          fig("kunder-lista", `<div class="xp"><div class="xp-body">
            ${t("Dina kunder", "Your customers", "b", 'style="font-size:12px"')}
            <div class="xtbl"><div>${t("Kund", "Customer", "span")}<span></span><span></span></div>
              <div>${t("Kund AB", "Contoso", "span")}${t("Används nu", "In use", "span", 'class="xt ok"')}${t("Byt namn", "Rename", "span", 'class="xt"')}</div>
              <div>${t("Bygg & Montage", "Fabrikam", "span")}${t("Byt till", "Switch to", "span", 'class="xt info"')}${t("Ta bort", "Remove", "span", 'class="xt"')}</div>
              <div>${t("Mitt bibliotek", "My library", "span")}${t("Byt till", "Switch to", "span", 'class="xt info"')}${t("Byt namn", "Rename", "span", 'class="xt"')}</div></div>
            </div></div>`,
            "Kunden som används nu är markerad.", "The customer in use is marked."))
      },
      { id: "byt", title: ["Byt kund", "Switch customer"], body:
        txt(p("Det finns tre sätt att byta, och alla ger samma resultat:", "There are three ways to switch, and all give the same result:"),
          steps([
            ["Högst upp i biblioteket: välj kunden under <span class=\"ui\">Kund</span>.", "At the top of the library: choose the customer under <span class=\"ui\">Customer</span>."],
            ["I inställningarna: <span class=\"ui\">Byt till</span> på kundens rad.", "In the settings: <span class=\"ui\">Switch to</span> on the customer's line."],
            ["I startmenyn: har du använt det här Business Central för en annan kund säger menyn det och föreslår <span class=\"ui\">Byt till</span> den kunden.", "In the start menu: if you have used this Business Central for another customer, the menu says so and suggests <span class=\"ui\">Switch to</span> that customer."]
          ]),
          p("Startmenyn visar alltid vilken kund som används, så att en inspelning hamnar rätt.", "The start menu always shows which customer is in use, so a recording ends up in the right place.")) +
        note("Avsluta inspelningen innan du byter kund. Ändringar som väntar i andra flikar sparas först.", "Finish the recording before you switch customer. Edits waiting in other tabs are saved first.")
      },
      { id: "oversikt", title: ["Se alla kunder på en gång", "See every customer at once"], body:
        soon("Kundvyn i Översikt kommer med nästa version av BC Process Studio.", "The customer view in Overview comes with the next version of BC Process Studio.") +
        duo(txt(p("Har du mer än en kund visar <span class=\"ui\">Översikt</span> en rad för varje, så att du ser var du behövs utan att byta kund.", "If you have more than one customer, <span class=\"ui\">Overview</span> shows a row for each, so you see where you are needed without switching customer."),
          steps([
            ["<b>Klara för go-live</b>: hur många av kundens processer som är klara.", "<b>Ready for go-live</b>: how many of the customer's processes are ready."],
            ["<b>Fel att rätta</b>, <b>Tester till dig</b> och <b>Att granska</b>: det som ska göras.", "<b>Errors to fix</b>, <b>Tests for you</b> and <b>To review</b>: what needs doing."],
            ["<b>Siffrorna från</b>: hur färska siffrorna är. En kunds delade mapp hämtas först när du öppnar kunden.", "<b>Numbers from</b>: how fresh the numbers are. A customer's shared folder is fetched only when you open the customer."]
          ]),
          p("<span class=\"ui\">Öppna</span> byter till kunden.", "<span class=\"ui\">Open</span> switches to the customer.")),
          fig("kunder-oversikt", `<div class="xp"><div class="xp-body">${t("1 kund har fel att rätta", "1 customer has errors to fix", "b", 'style="font-size:12.5px"')}
            <div class="xtbl"><div>${t("Kund", "Customer", "span")}${t("Klara för go-live", "Ready for go-live", "span", 'style="white-space:normal"')}${t("Fel att rätta", "Errors to fix", "span", 'style="white-space:normal"')}</div>
              <div>${t("Kund AB", "Contoso", "span")}${t("14 av 20", "14 of 20", "span")}<span class="xt bad">2</span></div>
              <div>${t("Bygg & Montage", "Fabrikam", "span")}${t("6 av 8", "6 of 8", "span")}<span>0</span></div></div></div></div>`,
            "En rad per kund.", "One row per customer."))
      },
      { id: "team", title: ["Dela en kund med teamet", "Share a customer with the team"], body:
        txt(p("Synkmappen gäller bara kunden som används. Välj en egen delad mapp för varje kund, till exempel kundens projektmapp i OneDrive eller SharePoint, så ser kollegorna i projektet samma dokument och testsviter.",
          "The sync folder applies only to the customer in use. Choose a shared folder of its own for each customer, for example the customer's project folder in OneDrive or SharePoint, so colleagues on the project see the same documents and test suites."),
          p("Hur du ansluter mappen och bjuder in de andra står i guiden <a href=\"guide-delad-mapp.html\">Testa tillsammans i en delad mapp</a>.", "How to connect the folder and invite the others is in the guide <a href=\"guide-delad-mapp.html\">Test together in a shared folder</a>."))
      },
      { id: "ta-bort", title: ["När uppdraget är slut", "When the engagement ends"], body:
        txt(p("Välj <span class=\"ui\">Ta bort</span> på kundens rad i inställningarna. Byt först till en annan kund om du står i den.",
          "Choose <span class=\"ui\">Remove</span> on the customer's line in the settings. Switch to another customer first if it is in use.")) +
        note("Alla dokument, inspelningar, tester och felrapporter för kunden tas bort från den här datorn, och det går inte att ångra. En delad synkmapp och filerna i den påverkas inte. Vill du spara något, exportera det först.",
          "All documents, recordings, tests and bug reports for the customer are removed from this computer, and it cannot be undone. A shared sync folder and the files in it are not affected. If you want to keep something, export it first.", true)
      }
    ],
    faq: [
      { q: ["Inspelningen hamnade hos fel kund", "The recording ended up with the wrong customer"],
        a: ["Exportera dokumentet från den kunden, byt till rätt kund och importera det där. Ta sedan bort det från den första kunden. Titta på kundnamnet i startmenyn innan nästa inspelning.", "Export the document from that customer, switch to the right customer and import it there. Then remove it from the first customer. Look at the customer name in the start menu before the next recording."] },
      { q: ["Kunden kan inte bytas", "The customer cannot be switched"], says: ["BC Process Studio visar: ”En synk, import eller ångring pågår. Byt kund när den är klar.”", "BC Process Studio shows: “A sync, import or undo is running. Switch customer when it has finished.”"],
        a: ["Vänta tills synkningen eller importen är klar och försök igen. Pågår en inspelning, avsluta den först.", "Wait until the sync or import has finished and try again. If a recording is running, finish it first."] },
      { q: ["En annan flik visar fel kund", "Another tab shows the wrong customer"], says: ["BC Process Studio visar: ”Kunden byttes i en annan flik medan den här sidan var öppen.”", "BC Process Studio shows: “The customer was switched in another tab while this page was open.”"],
        a: ["Välj Ladda om sidan, så visas kunden som används nu.", "Choose Reload the page, and the customer in use is shown."] }
    ],
    next: [
      ["guide-oversikt.html", "Översikt", "Overview", "Vad som väntar på dig och läget i projektet.", "What is waiting for you and where the project stands."],
      ["guide-bibliotek.html", "Dokumentbiblioteket", "Document Library", "Mappar, arkiv och synk med teamet.", "Folders, archive and sync with the team."],
      ["guide-mallar.html", "Dokumentmallar", "Document templates", "Samma logotyp och färg i alla kunders dokument.", "The same logo and colour in every customer's documents."]
    ]
  };
};
