(() => {
  const btn = document.querySelector("[data-hc-menu]");
  const drawer = document.querySelector("[data-hc-drawer]");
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

  const data = {
    battery: {
      mode: "MOBILE HOUSE CALL",
      code: "DISPATCH TYPE · ON-SITE",
      title: "Testing & replacement right in your driveway or parking spot",
      desc: "No tow truck needed. We bring battery load testers, charging-system diagnostics, starters, and alternators directly to where your vehicle sits.",
      tip: "Year, make, model, engine size (if known), and whether the dash lights turn on when you turn the key."
    },
    brakes: {
      mode: "MOBILE HOUSE CALL",
      code: "DISPATCH TYPE · ON-SITE",
      title: "Pads, rotors & brake inspections done at your home",
      desc: "Squealing, grinding, or pulsing pedal? Most front and rear brake services can be completed cleanly right in your driveway.",
      tip: "Year, make, model, and whether the noise is coming from the front, rear, or while braking at highway speed."
    },
    diag: {
      mode: "MOBILE HOUSE CALL",
      code: "DISPATCH TYPE · ON-SITE DIAGNOSTICS",
      title: "Real troubleshooting — not just guessing from a parts-store code",
      desc: "We bring professional scan tools and test live sensor data, misfires, fuel trim, and electrical faults so you fix the real problem the first time.",
      tip: "Tell us if the light is steady or flashing, and whether the vehicle is running rough or stalling."
    },
    ac: {
      mode: "MOBILE OR SHOP BAY",
      code: "DISPATCH TYPE · DEPENDS ON REPAIR",
      title: "A/C checks, belts, thermostats & cooling leaks",
      desc: "Many belts, hoses, fans, and cooling components can be serviced on-site, while full A/C evacuation and recharge is scheduled in the shop.",
      tip: "Let us know if the air blows warm at idle, or if the temperature gauge is climbing."
    },
    heavy: {
      mode: "REPAIR SHOP BAY",
      code: "DISPATCH TYPE · LIFT REQUIRED",
      title: "Scheduled at our shop for heavy mechanical & under-car work",
      desc: "Major suspension work, transmissions, exhaust, and lift-required repairs go into our shop bay with the same honest communication.",
      tip: "Call (512) 934-2233 and we’ll talk through symptoms, timing, and whether it’s safe to drive in."
    }
  };

  document.querySelectorAll("[data-sym]").forEach(b => {
    b.addEventListener("click", () => {
      const k = b.getAttribute("data-sym");
      document.querySelectorAll("[data-sym]").forEach(x => {
        const active = x === b;
        x.classList.toggle("is-active", active);
        x.setAttribute("aria-selected", String(active));
      });
      document.getElementById("triMode").textContent = data[k].mode;
      document.getElementById("triCode").textContent = data[k].code;
      document.getElementById("triTitle").textContent = data[k].title;
      document.getElementById("triDesc").textContent = data[k].desc;
      document.getElementById("triTip").textContent = data[k].tip;
    });
  });

  const form = document.querySelector("[data-hc-form]");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = form.querySelector(".df-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "Concept demo preview: this form does not submit. Call House Call Mobile Mechanic directly at (512) 934-2233 or email Housecallmobilemechanic@gmail.com.";
      }
    });
  }
})();
