(function () {
  var state = { issue: "Brake Service" };
  var issueBtns = document.querySelectorAll("#issueGroup .issue-btn");
  var vehInput = document.getElementById("hcVehicle");
  var locInput = document.getElementById("hcLocation");
  var noteInput = document.getElementById("hcNotes");
  var smsPreview = document.getElementById("smsPreview");
  var smsBtn = document.getElementById("hcSmsBtn");
  var mailBtn = document.getElementById("hcMailBtn");
  var copyBtn = document.getElementById("hcCopyBtn");

  function renderSms() {
    var veh = (vehInput.value || "").trim() || "(add year/make/model)";
    var loc = (locInput.value || "").trim() || "Bastrop area";
    var note = (noteInput.value || "").trim();
    var lines = [
      "Hi Adam, can I schedule a House Call Mobile Mechanic visit?",
      "Issue: " + state.issue,
      "Vehicle: " + veh,
      "Location: " + loc
    ];
    if (note) lines.push("Symptoms: " + note);
    var msg = lines.join("\n");
    smsPreview.textContent = msg;
    smsBtn.href = "sms:+15129342233?&body=" + encodeURIComponent(msg);
    mailBtn.href = "mailto:Housecallmobilemechanic@gmail.com?subject=" + encodeURIComponent("House Call Request: " + state.issue) + "&body=" + encodeURIComponent(msg);
  }

  issueBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      issueBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.issue = btn.getAttribute("data-issue");
      renderSms();
    });
  });

  vehInput.addEventListener("input", renderSms);
  locInput.addEventListener("input", renderSms);
  noteInput.addEventListener("input", renderSms);

  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(smsPreview.textContent).then(function () {
        copyBtn.textContent = "Copied";
        setTimeout(function () { copyBtn.textContent = "Copy Text"; }, 1800);
      });
    }
  });

  renderSms();
})();
