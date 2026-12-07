// Anmälan till partnerprogrammet på partner.html: kontrollerar fälten och skickar till partner.php.
(function () {
  const form = document.getElementById("partner-form");
  if (!form) return;
  const status = form.querySelector(".c-status");
  const button = form.querySelector('button[type="submit"]');
  const msg = key => form.querySelector(`[data-msg="${key}"]`).textContent;
  const show = (key, kind) => { status.textContent = msg(key); status.className = "c-status" + (kind ? " " + kind : ""); };
  const required = ["company", "orgnr", "country", "name", "email", "terms"];
  let opened = Date.now();

  form.addEventListener("submit", async e => {
    e.preventDefault();
    form.elements.elapsed.value = String(Date.now() - opened);
    form.elements.lang.value = document.documentElement.lang === "en" ? "en" : "sv";
    const bad = required.filter(n => {
      const el = form.elements[n];
      return el.type === "checkbox" ? !el.checked : !el.checkValidity() || !el.value.trim();
    });
    for (const n of required) form.elements[n].toggleAttribute("aria-invalid", bad.includes(n));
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
