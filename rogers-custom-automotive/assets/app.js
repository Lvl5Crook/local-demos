(function () {
  const detailPrompts = {
    "Auto Repair & Diagnostics": {
      label: "3. What are you noticing?",
      placeholder: "Example: Check engine light, rough idle, or brake noise",
    },
    "New Tires (All Major Brands)": {
      label: "3. Tire size or how many tires?",
      placeholder: "Example: 4 tires, 265/70R17 (or check at shop)",
    },
    "Wheel Alignment": {
      label: "3. Steering or tire wear notes",
      placeholder: "Example: Pulling to the right after new tires",
    },
    "Body Shop / Auto Body": {
      label: "3. Area of body damage",
      placeholder: "Example: Rear bumper dent or driver-side fender",
    },
    "Interstate Battery": {
      label: "3. Battery symptoms",
      placeholder: "Example: Slow cranking in the morning, need battery test",
    },
    "24-Hour Road Service": {
      label: "3. Current location / highway",
      placeholder: "Example: Hwy 71 near Smithville exit, flat tire",
    },
  };

  const state = {
    cat: "Auto Repair & Diagnostics",
    vehicle: "",
    detail: "",
    day: "Monday",
    time: "8:00 AM Morning Drop-Off",
    name: "",
    phone: "",
    reply: "Phone Callback",
  };

  const summaryEl = document.getElementById("r-summary");
  const emailBtn = document.getElementById("r-email-btn");
  const copyBtn = document.getElementById("r-copy-btn");
  const detailLabel = document.getElementById("r-detail-label");
  const detailInput = document.getElementById("r-detail");

  const vehicleEl = document.getElementById("r-vehicle");
  const dayEl = document.getElementById("r-day");
  const timeEl = document.getElementById("r-time");
  const nameEl = document.getElementById("r-name");
  const phoneEl = document.getElementById("r-phone");
  const replyEl = document.getElementById("r-reply");

  function buildSummary() {
    return [
      "Service: " + state.cat,
      "Vehicle: " + (state.vehicle.trim() || "Not entered yet"),
      "Details: " + (state.detail.trim() || "General checkup / quote"),
      "Preferred Window: " + state.day + ", " + state.time,
      "Contact: " + (state.name.trim() || "Not entered") + (state.phone.trim() ? " | " + state.phone.trim() : "") + " (Prefer " + state.reply + ")",
    ].join("\n");
  }

  function render() {
    const text = buildSummary();
    if (summaryEl) summaryEl.textContent = text;
    if (emailBtn) {
      const subject = "Appointment Request: " + state.cat + " (" + state.day + ")";
      emailBtn.setAttribute(
        "href",
        "mailto:rogerscustomautomotive@yahoo.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text)
      );
    }
  }

  const cats = document.getElementById("rogers-cats");
  if (cats) {
    cats.addEventListener("click", function (ev) {
      const btn = ev.target.closest(".cat-btn");
      if (!btn) return;
      cats.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      const cat = btn.getAttribute("data-cat") || state.cat;
      state.cat = cat;
      const cfg = detailPrompts[cat];
      if (cfg && detailLabel && detailInput) {
        detailLabel.textContent = cfg.label;
        detailInput.setAttribute("placeholder", cfg.placeholder);
      }
      render();
    });
  }

  if (vehicleEl) vehicleEl.addEventListener("input", function () { state.vehicle = vehicleEl.value; render(); });
  if (detailInput) detailInput.addEventListener("input", function () { state.detail = detailInput.value; render(); });
  if (dayEl) dayEl.addEventListener("change", function () { state.day = dayEl.value; render(); });
  if (timeEl) timeEl.addEventListener("change", function () { state.time = timeEl.value; render(); });
  if (nameEl) nameEl.addEventListener("input", function () { state.name = nameEl.value; render(); });
  if (phoneEl) phoneEl.addEventListener("input", function () { state.phone = phoneEl.value; render(); });
  if (replyEl) replyEl.addEventListener("change", function () { state.reply = replyEl.value; render(); });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const text = buildSummary();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () { copyBtn.textContent = "Copy Appointment Details"; }, 2000);
        }).catch(function () {
          copyBtn.textContent = "Copied!";
        });
      } else {
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy Appointment Details"; }, 2000);
      }
    });
  }

  render();
})();
