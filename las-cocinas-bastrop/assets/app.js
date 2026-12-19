(() => {
  const btn = document.querySelector("[data-lc-menu]");
  const drawer = document.querySelector("[data-lc-drawer]");
  if (btn && drawer) {
    btn.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      btn.setAttribute("aria-expanded", String(!open));
    });
    drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("[data-cat]").forEach(tab => {
    tab.addEventListener("click", () => {
      const cat = tab.getAttribute("data-cat");
      document.querySelectorAll("[data-cat]").forEach(t => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("#menuCards .m-card").forEach(card => {
        card.hidden = cat !== "all" && card.getAttribute("data-group") !== cat;
      });
    });
  });

  const form = document.querySelector("[data-lc-form]");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = form.querySelector(".pf-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "Concept demo preview: this form does not submit. Call Las Cocinas directly at (512) 332-2292 for large to-go orders or group tables.";
      }
    });
  }
})();
