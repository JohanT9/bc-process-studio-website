// Felrapport. Etiketter från recorder.*, recPanel.*, technical.*, outlook.*, teams.* i src/ui/i18n.js (5.0.1) och
// src/bug-report/error-cause.js. Flöde enligt docs/BUG_REPORTING_USER_FLOW.md.
module.exports = h => {
  const { p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-felrapport.html", cat: "bug",
    seo: ["Skapa en felrapport från Business Central", "Create a bug report from Business Central"],
    title: ["Skapa en felrapport", "Create a bug report"],
    desc: ["Guide: rapportera ett problem i Business Central, få en felrapport med steg, felmeddelande och möjlig orsak, och skicka den som PDF eller i Teams.",
      "Guide: report a problem in Business Central, get a bug report with steps, error message and possible cause, and send it as a PDF or in Teams."],
    lead: ["Från ”det funkar inte” till en rapport som går att agera på. Du återskapar felet, BC Process Studio fångar stegen, felmeddelandet och de tekniska detaljerna, och du skickar rapporten som PDF.",
      "From “it doesn’t work” to a report someone can act on. You reproduce the error, BC Process Studio captures the steps, the error message and the technical details, and you send the report as a PDF."],
    time: ["ca 6 minuter att läsa", "about 6 minutes to read"],
    who: ["För användare, superanvändare och support", "For users, key users and support"],
    need: ["Kräver: tillägget installerat och inloggat", "Requires: the extension installed and signed in"],
    sections: [
      { id: "valj", title: ["Välj hur du rapporterar", "Choose how to report"], body:
        duo(txt(p("Klicka på BC Process Studio-knappen och titta på kortet <span class=\"ui\">Rapportera ett problem</span>. Det frågar: <em>Syns problemet i Business Central nu?</em>", "Click the BC Process Studio button and look at the <span class=\"ui\">Report a problem</span> card. It asks: <em>Is the problem showing in Business Central now?</em>"),
          steps([
            ["<span class=\"ui\">Ja, rapportera det nu</span> skapar rapporten direkt, utan inspelning. Visar Business Central ett felmeddelande fångas det med sina detaljer och en skärmbild. Visas inget felmeddelande, till exempel vid en felaktig inställning eller ett värde som ser fel ut, bygger rapporten på en skärmbild av sidan, och du beskriver vad som är fel.", "<span class=\"ui\">Yes, report it now</span> creates the report right away, without recording. If Business Central shows an error message, it is captured with its details and a screenshot. If no error message is shown, for example a wrong setup or a value that looks wrong, the report is based on a screenshot of the page, and you describe what is wrong."],
            ["<span class=\"ui\">Nej, spela in stegen</span> spelar in medan du återskapar problemet. Bäst när mottagaren behöver se vägen dit.", "<span class=\"ui\">No, record the steps</span> records while you reproduce the problem. Best when the recipient needs to see the way there."]
          ])),
          fig("fel-popup",
            "Rapportera det som syns nu (1), eller spela in vägen dit (2).", "Report what is showing now (1), or record the way there (2)."))
      },
      { id: "aterskapa", title: ["Återskapa felet", "Reproduce the error"], body:
        duo(txt(p("Gör samma sak som när felet uppstod. Panelen bredvid Business Central visar stegen. Visar Business Central ett fel, visas det överst i panelen med en möjlig orsak när BC Process Studio känner igen felet.",
            "Do the same thing as when the error happened. The panel beside Business Central shows the steps. If Business Central shows an error, it appears at the top of the panel with a possible cause when BC Process Studio recognises the error."),
          p("Välj <span class=\"ui\">Avsluta och skapa felrapport</span> när felet har visats.", "Choose <span class=\"ui\">Finish and create issue report</span> when the error has been shown.")),
          fig("fel-panel",
            "Felmeddelandet fångas när det visas.", "The error message is captured when it is shown."))
      },
      { id: "rapporten", title: ["Gör rapporten färdig", "Finish the report"], body:
        txt(p("Rapporten öppnas med en titel, stegen, skärmbilderna och felet. Den markerar det som saknas:", "The report opens with a title, the steps, the screenshots and the error. It marks what is missing:"),
          steps([
            ["<b>Titel</b> och <b>Allvarlighetsgrad</b>. Titeln föreslås och kan ändras.", "<b>Title</b> and <b>Severity</b>. The title is suggested and can be changed."],
            ["<b>Förväntat resultat:</b> vad som borde ha hänt. Det kan bara du veta.", "<b>Expected result:</b> what should have happened. Only you can know that."],
            ["<b>Faktiskt resultat:</b> felet som fångades, och mer om du vill.", "<b>Actual result:</b> the error that was captured, and more if you like."],
            ["<b>Tekniska detaljer</b> fäller du ut bara om du behöver dem. De följer med i rapporten ändå.", "<b>Technical details</b> you expand only if you need them. They go along in the report anyway."]
          ]), p("Syntes felmeddelandet när skärmbilden togs är det inramat i rött i bilden. Kommer rapporten från ett underkänt teststeg följer testarens skärmbilder med.", "If the error message was showing when the screenshot was taken, it is outlined in red in the picture. If the report comes from a failed test step, the tester's screenshots come along."), p("Allt sparas automatiskt.", "Everything is saved automatically."))
      },
      { id: "orsak", title: ["Möjlig orsak", "Possible cause"], body:
        duo(txt(p("Känner BC Process Studio igen felmeddelandet visas en <b>möjlig orsak</b> och vad du kan kontrollera. Den bygger bara på det som står i felmeddelandet och är alltid märkt <b>Inte bekräftad</b>.",
            "If BC Process Studio recognises the error message, a <b>possible cause</b> and what you can check are shown. It is based only on what the error message says and is always marked <b>Not confirmed</b>."),
          p("Bocka i <span class=\"ui\">Ta med när rapporten skickas eller exporteras</span> om mottagaren ska se den. Passar den inte, välj <span class=\"ui\">Stämmer inte, dölj</span>.",
            "Tick <span class=\"ui\">Include when the report is sent or exported</span> if the recipient should see it. If it does not fit, choose <span class=\"ui\">Doesn't fit, hide</span>.")),
          fig("fel-orsak",
            "Förslaget är hjälp, inte facit. Felmeddelandet är alltid med.", "The suggestion is help, not the answer. The error message is always included."))
      },
      { id: "maskera", title: ["Dölj känsliga värden", "Hide sensitive values"], body:
        txt(p("Bocka i <span class=\"ui\">Maskera värden</span>. Belopp, namn, e-postadresser och id:n ersätts i stegen, och belopp, namn och kontaktuppgifter täcks i skärmbilderna, i rapporten, PDF:en, mejlet och sammanfattningen. Lösenord maskeras alltid.",
          "Tick <span class=\"ui\">Mask values</span>. Amounts, names, email addresses and IDs are replaced in the steps, and amounts, names and contact details are covered in the screenshots, in the report, the PDF, the email and the summary. Passwords are always masked."),
          p("Välj <span class=\"ui\">Justera maskering</span> för att se exakt vad som täcks och lägga till fler områden.", "Choose <span class=\"ui\">Adjust masking</span> to see exactly what is covered and add more regions.")) +
        note("Felmeddelandet från Business Central maskeras inte, eftersom det är det mottagaren behöver. Läs det innan du skickar.", "The error message from Business Central is not masked, because it is what the recipient needs. Read it before you send.", true)
      },
      { id: "skicka", title: ["Skicka rapporten", "Send the report"], body:
        txt(steps([
          ["<span class=\"ui\">E-posta PDF</span> skapar ett utkast i Outlook med PDF:en bifogad. Du granskar och skickar själv, eller väljer <span class=\"ui\">Skicka direkt</span> och bekräftar mottagare, ämne och bilaga först.", "<span class=\"ui\">Email PDF</span> creates a draft in Outlook with the PDF attached. You review and send it yourself, or choose <span class=\"ui\">Send directly</span> and confirm recipient, subject and attachment first."],
          ["<span class=\"ui\">Dela i Teams</span> publicerar rapportens sammanfattning och skärmbild i en Teams-kanal, där kollegor kan svara i tråden. Första gången väljer du team och kanal; kanalen sparas för kundbiblioteket. Bocka i om PDF:en ska läggas i din OneDrive och länkas från inlägget.", "<span class=\"ui\">Share in Teams</span> posts the report's summary and screenshot in a Teams channel, where colleagues can reply in the thread. The first time, you choose a team and channel; the channel is remembered for the customer library. Tick whether the PDF should be put in your OneDrive and linked from the post."],
          ["<span class=\"ui\">Exportera PDF</span> sparar PDF:en. Den börjar med vad som gick fel och skärmbilden på det, och steget som föll är markerat. Under Fler alternativ finns också Markdown.", "<span class=\"ui\">Export PDF</span> saves the PDF. It starts with what went wrong and the screenshot of it, and the step that failed is marked. Under More options there is also Markdown."],
          ["<span class=\"ui\">Kopiera sammanfattning</span> ger titel, steg, förväntat och faktiskt resultat som text för Teams, Azure DevOps eller ett ärende.", "<span class=\"ui\">Copy summary</span> gives title, steps, expected and actual result as text for Teams, Azure DevOps or a ticket."]
        ]), p("Rapporten, PDF:en och Teams-inlägget har länken <b>Öppna i Business Central</b>, som leder till sidan där problemet uppstod, med företaget och posten. Rapporten visar vem den skickats till och när, och säger till om den har ändrats sedan dess.", "The report, the PDF and the Teams post have the link <b>Open in Business Central</b>, which leads to the page where the problem happened, with the company and the record. The report shows who it was sent to and when, and tells you if it has changed since.")) +
        note("Under <b>Inställningar</b> › <b>Felrapporter</b> kan du ange supportadressen, adresser som får en kopia (CC) och Teams-kanalen i förväg. IT kan också sätta Teams-kanalen för alla.", "Under <b>Settings</b> › <b>Bug reports</b> you can set the support address, addresses that get a copy (CC) and the Teams channel in advance. IT can also set the Teams channel for everyone.")
      },
      { id: "losta", title: ["När felet är rättat", "When the error is fixed"], body:
        txt(p("Markera rapporten som löst. Biblioteket visar <b>Öppet fel</b> tills dess, och filtret <span class=\"ui\">Öppna fel</span> visar allt som återstår. Godkänns steget i ett senare test föreslår BC Process Studio att rapporten markeras som löst.",
          "Mark the report as resolved. The library shows <b>Open bug</b> until then, and the <span class=\"ui\">Open bugs</span> filter shows everything that remains. If the step passes in a later test, BC Process Studio suggests marking the report as resolved."))
      }
    ],
    faq: [
      { q: ["Rapporten säger att inget fel fångades", "The report says no error was captured"],
        a: ["Du valde Ja, rapportera det nu när inget felmeddelande var öppet, så rapporten bygger på en skärmbild av sidan. Beskriv vad som är fel under Faktiskt resultat. Fanns det ett felmeddelande, låt det vara öppet och rapportera igen, eller välj Nej, spela in stegen och återskapa problemet.", "You chose Yes, report it now when no error message was open, so the report is based on a screenshot of the page. Describe what is wrong under Actual result. If there was an error message, leave it open and report again, or choose No, record the steps and reproduce the problem."] },
      { q: ["Outlook-utkastet skapades inte", "The Outlook draft was not created"],
        a: ["Outlook kan kräva att en administratör godkänner behörigheten på <a href=\"admin-consent.html?lang=sv#valfria\">sidan för administratörsgodkännande</a>. Välj Spara mejlfil (.eml) i stället, så öppnas mejlet i ditt e-postprogram.", "Outlook may require an administrator to approve the permission on the <a href=\"admin-consent.html#optional\">admin consent page</a>. Choose Save email file (.eml) instead, and the email opens in your email program."] },
      { q: ["Det är oklart om mejlet skickades", "It is unclear whether the email was sent"],
        a: ["Titta i Skickat i Outlook innan du skickar igen. Rapportens e-posthistorik visar vad som är känt.", "Look in Sent in Outlook before you send again. The report's email history shows what is known."] },
      { q: ["Ingen möjlig orsak visas", "No possible cause is shown"],
        a: ["BC Process Studio föreslår bara en orsak när felmeddelandet räcker för det. Felet från era egna appar kan kännas igen om du lägger till appfilerna. Se Egna appar och partnerappar.", "BC Process Studio only suggests a cause when the error message is enough for it. Errors from your own apps can be recognised if you add the app files. See Your own apps and partner apps."] }
    ],
    next: [
      ["guide-egna-appar.html", "Egna appar och partnerappar", "Your own apps and partner apps", "Låt felrapporter känna igen era tillägg.", "Let bug reports recognise your extensions."],
      ["guide-integritet.html", "Integritet och maskering", "Privacy and masking", "Vad stannar på datorn och vad lämnar den.", "What stays on the computer and what leaves it."]
    ]
  };
};
