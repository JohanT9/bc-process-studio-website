// Integritet och maskering. Uppgifterna om vad som lämnar datorn är samma som på kom-igang.html
// (Vad lämnar datorn? / Vad stannar lokalt?). Maskering från technical.mask* i src/ui/i18n.js.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-integritet.html", cat: "admin",
    title: ["Integritet och maskering", "Privacy and masking"],
    desc: ["Guide: vad BC Process Studio sparar på datorn, vad som lämnar den och hur du döljer känsliga värden innan du delar.",
      "Guide: what BC Process Studio stores on the computer, what leaves it and how to hide sensitive values before you share."],
    lead: ["Inspelningar och dokument stannar i din webbläsare tills du själv väljer att dela dem. Här ser du exakt vad som lämnar datorn, och hur du döljer känsliga värden.",
      "Recordings and documents stay in your browser until you choose to share them. Here you see exactly what leaves the computer, and how to hide sensitive values."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För alla, och för den som ansvarar för dataskydd", "For everyone, and for whoever is responsible for data protection"],
    sections: [
      { id: "lokalt", title: ["Vad stannar på datorn?", "What stays on the computer?"], body:
        txt(p("Inspelningar, skärmbilder, inmatade värden, dokument, dokumentmallar och tester sparas i webbläsaren på din dator, tills någon själv exporterar, mejlar, delar eller synkar dem.",
          "Recordings, screenshots, entered values, documents, document templates and tests are stored in the browser on your computer, until someone exports, emails, shares or syncs them."))
      },
      { id: "lamnar", title: ["Vad lämnar datorn?", "What leaves the computer?"], body:
        `<div class="tips">
          <div>${t("Licensen", "The license", "h3")}${p("Tenant-ID, tilläggets version, namn, typ (produktion eller sandlåda) och land för tenantens Business Central-miljöer, ett slumpat installations-ID och den inloggade användarens Entra-identitet.", "Tenant ID, the extension version, the name, type (production or sandbox) and country of the tenant's Business Central environments, a random installation ID and the signed-in user's Entra identity.")}</div>
          <div>${t("Statistik", "Statistics", "h3")}${p("Dokumenttyp, tidpunkt, ett hashvärde av dokumentets ID och miljön det spelades in i, och att ett test har körts. Inga titlar, steg eller bilder.", "Document type, time, a hash of the document's ID and the environment it was recorded in, and that a test was run. No titles, steps or images.")}</div>
          <div>${t("När du väljer det", "When you choose it", "h3")}${p("Dela länk lägger Word-filen i din egen OneDrive. E-posta PDF skapar ett utkast i ditt eget Outlook. Dela i Teams publicerar en felrapport i kanalen du valt. Synka skriver till mappen du valt. Inget av det händer utan att du väljer det.", "Share link puts the Word file in your own OneDrive. Email PDF creates a draft in your own Outlook. Share in Teams posts a bug report in the channel you chose. Sync writes to the folder you chose. None of it happens unless you choose it.")}</div>
        </div>`
      },
      { id: "it", title: ["IT kan bestämma dataskyddet för alla", "IT can set data protection for everyone"], body:
        txt(p("Vilka värden som alltid maskeras, till exempel kundnummer, leverantörsnummer och företagsnamn, kan IT låsa för alla datorer med Edge-principer (Intune eller grupprinciper). Låsta inställningar är nedtonade under <b>Inställningar</b>. <a href=\"kom-igang.html#it\">Så gör IT</a>.",
          "IT can lock which values are always masked, for example customer numbers, vendor numbers and the company name, on every computer with Edge policy (Intune or Group Policy). Locked settings are greyed out under <b>Settings</b>. <a href=\"kom-igang.html#it\">How IT does it</a>."))
      },
      { id: "fore", title: ["Innan du spelar in", "Before you record"], body:
        txt(p("Skärmbilderna visar det som syns på skärmen. Det enklaste skyddet är att spela in i ett testföretag eller med testdata när processen rör kunder, priser eller personuppgifter.",
          "The screenshots show what is on the screen. The simplest protection is to record in a test company or with test data when the process involves customers, prices or personal data."))
      },
      { id: "felrapport", title: ["Maskera värden i felrapporter", "Mask values in bug reports"], body:
        duo(txt(steps([
            ["Bocka i <span class=\"ui\">Maskera värden</span> i felrapporten.", "Tick <span class=\"ui\">Mask values</span> in the bug report."],
            ["Belopp, namn, e-postadresser och id:n ersätts i stegen. Belopp, namn och kontaktuppgifter täcks i skärmbilderna.", "Amounts, names, email addresses and IDs are replaced in the steps. Amounts, names and contact details are covered in the screenshots."],
            ["Välj <span class=\"ui\">Justera maskering</span> för att se vad som täcks. Dra över bilden för att täcka mer, eller välj ett område för att visa det igen.", "Choose <span class=\"ui\">Adjust masking</span> to see what is covered. Drag over the image to cover more, or choose a region to show it again."]
          ]), p("Maskeringen gäller i rapporten, PDF:en, mejlet och sammanfattningen. Lösenord maskeras alltid.", "The masking applies in the report, the PDF, the email and the summary. Passwords are always masked.")),
          fig("integritet-maskera", `<div class="xp"><div class="xp-top">${t("Justera maskering", "Adjust masking", "b")}<span class="sp"></span>${t("Klar", "Done", "span", 'class="xb pri"')}</div>
            <div class="xp-body"><div class="ximg big"><span class="fld" style="left:8%;top:44px;width:30%"></span><span class="mask" style="left:52%;top:40px;width:32%;height:16px"></span><span class="fld" style="left:8%;top:68px;width:30%"></span><span class="mask" style="left:52%;top:64px;width:22%;height:16px"></span><span class="mask" style="left:8%;top:92px;width:40%;height:16px"></span></div>
            <div class="xbtns" style="justify-content:flex-start">${t("Lägg till område", "Add region", "span", 'class="xb"')}${t("Återställ automatiska områden", "Restore automatic regions", "span", 'class="xb ghost"')}</div></div></div>`,
            "Täckta områden är mörka. Du ser exakt vad mottagaren inte får se.", "Covered regions are dark. You see exactly what the recipient will not see.")) +
        note("Felmeddelandet från Business Central maskeras inte, eftersom det är det mottagaren behöver. Läs det innan du skickar.", "The error message from Business Central is not masked, because it is what the recipient needs. Read it before you send.", true)
      },
      { id: "dokument", title: ["Känsliga värden i dokument", "Sensitive values in documents"], body:
        txt(p("I ett processdokument väljer du själv vad som syns. I granskningen kan du skriva om stegen, välja en annan skärmbild eller visa bara en del av bilden med <span class=\"ui\">Eget utsnitt</span>. Se <a href=\"guide-granska.html#bild\">Byt och markera bilder</a>.",
          "In a process document you choose what shows. In the review you can rewrite the steps, choose another screenshot or show only part of the image with <span class=\"ui\">Own selection</span>. See <a href=\"guide-granska.html#bild\">Change and mark up images</a>."))
      },
      { id: "it", title: ["För IT och dataskydd", "For IT and data protection"], body:
        txt(p("Inloggning, behörigheter, nätverksadresser och licens per tenant beskrivs i <a href=\"kom-igang.html#it\">guiden för IT och Entra</a>.",
          "Sign-in, permissions, network addresses and license per tenant are described in <a href=\"kom-igang.html#it\">the guide for IT and Entra</a>."))
      }
    ],
    next: [
      ["guide-felrapport.html", "Skapa en felrapport", "Create a bug report", "Maskering steg för steg i en rapport.", "Masking step by step in a report."],
      ["kom-igang.html#it", "För IT och Entra", "For IT and Entra", "Samtycke, utrullning och nätverk.", "Consent, rollout and network."]
    ]
  };
};
