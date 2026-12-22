// Guidning (hette Visa mig till 2026-11-23). Etiketter från guide.* i src/ui/i18n.js, beteende enligt docs/SHOW_ME_GUIDE.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const panel = (inner) => `<div class="rp"><div class="rp-h"><div class="rp-s ok"><i></i>${t("Guidning", "Walkthrough")}<em>${t("Steg 3 av 7", "Step 3 of 7")}</em></div></div>${inner}</div>`;
  return {
    file: "guide-visa-mig.html", cat: "doc",
    title: ["Guidning i Business Central", "Walkthrough in Business Central"],
    desc: ["Guide: låt ett dokument från BC Process Studio guida dig eller en kollega steg för steg inne i Business Central.",
      "Guide: let a BC Process Studio document guide you or a colleague step by step inside Business Central."],
    lead: ["Ett dokument kan visa vägen inne i Business Central. Fältet eller knappen för varje steg ringas in, och guiden går vidare av sig själv när steget är gjort.",
      "A document can show the way inside Business Central. The field or button of each step is outlined, and the guide moves on by itself when the step is done."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För nya användare och den som lär upp dem", "For new users and whoever trains them"],
    need: ["Kräver: ett sparat dokument och Business Central öppet", "Requires: a saved document and Business Central open"],
    sections: [
      { id: "starta", title: ["Starta guidningen", "Start the walkthrough"], body:
        txt(steps([
          ["Öppna Business Central i en flik, på samma ställe där processen börjar.", "Open Business Central in a tab, where the process starts."],
          ["Välj <span class=\"ui\">Starta guidning</span> i dokumentets meny <b>⋯</b> i biblioteket, eller under <span class=\"ui\">Fler åtgärder</span> i granskningen.", "Choose <span class=\"ui\">Start walkthrough</span> in the document's <b>⋯</b> menu in the library, or under <span class=\"ui\">More actions</span> in the review."],
          ["En panel öppnas bredvid Business Central med första steget.", "A panel opens beside Business Central with the first step."]
        ]))
      },
      { id: "folj", title: ["Följ stegen", "Follow the steps"], body:
        fig("visa-mig-ring", `${h.chrome()}<div class="split">
          <div class="bc"><div class="bar"><i></i>Dynamics 365 Business Central</div>
            <div class="ttl"><small>${t("Inköpsorder", "Purchase Order")}</small><b>106002</b><div class="acts"><span>${t("Släpp", "Release")}</span><span>${t("Bokför", "Post")}</span></div></div>
            <div class="fields"><div class="f ring">${t("Leverantörsnr", "Vendor No.", "span")}<b></b></div><div class="f">${t("Leverantörsnamn", "Vendor Name", "span")}<b></b></div><div class="f">${t("Bokföringsdatum", "Posting Date", "span")}<b>2026-11-22</b></div><div class="f"><span>Status</span>${t("Öppen", "Open", "b")}</div></div></div>
          ${panel(`<div class="rp-b"><div class="rp-st last"><div class="rp-row"><span class="rp-n">3</span><div>${t("Ange <b>10000</b> i <b>Leverantörsnr</b>.", "Enter <b>10000</b> in <b>Vendor No.</b>", "div", 'class="rp-t"')}</div><span></span></div></div>
            <div class="rp-wait" style="border-style:solid;background:#fffaeb;border-color:#f1d78f;color:#7a5b00">${t("Fältet är inringat i Business Central. Fyll i det, så går guiden vidare.", "The field is outlined in Business Central. Fill it in, and the guide moves on.")}</div>
            <u style="font-size:11px;color:#005f65">${t("Visa skärmbilden från dokumentet", "Show the screenshot from the document")}</u></div>
            <div class="rp-f"><div class="rp-btns">${t("Föregående", "Previous", "span", 'class="rp-btn"')}${t("Jag har gjort det", "I've done it", "span", 'class="rp-btn"')}</div></div>`)}</div>`,
          "Fältet ringas in i Business Central. Panelen säger vad du ska göra.", "The field is outlined in Business Central. The panel says what to do.") +
        txt(steps([
          ["<b>Fält:</b> fyll i det inringade fältet. Steget räknas när du lämnar fältet, trycker <kbd>Enter</kbd> eller väljer ett värde i listan.", "<b>Field:</b> fill in the outlined field. The step counts when you leave the field, press <kbd>Enter</kbd> or choose a value in the list."],
          ["<b>Knapp:</b> klicka på den inringade knappen.", "<b>Button:</b> click the outlined button."],
          ["<b>Sida:</b> guiden ringar in sökningen. Sök efter sidan och öppna den.", "<b>Page:</b> the guide outlines the search. Search for the page and open it."],
          ["<b>Annat:</b> gör steget och välj <span class=\"ui\">Jag har gjort det</span>.", "<b>Something else:</b> do the step and choose <span class=\"ui\">I've done it</span>."]
        ]), p("Guiden flyttar aldrig markören från Business Central, så du kan skriva vidare som vanligt. Vill du se hur det såg ut i dokumentet väljer du <span class=\"ui\">Visa skärmbilden från dokumentet</span>.",
          "The guide never moves the cursor away from Business Central, so you can keep typing as usual. To see how it looked in the document, choose <span class=\"ui\">Show the screenshot from the document</span>."))
      },
      { id: "klart", title: ["När du är klar", "When you are done"], body:
        txt(p("Efter sista steget säger panelen <em>Klart!</em>. Välj <span class=\"ui\">Gå igenom igen</span> för att öva en gång till, eller <span class=\"ui\">Starta som test</span> för att göra samma steg som ett test med resultat.",
          "After the last step the panel says <em>Done!</em>. Choose <span class=\"ui\">Go through it again</span> to practise once more, or <span class=\"ui\">Start as a test</span> to do the same steps as a test with results.")) +
        note("Guidningen använder ditt eget Business Central och dina egna data. Guiden fyller inte i något själv, så det du gör blir på riktigt. Öva gärna i ett testföretag.", "The walkthrough uses your own Business Central and your own data. The guide fills in nothing by itself, so what you do is real. Consider practising in a test company.", true)
      }
    ],
    faq: [
      { q: ["Guiden hittar inte fältet", "The guide cannot find the field"], says: ["Panelen visar: ”Det kan ligga på en snabbflik som är hopfälld.”", "The panel shows: “It may be on a collapsed FastTab.”"],
        a: ["Fäll ut snabbfliken där fältet ligger, så ringas det in. Ligger fältet under ett fönster som är öppet, stäng fönstret.", "Expand the FastTab where the field is, and it is outlined. If the field is beneath a window that is open, close the window."] },
      { q: ["Guiden hittar inte knappen", "The guide cannot find the button"],
        a: ["Knappen kan ligga under en meny, till exempel Fler alternativ. Öppna menyn, så ringas knappen in.", "The button may be in a menu, such as More options. Open the menu, and the button is outlined."] },
      { q: ["Guiden når inte Business Central", "The guide cannot reach Business Central"], says: ["Panelen visar: ”Ladda om sidan (F5), så fortsätter guiden.”", "The panel shows: “Reload the page (F5), and the guide continues.”"],
        a: ["Tryck F5 på Business Central-fliken. Guiden fortsätter på samma steg.", "Press F5 on the Business Central tab. The guide continues on the same step."] },
      { q: ["Panelen öppnas inte", "The panel does not open"],
        a: ["Öppna Business Central i en flik först, så öppnas guiden bredvid. Panelen fungerar i Microsoft Edge.", "Open Business Central in a tab first, and the guide opens beside it. The panel works in Microsoft Edge."] }
    ],
    next: [
      ["guide-interaktiv.html", "Interaktiv guide och lathund", "Interactive guide and quick card", "En guide som kollegan kan öppna utan BC Process Studio.", "A guide a colleague can open without BC Process Studio."],
      ["guide-testa.html", "Testa en process", "Test a process", "Gör samma steg som ett test med resultat.", "Do the same steps as a test with results."],
      ["guide-dela.html", "Dela ett dokument", "Share a document", "Skicka dokumentet till den som ska lära sig.", "Send the document to whoever is learning."]
    ]
  };
};
