(function () {
  const state = {
    service: "Custom Exhaust / Muffler",
    vehicle: "",
    window: "Morning Drop-Off (8:00 AM to 10:00 AM)",
    notes: "",
    name: "",
    phone: "",
  };

  const summaryEl = document.getElementById("nfs-summary");
  const emailBtn = document.getElementById("nfs-email-btn");
  const copyBtn = document.getElementById("nfs-copy-btn");

  const vehicleEl = document.getElementById("nfs-vehicle");
  const windowEl = document.getElementById("nfs-window");
  const notesEl = document.getElementById("nfs-notes");
  const nameEl = document.getElementById("nfs-name");
  const phoneEl = document.getElementById("nfs-phone");

  function buildTicket() {
    return [
      "Service: " + state.service,
      "Vehicle: " + (state.vehicle.trim() || "Not entered yet"),
      "Preferred Drop-Off: " + state.window,
      "Notes: " + (state.notes.trim() || "Requesting bay confirmation & written estimate before repair"),
      "Customer: " + (state.name.trim() || "Not entered") + (state.phone.trim() ? " | " + state.phone.trim() : ""),
    ].join("\n");
  }

  function update() {
    const text = buildTicket();
    if (summaryEl) summaryEl.textContent = text;
    if (emailBtn) {
      const subject = "Bay Drop-Off & Written Estimate Request: " + state.service;
      emailBtn.setAttribute(
        "href",
        "mailto:nfsbastrop@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text)
      );
    }
  }

  const pills = document.getElementById("nfs-service-pills");
  if (pills) {
    pills.addEventListener("click", function (ev) {
      const btn = ev.target.closest(".s-pill");
      if (!btn) return;
      pills.querySelectorAll(".s-pill").forEach(function (b) { b.classList.remove("is-selected"); });
      btn.classList.add("is-selected");
      state.service = btn.getAttribute("data-service") || state.service;
      update();
    });
  }

  if (vehicleEl) vehicleEl.addEventListener("input", function () { state.vehicle = vehicleEl.value; update(); });
  if (windowEl) windowEl.addEventListener("change", function () { state.window = windowEl.value; update(); });
  if (notesEl) notesEl.addEventListener("input", function () { state.notes = notesEl.value; update(); });
  if (nameEl) nameEl.addEventListener("input", function () { state.name = nameEl.value; update(); });
  if (phoneEl) phoneEl.addEventListener("input", function () { state.phone = phoneEl.value; update(); });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const text = buildTicket();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () { copyBtn.textContent = "Copy Ticket"; }, 2000);
        }).catch(function () {
          copyBtn.textContent = "Copied!";
        });
      } else {
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy Ticket"; }, 2000);
      }
    });
  }

  update();
})();
