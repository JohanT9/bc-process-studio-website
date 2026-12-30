// Användare och roller. Etiketter från users.* och role.* i src/ui/i18n.js, beteende enligt docs/USER_ROLES.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  const role = (sv, en, pSv, pEn) => `<div>${t(sv, en, "h3")}${p(pSv, pEn)}</div>`;
  return {
    file: "guide-anvandare.html", cat: "admin",
    seo: ["Användare och roller i BC Process Studio", "Users and roles in BC Process Studio"],
    title: ["Användare och roller", "Users and roles"],
    desc: ["Guide: ge varje användare en roll i BC Process Studio, bestäm vad nya personer får göra och stäng av den som har slutat.",
      "Guide: give each user a role in BC Process Studio, decide what new people may do and close the access of someone who has left."],
    lead: ["Alla som loggar in med ert företags licens får en roll. Rollen avgör vilka delar av BC Process Studio personen ser.",
      "Everyone who signs in with your company's license gets a role. The role decides which parts of BC Process Studio the person sees."],
    time: ["ca 3 minuter att läsa", "about 3 minutes to read"],
    who: ["För administratörer", "For administrators"],
    need: ["Kräver: en licens eller provperiod och rollen Administratör", "Requires: a license or trial and the role Administrator"],
    coming: ["Sidan Användare kommer med en kommande version av BC Process Studio. Alla i företaget behöver den versionen för att rollerna ska märkas; en äldre version visar allt.",
      "The page Users comes with an upcoming version of BC Process Studio. Everyone in the company needs that version for the roles to show; an older version shows everything."],
    sections: [
      { id: "roller", title: ["Fyra roller", "Four roles"], body:
        `<div class="tips">
          ${role("Administratör", "Administrator", "Allt som en redaktör får göra, och dessutom hantera användare och se licensen.", "Everything an editor can do, and also manages users and sees the license.")}
          ${role("Redaktör", "Editor", "Spelar in, ändrar och delar dokument, tilldelar tester och följer upp utbildningar.", "Records, changes and shares documents, assigns tests and follows up trainings.")}
          ${role("Användare", "User", "Läser dokument, gör sina egna tester och utbildningar och rapporterar problem.", "Reads documents, does their own tests and trainings and reports problems.")}
          ${role("Avstängd", "No access", "Kan inte använda er licens. Passar för den som har slutat.", "Cannot use your license. For someone who has left.")}
        </div>`
      },
      { id: "andra", title: ["Ändra en roll", "Change a role"], body:
        duo(txt(steps([
            ["Öppna biblioteket och välj <span class=\"ui\">Användare</span>. Alla som har loggat in med er licens finns i listan.", "Open the library and choose <span class=\"ui\">Users</span>. Everyone who has signed in with your license is in the list."],
            ["Välj en roll bredvid namnet. Den gäller nästa gång personen öppnar BC Process Studio.", "Choose a role beside the name. It applies the next time the person opens BC Process Studio."],
            ["Under <span class=\"ui\">Nya personer börjar som</span> bestämmer du vilken roll nästa person som loggar in får.", "Under <span class=\"ui\">New people start as</span> you decide which role the next person who signs in gets."]
          ])),
          fig("anvandare-roller", "Rollen väljs bredvid namnet. Personer från andra företag är märkta Extern.", "The role is chosen beside the name. People from other companies are marked External."))
      },
      { id: "admin", title: ["Vem är administratör?", "Who is the administrator?"], body:
        txt(p("Den som startar provperioden blir den första administratören. Hade ni redan en licens är det den första från ert företag som loggade in.", "Whoever starts the trial becomes the first administrator. If you already had a license, it is the first person from your company who signed in."),
          p("Det finns alltid minst en administratör: den sista kan inte få en annan roll. Utse gärna en till, så att ni kan hantera användare även om någon slutar.", "There is always at least one administrator: the last one cannot be given another role. Choose one more, so that you can manage users even if someone leaves."),
          p("Personer från ett annat företag, till exempel en konsult, kan inte vara administratörer. Den som har en egen konsultlicens behåller en redaktörs rättigheter.", "People from another company, such as a consultant, cannot be administrators. Someone with a consultant license of their own keeps an editor's rights."),
          p("Redaktörer i ert eget företag ser namn och e-postadresser, men inte roller, när de väljer personer till en <a href=\"guide-utbildning-skapa.html\">utbildning</a>.", "Editors in your own company see names and email addresses, but not roles, when they choose people for a <a href=\"guide-utbildning-skapa.html\">training</a>."))
      },
      { id: "filer", title: ["Rollen skyddar inte filerna", "The role does not protect the files"], body:
        note("Rollerna styr vad BC Process Studio visar. Vem som kan öppna filerna i er delade mapp bestämmer ni i SharePoint eller Teams. Ta bort den som slutar där också.",
          "The roles decide what BC Process Studio shows. Who can open the files in your shared folder is decided in SharePoint or Teams. Remove someone who leaves there as well.", true)
      }
    ],
    faq: [
      { q: ["Sidan Användare visas inte", "The page Users is not shown"],
        a: ["Den visas bara för administratörer. Logga in med ditt arbetskonto, eller fråga den som startade er provperiod.", "It is shown to administrators only. Sign in with your work account, or ask whoever started your trial."] },
      { q: ["En kollega kan inte spela in", "A colleague cannot record"],
        a: ["Med rollen Användare går det inte att dokumentera processer. Ge kollegan rollen Redaktör.", "With the role User it is not possible to document processes. Give the colleague the role Editor."] }
    ],
    next: [
      ["guide-integritet.html", "Integritet och maskering", "Privacy and masking", "Vad som stannar på datorn och vad som lämnar den.", "What stays on the computer and what leaves it."],
      ["kom-igang.html#it", "För IT och Entra", "For IT and Entra", "Samtycke, utrullning och nätverk.", "Consent, rollout and network."]
    ]
  };
};
