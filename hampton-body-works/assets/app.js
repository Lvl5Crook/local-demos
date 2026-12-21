/* Hampton Body Works - Client-side interactivity */
(function () {
  "use strict";

  // 1. Live Central Time shop status (Mon-Fri 8:00 AM - 6:00 PM)
  function updateHoursStatus() {
    var pill = document.getElementById("liveHours");
    var txt = document.getElementById("liveHoursTxt");
    var list = document.getElementById("hoursList");
    var now = new Date();
    var fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false
    });
    var parts = {};
    fmt.formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
    var day = parts.weekday || "Mon";
    var hour = parseInt(parts.hour || "12", 10);
    var min = parseInt(parts.minute || "0", 10);
    var mins = hour * 60 + min;
    var weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    var isWeekday = weekdays.indexOf(day) !== -1;
    var isOpen = isWeekday && mins >= 8 * 60 && mins < 18 * 60;

    if (pill && txt) {
      pill.setAttribute("data-open", isOpen ? "true" : "false");
      if (isOpen) {
        txt.textContent = "Open until 6 PM CT";
      } else if (isWeekday && mins < 8 * 60) {
        txt.textContent = "Opens 8 AM CT";
      } else {
        txt.textContent = "Mon-Fri 8-6 CT";
      }
    }

    if (list) {
      var rows = list.querySelectorAll("li[data-day]");
      rows.forEach(function (li) {
        if (li.getAttribute("data-day") === day) {
          li.classList.add("is-today");
          var label = li.querySelector(".day-name");
          if (label && !label.querySelector(".today-pill")) {
            var badge = document.createElement("span");
            badge.className = "today-pill";
            badge.textContent = "Today";
            label.appendChild(badge);
          }
        }
      });
    }
  }

  // 2. Signature Feature: Hwy 95 Shop Work Order Ticket Builder
  var ticketState = {
    vehicleType: "Pickup / Truck",
    origin: "Domestic",
    service: "Body & Paint Repair",
    zones: ["Front Bumper / Grille"],
    drivable: "Drivable",
    vehicleInfo: "",
    ticketNum: "WO-95-" + String(1040 + (new Date().getDate() * 7))
  };

  function renderTicket() {
    var elId = document.getElementById("ticketId");
    var elVeh = document.getElementById("tVehicle");
    var elSvc = document.getElementById("tService");
    var elZones = document.getElementById("tZones");
    var elDrive = document.getElementById("tDrivable");
    var elTips = document.getElementById("tTips");
    var elMail = document.getElementById("tMailBtn");

    if (elId) elId.textContent = ticketState.ticketNum;
    var vehLabel = ticketState.vehicleInfo.trim()
      ? ticketState.vehicleInfo.trim() + " (" + ticketState.origin + ")"
      : ticketState.origin + " " + ticketState.vehicleType;
    if (elVeh) elVeh.textContent = vehLabel;
    if (elSvc) elSvc.textContent = ticketState.service;
    var zoneText = ticketState.zones.length ? ticketState.zones.join(", ") : "Walk-around check at shop";
    if (elZones) elZones.textContent = zoneText;
    if (elDrive) elDrive.textContent = ticketState.drivable;

    // Dynamic tailored photo / visit prep checklist
    var tips = [];
    if (ticketState.service === "Auto Glass Replacement") {
      tips.push("Snap one straight-on photo of the cracked glass plus the VIN tag on the driver dash or door jamb.");
      tips.push("Note whether your windshield has a rain sensor or camera behind the rearview mirror.");
    } else if (ticketState.service === "Insurance Claim") {
      tips.push("Have your claim number and insurance carrier name handy when you call or stop by Hwy 95.");
      tips.push("Take 4 corner walk-around photos plus 2 close-ups of the hit area in daylight.");
    } else if (ticketState.service === "Frame & Collision") {
      tips.push("Take wide photos showing panel gaps around doors, hood, or tailgate next to the impact.");
      tips.push("Let the shop know if any warning lights are on or if the wheel rubs when turning.");
    } else {
      tips.push("Take 2 wide shots of the side or corner affected, plus 1 close-up showing paint or dent depth.");
      tips.push("Snap the driver door-jamb sticker so the shop can pull the exact factory paint code.");
    }
    if (ticketState.drivable === "Needs Tow") {
      tips.push("Call (512) 237-3683 before dispatching a tow truck so a bay or drop spot is ready.");
    } else {
      tips.push("Stop by 100 State Hwy 95 S, Mon - Fri between 8:00 AM and 6:00 PM, or email these details ahead.");
    }

    if (elTips) {
      elTips.innerHTML = "";
      tips.forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = t;
        elTips.appendChild(li);
      });
    }

    var bodyText = [
      "Hampton Body Works - Shop Work Order Request (" + ticketState.ticketNum + ")",
      "Vehicle: " + vehLabel,
      "Service Needed: " + ticketState.service,
      "Affected Area: " + zoneText,
      "Status: " + ticketState.drivable,
      "",
      "Hi Hampton Body Works, I would like to schedule a look / estimate for this vehicle. Please let me know a good time to stop by 100 State Hwy 95 S or send photos."
    ].join("\n");

    if (elMail) {
      var subj = encodeURIComponent("Estimate Request (" + ticketState.ticketNum + ") - " + ticketState.service);
      var body = encodeURIComponent(bodyText);
      elMail.setAttribute("href", "mailto:fhampton2@austin.rr.com?subject=" + subj + "&body=" + body);
    }

    return bodyText;
  }

  function initTicketBuilder() {
    var singleGroups = document.querySelectorAll("[data-single-group]");
    singleGroups.forEach(function (group) {
      var key = group.getAttribute("data-single-group");
      group.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-val]");
        if (!btn) return;
        group.querySelectorAll("button[data-val]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        ticketState[key] = btn.getAttribute("data-val");
        renderTicket();
      });
    });

    var multiGroup = document.querySelector("[data-multi-group='zones']");
    if (multiGroup) {
      multiGroup.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-val]");
        if (!btn) return;
        var val = btn.getAttribute("data-val");
        var isOn = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", isOn ? "false" : "true");
        if (isOn) {
          ticketState.zones = ticketState.zones.filter(function (z) { return z !== val; });
        } else {
          ticketState.zones.push(val);
        }
        renderTicket();
      });
    }

    var vehInput = document.getElementById("vehicleInput");
    if (vehInput) {
      vehInput.addEventListener("input", function () {
        ticketState.vehicleInfo = vehInput.value;
        renderTicket();
      });
    }

    var copyBtn = document.getElementById("tCopyBtn");
    var feedback = document.getElementById("copyFeedback");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = renderTicket();
        function showOk() {
          if (feedback) {
            feedback.textContent = "Work order copied. Ready to paste into a text or email.";
            setTimeout(function () { feedback.textContent = ""; }, 4000);
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(showOk).catch(function () {
            fallbackCopy(text);
            showOk();
          });
        } else {
          fallbackCopy(text);
          showOk();
        }
      });
    }

    renderTicket();
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  // 3. Enamel Paint-Chip Bay Deck Tabs
  var bayData = {
    paint: {
      code: "BAY 01 / ENAMEL & CLEARCOAT",
      title: "Body & Paint Repair",
      desc: "Dents, creased fenders, scuffed bumpers, and faded clearcoat repaired and blended on foreign and domestic vehicles so the repair disappears in Texas sun.",
      points: [
        "Panel straightening, filler shaping, and primer block-sanding",
        "Color-matched basecoat and clearcoat blending across adjacent panels",
        "Bumper, fender, door, hood, and bedside refinishing"
      ],
      img: "images/spray-booth.webp",
      alt: "Auto body painter spraying metallic basecoat onto a masked door panel inside a clean downdraft paint booth"
    },
    frame: {
      code: "BAY 02 / STRUCTURAL & COLLISION",
      title: "Frame & Collision Work",
      desc: "From parking-lot crunches to Hwy 95 and Hwy 71 highway wrecks, we pull frames straight, square up door and hood gaps, and put your vehicle back together right.",
      points: [
        "Frame and unibody straightening for foreign and domestic models",
        "Panel replacement, alignment, and gap verification",
        "Complete collision teardown and mechanical coordination"
      ],
      img: "images/frame-align.webp",
      alt: "Technician checking hood and fender panel gap alignment inside an independent collision shop"
    },
    glass: {
      code: "BAY 03 / WINDSHIELD & DOOR GLASS",
      title: "Auto Glass Replacement",
      desc: "Cracked windshield from Hwy 71 gravel or busted side glass after a collision? We replace auto glass cleanly alongside body work or as a standalone visit.",
      points: [
        "Windshield, door glass, quarter glass, and rear window replacement",
        "Clean weatherstrip sealing to stop wind noise and rain leaks",
        "Handled right in the Smithville shop without a second stop"
      ],
      img: "images/hero-bay.webp",
      alt: "Finished red pickup truck with clean glass and glossy paint sitting in the sunlit Smithville body shop bay"
    },
    insurance: {
      code: "BAY 04 / CLAIMS & ESTIMATES",
      title: "Insurance Claims Accepted",
      desc: "Dealing with an adjuster after a wreck is enough headache. Hampton Body Works accepts insurance claims and walks you through what your policy covers in plain English.",
      points: [
        "Insurance claims accepted on collision, body, paint, and glass jobs",
        "Clear written estimates before teardown and repair work starts",
        "You choose your own body shop in Texas, even if an insurer lists others"
      ],
      img: "images/fender-after.webp",
      alt: "Close-up of a silver pickup truck front fender restored to smooth factory-matched paint finish"
    }
  };

  function initBayTabs() {
    var tabs = document.querySelectorAll(".swatch-tab[data-bay]");
    var badge = document.getElementById("bayBadge");
    var title = document.getElementById("bayTitle");
    var desc = document.getElementById("bayDesc");
    var points = document.getElementById("bayPoints");
    var img = document.getElementById("bayImg");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-bay");
        var data = bayData[key];
        if (!data) return;

        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        if (badge) badge.textContent = data.code;
        if (title) title.textContent = data.title;
        if (desc) desc.textContent = data.desc;
        if (points) {
          points.innerHTML = "";
          data.points.forEach(function (pt) {
            var li = document.createElement("li");
            li.textContent = pt;
            points.appendChild(li);
          });
        }
        if (img) {
          img.src = data.img;
          img.alt = data.alt;
        }
      });
    });
  }

  // 4. Before / After Panel Refinish Slider
  function initBeforeAfter() {
    var range = document.getElementById("baRange");
    var stage = document.getElementById("baStage");
    if (!range || !stage) return;
    function sync() {
      stage.style.setProperty("--pos", range.value + "%");
    }
    range.addEventListener("input", sync);
    range.addEventListener("change", sync);
    sync();
  }

  // 5. Plain-Talk FAQ Accordion
  function initFaq() {
    var buttons = document.querySelectorAll(".faq-q");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var plus = btn.querySelector(".faq-plus");
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) panel.hidden = expanded;
        if (plus) plus.textContent = expanded ? "+" : "-";
      });
    });
  }

  function init() {
    updateHoursStatus();
    initTicketBuilder();
    initBayTabs();
    initBeforeAfter();
    initFaq();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
