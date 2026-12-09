// Page Scripting-test. Etiketter från pageScript.* och recPanel.script* i src/ui/i18n.js, flöde enligt docs/PAGE_SCRIPTING.md.
module.exports = h => {
  const { t, p, steps, note, txt, duo, fig } = h;
  return {
    file: "guide-page-scripting.html", cat: "test",
    title: ["Page Scripting-test", "Page Scripting test"],
    desc: ["Guide: gör en inspelning i BC Process Studio till ett test som Business Central kan spela upp med Page Scripting.",
      "Guide: turn a BC Process Studio recording into a test that Business Central can replay with Page Scripting."],
    lead: ["Det enklaste sättet att spela upp ett test är BC Process Studio Player, som beskrivs i guiden Testa en process. Som alternativ kan samma inspelning bli ett test som Business Central spelar upp själv, med Microsofts verktyg Page Scripting (Sidskript på svenska), till exempel där Player inte kan installeras.",
      "The easiest way to play a test is BC Process Studio Player, described in the guide Test a process. As an alternative, the same recording can become a test that Business Central replays by itself, with Microsoft's Page Scripting tool, for example where Player cannot be installed."],
    time: ["ca 4 minuter att läsa", "about 4 minutes to read"],
    who: ["För testare och konsulter", "For testers and consultants"],
    need: ["Kräver: Page Scripting i Business Central", "Requires: Page Scripting in Business Central"],
    sections: [
      { id: "spara", title: ["Spara testet", "Save the test"], body:
        duo(txt(steps([
            ["Spela in processen som vanligt.", "Record the process as usual."],
            ["Välj <span class=\"ui\">Spara som Page Scripting-test</span> i dokumentets meny <b>⋯</b> i biblioteket. På testsidan finns det också under <span class=\"ui\">Exportera</span>.", "Choose <span class=\"ui\">Save as Page Scripting test</span> in the document's <b>⋯</b> menu in the library. On the test page it is also under <span class=\"ui\">Export</span>."],
            ["Filen hamnar bland dina nedladdningar och har dokumentets namn. Meddelandet säger hur många steg testet har.", "The file goes to your downloads and has the document's name. The message says how many steps the test has."]
          ])),
          fig("ps-spara", `<div class="xp"><div class="xp-body"><div class="xr"><span class="ic">${h.icon.doc}</span><span>${t("Skapa och släppa inköpsorder", "Create and release a purchase order", "b")}${t("Processdokumentation", "Process documentation", "small")}</span><span class="r"><span class="xdots hot">⋯</span></span></div>
            <div class="xm">${t("Granska", "Review")}${t("Exportera Word", "Export Word")}${t("Dela länk", "Share link")}<hr>${t("Kör test", "Run test")}${t("Spara som Page Scripting-test", "Save as Page Scripting test", "span", 'class="on"')}</div>
            <div class="xs ok">${t("Page Scripting-testet ”Skapa och släppa inköpsorder.yml” med 7 steg lämnades till dina nedladdningar.", "The Page Scripting test “Create and release a purchase order.yml” with 7 steps was handed to your downloads.")}</div></div></div>`,
            "Testet sparas från dokumentets meny.", "The test is saved from the document's menu."))
      },
      { id: "spela", title: ["Spela upp i Business Central", "Replay in Business Central"], body:
        txt(steps([
          ["Öppna Page Scripting i Business Central.", "Open Page Scripting in Business Central."],
          ["Öppna filen du hämtade.", "Open the file you downloaded."],
          ["Spela upp testet. Business Central gör stegen och visar om något stoppar.", "Play the test. Business Central does the steps and shows if anything stops."]
        ]), p("Uppspelningen är Microsofts. BC Process Studio skriver filen.", "The replay is Microsoft's. BC Process Studio writes the file.")) +
        note("Testet gör stegen på riktigt, till exempel skapar och bokför. Spela upp i en sandlåda eller ett testföretag.", "The test does the steps for real, for example creating and posting. Replay it in a sandbox or a test company.", true)
      },
      { id: "vad", title: ["Vad kommer med i testet?", "What goes into the test?"], body:
        txt(p("Testet görs av det du gjorde, inte av varje klick. En post du valde i en lista skrivs som sitt nummer, text du skrev och raderade tas inte med och upprepade klick räknas en gång.",
          "The test is made from what you did, not from every click. A record you chose in a list is written as its number, text you typed and erased is left out, and repeated clicks count once."),
          p("Steg som inte kan spelas upp tas bort i stället för att stoppa testet. Meddelandet säger vilka. Kontrollera testet i Page Scripting innan du litar på det.",
            "Steps that cannot be replayed are left out instead of stopping the test. The message says which ones. Check the test in Page Scripting before you rely on it."))
      },
      { id: "kort", title: ["Börja från listan, inte kortet", "Start from the list, not the card"], body:
        txt(p("Ett test som börjar på ett kort, till exempel en öppen inköpsorder, spelas upp på den post som är öppen när du spelar upp det, inte på den du spelade in. Börja inspelningen från listan, så använder testet rätt post.",
          "A test that starts on a card, for example an open purchase order, replays on whichever record is open when you replay it, not the one you recorded. Start the recording from the list, and the test uses the right record."))
      }
    ],
    tips: [
      ["Stega för skärmbilder", "Step for screenshots", "Spelar du in testet med BC Process Studio medan Page Scripting spelar upp? Stega fram ett steg i taget med ▷|, så får varje steg en skärmbild.", "Recording the test with BC Process Studio while Page Scripting replays? Step forward one step at a time with ▷|, and every step gets a screenshot."],
      ["Korta tester", "Short tests", "Ett test per process är lättare att felsöka än ett långt som gör allt.", "One test per process is easier to troubleshoot than a long one that does everything."]
    ],
    faq: [
      { q: ["Inget test kunde skapas", "No test could be created"], says: ["BC Process Studio visar: ”det spelades in innan BC Process Studio kunde läsa det som Page Scripting behöver.”", "BC Process Studio shows: “it was recorded before BC Process Studio could read what Page Scripting needs.”"],
        a: ["Inspelningen är gjord med en äldre version. Spela in processen igen.", "The recording was made with an older version. Record the process again."] },
      { q: ["Några steg saknas i testet", "Some steps are missing from the test"],
        a: ["Meddelandet namnger stegen som inte kunde tas med. Steg som händer i ett fönster som de saknade stegen öppnar tas också bort. Lägg till dem i Page Scripting eller spela in dem på ett annat sätt.", "The message names the steps that could not be included. Steps that happen in a window the missing steps open are left out too. Add them in Page Scripting or record them another way."] },
      { q: ["Testet använder fel post", "The test uses the wrong record"],
        a: ["Testet började troligen på ett kort. Spela in igen och börja från listan.", "The test probably started on a card. Record again and start from the list."] }
    ],
    next: [
      ["guide-testa.html", "Testa en process", "Test a process", "Testa själv, steg för steg, med protokoll.", "Test it yourself, step by step, with a protocol."],
      ["guide-spela-in.html", "Spela in en process", "Record a process", "Så blir inspelningen bra från början.", "How to make a good recording from the start."]
    ]
  };
};
