// Kontaktformuläret på kontakt.html och frågeformuläret på vanliga-fragor.html: väljer ärende från ?amne=, kontrollerar fälten och skickar till contact.php.
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = form.querySelector(".c-status");
  const button = form.querySelector('button[type="submit"]');
  const msg = key => form.querySelector(`[data-msg="${key}"]`).textContent;
  const show = (key, kind) => { status.textContent = msg(key); status.className = "c-status" + (kind ? " " + kind : ""); };

  const topic = new URLSearchParams(location.search).get("amne");
  const radio = topic && form.querySelector(`input[name="topic"][value="${CSS.escape(topic)}"]`);
  if (radio) radio.checked = true;
  let opened = Date.now();

  form.addEventListener("submit", async e => {
    e.preventDefault();
    form.elements.elapsed.value = String(Date.now() - opened);
    form.elements.lang.value = document.documentElement.lang === "en" ? "en" : "sv";
    const bad = ["name", "email", "message"].filter(n => !form.elements[n].checkValidity() || !form.elements[n].value.trim());
    for (const n of ["name", "email", "message"]) form.elements[n].toggleAttribute("aria-invalid", bad.includes(n));
    if (bad.length) { show("invalid", "bad"); form.elements[bad[0]].focus(); return; }
    button.disabled = true;
    show("sending");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || res.status);
      form.reset();
      opened = Date.now();
      show("ok", "good");
    } catch {
      show("error", "bad");
    } finally {
      button.disabled = false;
    }
  });
})();
