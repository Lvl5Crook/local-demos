(function () {
  const state = {
    issue: "Flatbed Tow",
    area: "Hwy 71",
    landmark: "",
    vehicle: "Sedan / Coupe",
  };

  const summaryEl = document.getElementById("dispatch-summary");
  const smsBtn = document.getElementById("sms-dispatch-btn");
  const copyBtn = document.getElementById("copy-dispatch-btn");
  const landmarkInput = document.getElementById("landmark-input");
  const vehicleSelect = document.getElementById("vehicle-select");

  function buildMessage() {
    const spot = state.landmark.trim()
      ? state.area + " (" + state.landmark.trim() + ")"
      : state.area;
    return "Freedom Towing Dispatch Request: Need " + state.issue + " near " + spot + ". Vehicle: " + state.vehicle + ".";
  }

  function render() {
    const msg = buildMessage();
    if (summaryEl) summaryEl.textContent = msg;
    if (smsBtn) {
      smsBtn.setAttribute("href", "sms:+15128182155?&body=" + encodeURIComponent(msg));
    }
  }

  document.querySelectorAll(".chip-grid").forEach(function (group) {
    const key = group.getAttribute("data-group");
    group.addEventListener("click", function (ev) {
      const btn = ev.target.closest(".chip");
      if (!btn || !key) return;
      group.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      state[key] = btn.getAttribute("data-value") || state[key];
      render();
    });
  });

  if (landmarkInput) {
    landmarkInput.addEventListener("input", function () {
      state.landmark = landmarkInput.value;
      render();
    });
  }

  if (vehicleSelect) {
    vehicleSelect.addEventListener("change", function () {
      state.vehicle = vehicleSelect.value;
      render();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const text = buildMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () { copyBtn.textContent = "Copy Readout"; }, 2000);
        }).catch(function () {
          copyBtn.textContent = "Ready to Call";
        });
      } else {
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy Readout"; }, 2000);
      }
    });
  }

  render();
})();
