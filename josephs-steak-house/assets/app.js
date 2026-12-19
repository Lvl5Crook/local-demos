(() => {
  const toggle = document.querySelector("[data-js-toggle]");
  const drawer = document.querySelector("[data-js-drawer]");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      toggle.setAttribute("aria-expanded", String(!open));
    });
    drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("[data-course]").forEach(tab => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-course");
      document.querySelectorAll("[data-course]").forEach(t => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-ledger]").forEach(panel => {
        panel.hidden = panel.getAttribute("data-ledger") !== key;
      });
    });
  });

  const form = document.querySelector("[data-js-form]");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = form.querySelector(".rf-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "Concept demo preview: this form does not submit. Please call Joseph’s Steak House directly at (512) 285-6149 for tables and reservations.";
      }
    });
  }
})();
