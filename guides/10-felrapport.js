// Felrapport. Etiketter från recorder.*, recPanel.*, technical.*, outlook.* i src/ui/i18n.js och
// src/bug-report/error-cause.js. Flöde enligt docs/BUG_REPORTING_USER_FLOW.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-felrapport.html", cat: "bug",
    title: ["Skapa en felrapport", "Create a bug report"],
    desc: ["Guide: återskapa ett fel i Business Central, få en felrapport med steg, felmeddelande och möjlig orsak, och skicka den som PDF.",
      "Guide: reproduce an error in Business Central, get a bug report with steps, error message and possible cause, and send it as a PDF."],
    lead: ["Från ”det funkar inte” till en rapport som går att agera på. Du återskapar felet, BC Process Studio fångar stegen, felmeddelandet och de tekniska detaljerna, och du skickar rapporten som PDF.",
      "From “it doesn’t work” to a report someone can act on. You reproduce the error, BC Process Studio captures the steps, the error message and the technical details, and you send the report as a PDF."],
    time: ["ca 6 minuter att läsa", "about 6 minutes to read"],
    who: ["För användare, superanvändare och support", "For users, key users and support"],
    need: ["Kräver: tillägget installerat och inloggat", "Requires: the extension installed and signed in"],
    sections: [
      { id: "valj", title: ["Välj hur du rapporterar", "Choose how to report"], body:
        duo(txt(p("Klicka på BC Process Studio-knappen. Det finns två vägar:", "Click the BC Process Studio button. There are two ways:"),
          steps([
            ["<span class=\"ui\">Rapportera ett fel</span> spelar in medan du återskapar felet. Bäst när mottagaren behöver se vägen dit, och fungerar även när inget felmeddelande visas.", "<span class=\"ui\">Report an issue</span> records while you reproduce the error. Best when the recipient needs to see the way there, and it works even when no error message is shown."],
            ["<span class=\"ui\">Rapportera felet som visas</span> skapar en rapport direkt från felmeddelandet som är öppet just nu, utan inspelning. Du skriver stegen själv efteråt.", "<span class=\"ui\">Report the error shown now</span> creates a report right away from the error message that is open now, without recording. You write the steps yourself afterwards."]
          ])),
          fig("fel-popup", `<div class="pop-stage">${h.chrome("businesscentral.dynamics.com", h.extIcon())}<div class="pop"><div class="ph">${t("Ny inspelning", "New recording", "small")}<b>BC Process Studio</b></div><div class="pb">
            <div class="opt">${t("Dokumentera en process", "Document a process", "b")}${t("Spela in och skapa steg-för-steg-dokumentation.", "Record and create step-by-step documentation.")}</div>
            <div class="opt bug pin" data-pin="1">${t("Rapportera ett fel", "Report an issue", "b")}${t("Återskapa felet och skapa en teknisk felrapport.", "Reproduce the error and create a technical bug report.")}</div>
            <div class="opt pin" data-pin="2">${t("Rapportera felet som visas", "Report the error shown now", "b")}${t("Skapa en felrapport direkt, utan inspelning.", "Create a bug report right away, without recording.")}</div></div></div></div>`,
            "Spela in felet (1), eller rapportera felmeddelandet som redan visas (2).", "Record the error (1), or report the error message already shown (2)."))
      },
      { id: "aterskapa", title: ["Återskapa felet", "Reproduce the error"], body:
        duo(txt(p("Gör samma sak som när felet uppstod. Panelen bredvid Business Central visar stegen. Visar Business Central ett fel, visas det överst i panelen med en möjlig orsak när BC Process Studio känner igen felet.",
            "Do the same thing as when the error happened. The panel beside Business Central shows the steps. If Business Central shows an error, it appears at the top of the panel with a possible cause when BC Process Studio recognises the error."),
          p("Välj <span class=\"ui\">Avsluta och skapa felrapport</span> när felet har visats.", "Choose <span class=\"ui\">Finish and create issue report</span> when the error has been shown.")),
          fig("fel-panel", `<div class="rp"><div class="rp-h"><div class="rp-s"><i></i>${t("Spelar in ett fel", "Recording an error")}<em>01:12</em></div>
            <div class="rp-cause" style="margin:6px 0 0;padding:8px 10px;border:1px solid #66558f;border-radius:6px;background:#f5f3ff;font-size:11.5px;display:grid;gap:3px">${t("Business Central visade ett fel", "Business Central showed an error", "b")}${t("Bokföringsdatumet är inte inom det tillåtna intervallet för bokföringsdatum.", "Posting date is not within the range of allowed posting dates.")}${t("Felet sparas med felrapporten.", "The error is saved with the bug report.", "span", 'style="color:#526273"')}</div></div>
            <div class="rp-b"><div class="rp-st"><div class="rp-row"><span class="rp-n">4</span><div>${t("Välj <b>Bokför</b>.", "Choose <b>Post</b>.", "div", 'class="rp-t"')}</div><span class="rp-th"></span></div></div></div>
            <div class="rp-f">${t("Avsluta och skapa felrapport", "Finish and create issue report", "span", 'class="rp-btn pri hot"')}</div></div>`,
            "Felmeddelandet fångas när det visas.", "The error message is captured when it is shown."))
      },
      { id: "rapporten", title: ["Gör rapporten färdig", "Finish the report"], body:
        txt(p("Rapporten öppnas med en titel, stegen, skärmbilderna och felet. Den markerar det som saknas:", "The report opens with a title, the steps, the screenshots and the error. It marks what is missing:"),
          steps([
            ["<b>Titel</b> och <b>Allvarlighetsgrad</b>. Titeln föreslås och kan ändras.", "<b>Title</b> and <b>Severity</b>. The title is suggested and can be changed."],
            ["<b>Förväntat resultat:</b> vad som borde ha hänt. Det kan bara du veta.", "<b>Expected result:</b> what should have happened. Only you can know that."],
            ["<b>Faktiskt resultat:</b> felet som fångades, och mer om du vill.", "<b>Actual result:</b> the error that was captured, and more if you like."],
            ["<b>Tekniska detaljer</b> fäller du ut bara om du behöver dem. De följer med i rapporten ändå.", "<b>Technical details</b> you expand only if you need them. They go along in the report anyway."]
          ]), p("Allt sparas automatiskt.", "Everything is saved automatically."))
      },
      { id: "orsak", title: ["Möjlig orsak", "Possible cause"], body:
        duo(txt(p("Känner BC Process Studio igen felmeddelandet visas en <b>möjlig orsak</b> och vad du kan kontrollera. Den bygger bara på det som står i felmeddelandet och är alltid märkt <b>Inte bekräftad</b>.",
            "If BC Process Studio recognises the error message, a <b>possible cause</b> and what you can check are shown. It is based only on what the error message says and is always marked <b>Not confirmed</b>."),
          p("Bocka i <span class=\"ui\">Ta med när rapporten skickas eller exporteras</span> om mottagaren ska se den. Passar den inte, välj <span class=\"ui\">Stämmer inte, dölj</span>.",
            "Tick <span class=\"ui\">Include when the report is sent or exported</span> if the recipient should see it. If it does not fit, choose <span class=\"ui\">Doesn't fit, hide</span>.")),
          fig("fel-orsak", `<div class="xp"><div class="xp-body"><div style="display:grid;gap:6px;padding:10px;border:1px solid #66558f;border-radius:8px;background:#f5f3ff">
            <span>${t("Möjlig orsak", "Possible cause", "b")} ${t("Inte bekräftad", "Not confirmed", "span", 'class="xt" style="background:#fff;border:1px solid #66558f;color:#6d28d9"')}</span>
            ${t("Bokföringsdatumet ligger utanför de datum som användaren får bokföra på.", "The posting date is outside the dates the user is allowed to post on.", "p", 'style="font-size:11.5px"')}
            ${t("Det här kan du kontrollera", "What you can check", "b", 'style="font-size:11.5px"')}
            <ul style="margin:0;padding-left:16px;font-size:11px;color:#334155">${t("Vilket bokföringsdatum dokumentet eller journalraden har.", "Which posting date the document or journal line has.", "li")}${t("Vilka datum användaren får bokföra på. De kan anges för användaren och för hela företaget.", "Which dates the user may post on. They can be set for the user and for the whole company.", "li")}</ul>
            <span class="xc"><i class="y">✓</i>${t("Ta med när rapporten skickas eller exporteras", "Include when the report is sent or exported")}</span></div></div></div>`,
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
          ["<span class=\"ui\">Exportera PDF</span> sparar PDF:en. Under Fler alternativ finns också Markdown.", "<span class=\"ui\">Export PDF</span> saves the PDF. Under More options there is also Markdown."],
          ["<span class=\"ui\">Kopiera sammanfattning</span> ger titel, steg, förväntat och faktiskt resultat som text för Teams, Azure DevOps eller ett ärende.", "<span class=\"ui\">Copy summary</span> gives title, steps, expected and actual result as text for Teams, Azure DevOps or a ticket."]
        ]), p("Rapporten visar vem den skickats till och när, och säger till om den har ändrats sedan dess.", "The report shows who it was sent to and when, and tells you if it has changed since."))
      },
      { id: "losta", title: ["När felet är rättat", "When the error is fixed"], body:
        txt(p("Markera rapporten som löst. Biblioteket visar <b>Öppet fel</b> tills dess, och filtret <span class=\"ui\">Öppna fel</span> visar allt som återstår. Godkänns steget i ett senare test föreslår BC Process Studio att rapporten markeras som löst.",
          "Mark the report as resolved. The library shows <b>Open bug</b> until then, and the <span class=\"ui\">Open bugs</span> filter shows everything that remains. If the step passes in a later test, BC Process Studio suggests marking the report as resolved."))
      }
    ],
    faq: [
      { q: ["Rapportera felet som visas säger att inget fel visas", "Report the error shown now says no error is shown"],
        a: ["Felmeddelandet måste vara öppet i Business Central-fliken. Låt det vara öppet och försök igen, eller spela in problemet från början med Rapportera ett fel.", "The error message must be open in the Business Central tab. Leave it open and try again, or record the problem from the start with Report an issue."] },
      { q: ["Outlook-utkastet skapades inte", "The Outlook draft was not created"],
        a: ["Outlook kan kräva att en administratör godkänner behörigheten. Välj Spara mejlfil (.eml) i stället, så öppnas mejlet i ditt e-postprogram.", "Outlook may require an administrator to approve the permission. Choose Save email file (.eml) instead, and the email opens in your email program."] },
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
