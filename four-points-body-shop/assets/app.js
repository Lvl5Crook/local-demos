(() => {
  const burger = document.querySelector("[data-burger]");
  const drawer = document.querySelector("[data-drawer]");
  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      burger.setAttribute("aria-expanded", String(!open));
    });
    drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      drawer.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    }));
  }

  const stages = [
    {
      code: "BAY STAGE 01 / 04",
      title: "Honest walk-around & hidden-damage check",
      desc: "Before a wrench turns, we inspect both surface panels and underlying brackets, sensors, and clips so you get a clear picture of what needs repair versus replacement.",
      bullets: ["Line-by-line explanation in plain English", "Works with insurance claims or out-of-pocket repairs", "No surprise add-ons without calling you first"],
      img: "assets/img/bay.webp",
      cap: "Concept workshop visual — replaced with Four Points Body Shop’s own bay photos at launch."
    },
    {
      code: "BAY STAGE 02 / 04",
      title: "Structural alignment & clean metalwork",
      desc: "Body lines, hood gaps, and door shuts are brought back to factory specs so panels fit tight and latch smoothly without rattles or wind noise.",
      bullets: ["Precision dent pulling and panel replacement", "Factory gap alignment across doors, hood, and trunk", "Corrosion protection on bare metal before priming"],
      img: "assets/img/hero.webp",
      cap: "Concept workshop visual — replaced with Four Points Body Shop’s real repair photos at launch."
    },
    {
      code: "BAY STAGE 03 / 04",
      title: "Color-matched refinishing & clear-coat blend",
      desc: "We match your factory paint code and blend into adjacent panels so metallic flake and gloss look seamless in bright Texas sunlight.",
      bullets: ["Color verification before spraying", "Clean downdraft booth finish and baked cure", "Wet-sand and polish for mirror clarity"],
      img: "assets/img/booth.webp",
      cap: "Concept paint booth visual — replaced with Four Points Body Shop’s real booth photos at launch."
    },
    {
      code: "BAY STAGE 04 / 04",
      title: "Final reassembly, sunlight check & key handoff",
      desc: "Trim, lights, and emblems go back on cleanly, followed by a thorough walk-around inspection in natural daylight before we call you for pickup.",
      bullets: ["Headlight, trim, and sensor fitment check", "Daylight paint-match verification", "Clean exterior wash ready for the road"],
      img: "assets/img/detail.webp",
      cap: "Concept detail visual — replaced with Four Points Body Shop’s real finished vehicles at launch."
    }
  ];

  document.querySelectorAll("[data-stage]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-stage"));
      const s = stages[idx];
      document.querySelectorAll("[data-stage]").forEach(b => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.getElementById("stageCode").textContent = s.code;
      document.getElementById("stageTitle").textContent = s.title;
      document.getElementById("stageDesc").textContent = s.desc;
      document.getElementById("stageImg").src = s.img;
      document.getElementById("stageCap").textContent = s.cap;
      document.getElementById("stageBullets").innerHTML = s.bullets.map(x => "<li>" + x + "</li>").join("");
    });
  });

  const preps = {
    bumper: {
      tag: "CHECKLIST · BUMPER / FENDER",
      items: [
        "Step back 6 feet and take one wide photo showing the whole corner of the vehicle.",
        "Take one close-up of the impact area and any gap between the bumper, hood, or headlight.",
        "Snap a photo of your VIN sticker inside the driver-side door jamb for exact paint code lookup."
      ]
    },
    paint: {
      tag: "CHECKLIST · PAINT / SCRATCH",
      items: [
        "Photograph the panel outdoors in open shade so metallic flake and clear-coat damage show clearly.",
        "Note whether your fingernail catches in the scratch (helps determine buff vs. repaint).",
        "Include the VIN door-jamb sticker so we can look up the factory paint formula."
      ]
    },
    insurance: {
      tag: "CHECKLIST · INSURANCE CLAIM",
      items: [
        "Have your claim number and insurance company name ready — you have the right to choose your own body shop in Texas.",
        "Snap wide + close-up photos of all damaged panels, plus the VIN sticker.",
        "Call (512) 332-9721 before dropping off so we can walk you through the estimate process."
      ]
    }
  };

  document.querySelectorAll("[data-prep]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-prep");
      document.querySelectorAll("[data-prep]").forEach(b => b.classList.toggle("is-active", b === btn));
      document.getElementById("prepTag").textContent = preps[k].tag;
      document.getElementById("prepList").innerHTML = preps[k].items.map(i => "<li>" + i + "</li>").join("");
    });
  });

  const form = document.querySelector("[data-est-form]");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = form.querySelector(".est-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "Concept demo preview: this form does not submit. On the live site, estimate requests go directly to fourpointsbodyshop@gmail.com. Call (512) 332-9721 directly.";
      }
    });
  }
})();
