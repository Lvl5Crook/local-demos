(function () {
  var state = {
    style: "Wood Privacy Fence",
    lot: "Standard Backyard",
    haul: "Replace old fence (haul-off needed)",
    area: "Cedar Creek",
    note: ""
  };

  var styleBtns = document.querySelectorAll("#styleGroup .style-btn");
  var lotBtns = document.querySelectorAll("#lotGroup .chip");
  var haulBtns = document.querySelectorAll("#haulGroup .chip");
  var areaInput = document.getElementById("areaInput");
  var noteInput = document.getElementById("noteInput");
  var previewImg = document.getElementById("previewImg");
  var previewTag = document.getElementById("previewTag");
  var previewCap = document.getElementById("previewCap");
  var quoteMessage = document.getElementById("quoteMessage");
  var smsLink = document.getElementById("smsLink");
  var mailLink = document.getElementById("mailLink");
  var copyBtn = document.getElementById("copyBtn");

  function render() {
    var area = (areaInput.value || "").trim() || "Cedar Creek area";
    var note = (noteInput.value || "").trim();
    var lines = [
      "Hi David, I would like a free quote from Lauderdale Custom Fence.",
      "Style: " + state.style,
      "Scope: " + state.lot,
      "Old fence: " + state.haul,
      "Location: " + area
    ];
    if (note) lines.push("Notes: " + note);
    var msg = lines.join("\n");
    quoteMessage.textContent = msg;
    smsLink.href = "sms:+15124482197?&body=" + encodeURIComponent(msg);
    mailLink.href = "mailto:Lcfdavid8@gmail.com?subject=" + encodeURIComponent("Free Fence Quote Request: " + state.style) + "&body=" + encodeURIComponent(msg);
  }

  styleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      styleBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.style = btn.getAttribute("data-style");
      previewImg.src = btn.getAttribute("data-img");
      previewTag.textContent = state.style;
      previewCap.textContent = btn.getAttribute("data-cap");
      render();
    });
  });

  lotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      lotBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.lot = btn.getAttribute("data-lot");
      render();
    });
  });

  haulBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      haulBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.haul = btn.getAttribute("data-haul");
      render();
    });
  });

  areaInput.addEventListener("input", render);
  noteInput.addEventListener("input", render);

  copyBtn.addEventListener("click", function () {
    var text = quoteMessage.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.textContent = "Copied";
        setTimeout(function () { copyBtn.textContent = "Copy Note"; }, 1800);
      });
    }
  });

  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("#workGrid .work-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function (c) {
        if (f === "all" || c.getAttribute("data-cat") === f) {
          c.classList.remove("hidden");
        } else {
          c.classList.add("hidden");
        }
      });
    });
  });

  render();
})();
