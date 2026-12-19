(() => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      toggle.setAttribute("aria-expanded", String(!open));
    });
    mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      mobileNav.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach(b => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-panel]").forEach(p => {
        const show = p.getAttribute("data-panel") === key;
        p.hidden = !show;
        p.classList.toggle("is-active", show);
      });
    });
  });

  const range = document.getElementById("guestRange");
  const guestVal = document.getElementById("guestVal");
  const outBrisket = document.getElementById("outBrisket");
  const outRibs = document.getElementById("outRibs");
  const outSausage = document.getElementById("outSausage");
  const outSides = document.getElementById("outSides");
  const spreadMode = document.getElementById("spreadMode");
  let appetite = "regular";
  const mult = { light: 0.35, regular: 0.5, hungry: 0.68 };
  const labels = {
    light: "Light Lunch · ~⅓ lb meat / guest",
    regular: "Standard · ~½ lb meat / guest",
    hungry: "Hungry Crowd · ~⅔ lb meat / guest",
  };

  function updateSpread() {
    if (!range) return;
    const g = Number(range.value);
    const m = mult[appetite];
    guestVal.textContent = g + " guests";
    spreadMode.textContent = labels[appetite];
    const totalMeatLbs = g * m;
    const brisket = Math.max(3, Math.round(totalMeatLbs * 0.55));
    const ribs = Math.max(2, Math.round((g * m) / 4));
    const sausage = Math.max(6, Math.round((g * m) * 1.1));
    const sides = Math.max(2, Math.ceil(g / 7));
    outBrisket.textContent = brisket + " lbs";
    outRibs.textContent = ribs + " racks";
    outSausage.textContent = sausage + " links";
    outSides.textContent = sides + " quarts";
  }

  if (range) {
    range.addEventListener("input", updateSpread);
    document.querySelectorAll("[data-appetite]").forEach(btn => {
      btn.addEventListener("click", () => {
        appetite = btn.getAttribute("data-appetite");
        document.querySelectorAll("[data-appetite]").forEach(b => b.classList.toggle("is-active", b === btn));
        updateSpread();
      });
    });
    updateSpread();
  }

  const form = document.querySelector("[data-demo-form]");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fb = form.querySelector(".form-feedback");
      if (fb) {
        fb.hidden = false;
        fb.textContent = "Concept demo preview: this form does not submit. On the live site, catering requests go straight to Steadfast Barbecue’s inbox. Call (512) 409-3335 directly.";
      }
    });
  }
})();
