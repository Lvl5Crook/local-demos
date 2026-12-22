(function () {
  // Live shop hours in America/Chicago
  function updateHours() {
    var pill = document.getElementById("shopStatus");
    var txt = document.getElementById("shopStatusText");
    if (!pill || !txt) return;
    try {
      var now = new Date();
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        weekday: "short",
        hour: "numeric",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);
      var day = "";
      var h = 0;
      var m = 0;
      parts.forEach(function (p) {
        if (p.type === "weekday") day = p.value;
        if (p.type === "hour") h = parseInt(p.value, 10);
        if (p.type === "minute") m = parseInt(p.value, 10);
      });
      var mins = h * 60 + m;
      var isOpen = false;
      if (day === "Sat") {
        isOpen = mins >= 9 * 60 && mins < 14 * 60;
      } else if (day !== "Sun") {
        isOpen = mins >= 8 * 60 + 30 && mins < 18 * 60;
      }
      pill.setAttribute("data-open", isOpen ? "true" : "false");
      txt.textContent = isOpen ? "Open Now (CT)" : "Mon-Fri 8:30-6 · Sat 9-2";
    } catch (e) {
      txt.textContent = "Mon-Fri 8:30-6 · Sat 9-2";
    }
  }
  updateHours();

  // Estimate Request Builder
  var state = {
    bodyType: "Pickup / Truck",
    zones: ["Front Bumper / Grille"],
    claim: "Insurance claim (have claim or carrier)"
  };

  var bodyBtns = document.querySelectorAll("#bodyTypeGroup .spec-chip");
  var zoneBtns = document.querySelectorAll("#zoneGroup .zone-btn");
  var claimBtns = document.querySelectorAll("#claimGroup .spec-chip");
  var vehicleInput = document.getElementById("vehicleInput");
  var driveSelect = document.getElementById("driveSelect");
  var claimNote = document.getElementById("claimNote");
  var estSummary = document.getElementById("estSummary");
  var estMailBtn = document.getElementById("estMailBtn");
  var estCopyBtn = document.getElementById("estCopyBtn");

  function renderEstimate() {
    var veh = (vehicleInput.value || "").trim() || state.bodyType;
    var zones = state.zones.length ? state.zones.join(", ") : "General collision inspection";
    var note = (claimNote.value || "").trim();
    var lines = [
      "ESTIMATE REQUEST - FOUR POINTS BODY SHOP LLC",
      "Vehicle: " + veh + " (" + state.bodyType + ")",
      "Status: " + driveSelect.value,
      "Damage / Services: " + zones,
      "Payment Path: " + state.claim
    ];
    if (note) lines.push("Notes: " + note);
    lines.push("Shop: 213 Still Forest Dr A, Cedar Creek, TX 78612");
    var txt = lines.join("\n");
    estSummary.textContent = txt;
    estMailBtn.href = "mailto:fourpointsbodyshop@gmail.com?subject=" + encodeURIComponent("Collision Estimate Request: " + veh) + "&body=" + encodeURIComponent(txt + "\n\n(Attach vehicle damage photos if available.)");
  }

  bodyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      bodyBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.bodyType = btn.getAttribute("data-val");
      renderEstimate();
    });
  });

  zoneBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var active = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", active ? "false" : "true");
      var z = btn.getAttribute("data-zone");
      if (active) {
        state.zones = state.zones.filter(function (item) { return item !== z; });
      } else {
        state.zones.push(z);
      }
      renderEstimate();
    });
  });

  claimBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      claimBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.claim = btn.getAttribute("data-claim");
      renderEstimate();
    });
  });

  vehicleInput.addEventListener("input", renderEstimate);
  driveSelect.addEventListener("change", renderEstimate);
  claimNote.addEventListener("input", renderEstimate);

  estCopyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(estSummary.textContent).then(function () {
        estCopyBtn.textContent = "Copied";
        setTimeout(function () { estCopyBtn.textContent = "Copy Sheet"; }, 1800);
      });
    }
  });

  // Before / After Slider
  var range = document.getElementById("baRange");
  var beforeWrap = document.getElementById("baBeforeWrap");
  var divider = document.getElementById("baDivider");
  if (range && beforeWrap && divider) {
    function syncSlider() {
      var v = parseInt(range.value, 10);
      beforeWrap.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
      divider.style.left = v + "%";
    }
    range.addEventListener("input", syncSlider);
    syncSlider();
  }

  renderEstimate();
})();
