/* Elgin Brake & Clutch — concept demo. All interactions are client-side; nothing is submitted. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Mobile nav ---------- */
  var menuBtn = $("#menuBtn"), nav = $("#nav");
  function closeMenu() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu"); }
  menuBtn.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 900) closeMenu(); });

  /* ---------- Open / closed badge (America/Chicago) ---------- */
  var HOURS = { 0: null, 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [8, 14] };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function chicagoNow() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: SHORT.indexOf(o.weekday), mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function fmtHour(h) { var ap = h >= 12 ? "PM" : "AM"; var x = h % 12 || 12; return x + " " + ap; }
  function fmtMins(m) { var h = Math.floor(m / 60), mm = m % 60; var ap = h >= 12 ? "PM" : "AM"; return (h % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + " " + ap; }
  function hoursLabel(d) { var h = HOURS[d]; return h ? fmtHour(h[0]).replace(" AM", "") + " AM–" + fmtHour(h[1]).replace(" PM", "") + " PM" : "Closed"; }
  function status() {
    var n = chicagoNow(), h = HOURS[n.day];
    if (h && n.mins >= h[0] * 60 && n.mins < h[1] * 60) {
      var left = h[1] * 60 - n.mins;
      return { state: left <= 60 ? "soon" : "open", text: left <= 60 ? "Open · closes " + fmtHour(h[1]) : "Open now · until " + fmtHour(h[1]), long: "Open now · closes at " + fmtHour(h[1]) + " CT", day: n.day };
    }
    if (h && n.mins < h[0] * 60) return { state: "closed", text: "Closed · opens " + fmtHour(h[0]), long: "Closed now · opens today at " + fmtHour(h[0]) + " CT", day: n.day };
    var d = (n.day + 1) % 7, k = 1;
    while (!HOURS[d] && k < 7) { d = (d + 1) % 7; k++; }
    var when = k === 1 ? "tomorrow" : DAYS[d];
    return { state: "closed", text: "Closed · opens " + (k === 1 ? "tomorrow" : SHORT[d]) + " " + fmtHour(HOURS[d][0]), long: "Closed now · opens " + when + " at " + fmtHour(HOURS[d][0]) + " CT", day: n.day };
  }
  function renderStatus() {
    var s = status();
    ["#statusPill", "#statusPill2"].forEach(function (id) { var el = $(id); if (!el) return; el.dataset.state = s.state; $(".status-txt", el).textContent = s.text; });
    $("#heroToday").textContent = SHORT[s.day] + " · " + hoursLabel(s.day);
    $("#heroState").textContent = s.long;
    $("#visitState").textContent = s.long;
    $$("#hoursTable tr").forEach(function (tr) { tr.classList.toggle("is-today", parseInt(tr.dataset.d, 10) === s.day); });
  }
  try { renderStatus(); setInterval(renderStatus, 60000); } catch (e) { $("#heroState").textContent = "See hours below"; }

  /* ---------- Service tabs ---------- */
  var tabs = $$('.tabs [role="tab"]');
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      $("#" + x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });

  /* ---------- Symptom checker ---------- */
  var DATA = {
    brakes: { label: "Brakes", prep: ["Note whether it happens when stopping, turning or going over bumps", "Mention any warning lights on the dash", "If the pedal feels low or soft, avoid driving and call first"], symptoms: [
      { id: "squeal", label: "Squealing when braking", level: "caution", checks: ["Brake pad thickness and wear indicators", "Glazing on pads or rotor surface", "Hardware, clips and shims"] },
      { id: "grind", label: "Grinding noise", level: "tow", checks: ["Pads worn down to the backing plate", "Rotor surface damage or scoring", "Caliper condition"] },
      { id: "soft", label: "Soft or spongy pedal", level: "tow", checks: ["Brake fluid level and leaks", "Air in the brake lines", "Master cylinder and hoses"] },
      { id: "floor", label: "Pedal sinks toward the floor", level: "tow", checks: ["Visible fluid leaks at lines, hoses and calipers", "Master cylinder", "Fluid level in the reservoir"] },
      { id: "shake", label: "Shaking or pulsing when stopping", level: "caution", checks: ["Rotor runout and thickness variation", "Wheel balance and tire condition", "Suspension and wheel bearings"] },
      { id: "pull", label: "Pulls to one side when braking", level: "caution", checks: ["Sticking caliper or collapsed hose", "Uneven pad wear side to side", "Tire pressure and alignment"] },
      { id: "light", label: "Brake warning light on", level: "caution", checks: ["Brake fluid level", "Parking brake switch", "ABS codes, if the ABS light is on"] }
    ]},
    clutch: { label: "Clutch", prep: ["Note where the pedal engages: near the floor, in the middle or near the top", "Say whether it happens from a stop or while shifting", "Mention any burning smell"], symptoms: [
      { id: "slip", label: "Engine revs, car doesn't speed up (slipping)", level: "caution", checks: ["Clutch disc wear", "Pressure plate clamping force", "Oil contamination on the disc"] },
      { id: "grind", label: "Grinding when shifting", level: "caution", checks: ["Clutch not fully disengaging", "Pedal free play and hydraulics", "Synchronizers in the transmission"] },
      { id: "soft", label: "Soft pedal or pedal to the floor", level: "tow", checks: ["Clutch fluid level and leaks", "Master and slave cylinder", "Release bearing and fork"] },
      { id: "hard", label: "Stiff or hard pedal", level: "caution", checks: ["Cable or linkage binding", "Pressure plate diaphragm springs", "Release mechanism"] },
      { id: "chatter", label: "Shudder or chatter pulling away", level: "caution", checks: ["Hot spots or warping on the flywheel", "Worn or contaminated disc", "Engine and transmission mounts"] },
      { id: "smell", label: "Burning smell", level: "caution", checks: ["Overheated clutch disc", "Riding the clutch or slipping", "Pressure plate condition"] },
      { id: "stick", label: "Pedal sticks or stays down", level: "tow", checks: ["Hydraulic master or slave cylinder", "Return spring and pedal linkage", "Release bearing"] }
    ]},
    transmission: { label: "Transmission", prep: ["Note if it's an automatic or manual", "Say which gears or speeds it happens in", "Check for fluid spots under where you park"], symptoms: [
      { id: "slip", label: "Slipping gear / engine flares", level: "tow", checks: ["Transmission fluid level and condition", "Diagnostic trouble codes", "Road test for shift behavior"] },
      { id: "delay", label: "Delay going into Drive or Reverse", level: "caution", checks: ["Fluid level", "Leaks at cooler lines and seals", "Transmission codes"] },
      { id: "harsh", label: "Harsh or jerky shifts", level: "caution", checks: ["Fluid condition", "Shift solenoids and codes", "Engine and transmission mounts"] },
      { id: "nogear", label: "Won't go into gear or stuck", level: "tow", checks: ["Linkage or shifter cable", "Fluid level", "Internal damage, if any"] },
      { id: "leak", label: "Fluid leak under the vehicle", level: "caution", checks: ["Pan gasket, seals and cooler lines", "Fluid level", "Fluid color"] },
      { id: "noise", label: "Whining, humming or clunking", level: "caution", checks: ["Fluid level and condition", "Road test to locate the noise", "Mounts, driveshaft and differential"] },
      { id: "burnt", label: "Burnt smell", level: "tow", checks: ["Overheated or burnt fluid", "Fluid level", "Signs of slipping"] }
    ]},
    general: { label: "General repair", prep: ["Write down any warning lights", "Note when it happens: cold start, highway speed, bumps", "Bring any recent repair paperwork"], symptoms: [
      { id: "cel", label: "Check-engine light on", level: "caution", checks: ["Diagnostic trouble codes", "Related sensors and wiring", "Road test to confirm"] },
      { id: "noise", label: "New noise, knock or rattle", level: "caution", checks: ["Where the noise comes from", "Loose heat shields or exhaust", "Suspension and engine mounts"] },
      { id: "vib", label: "Vibration at certain speeds", level: "caution", checks: ["Tire balance and condition", "Wheels and wheel bearings", "CV axles and driveshaft"] },
      { id: "steer", label: "Loose steering or pulling", level: "caution", checks: ["Tire pressure and wear", "Tie rods, ball joints and bushings", "Alignment"] },
      { id: "heat", label: "Engine overheating", level: "tow", checks: ["Coolant level and leaks", "Radiator, fans and thermostat", "Water pump"] },
      { id: "nostart", label: "Won't start", level: "tow", checks: ["Battery and terminals", "Starter and connections", "Fuel and spark"] },
      { id: "oil", label: "Oil or fluid warning light", level: "tow", checks: ["Oil level and pressure", "Visible leaks", "Warning light circuit"] }
    ]}
  };
  var LEVELS = {
    ok: { tag: "Likely OK to drive in", text: "Usually safe to drive to the shop, but have it checked soon." },
    caution: { tag: "Drive with caution", text: "Usually drivable for a short trip to the shop. Drive gently, leave extra stopping room, and call ahead if it gets worse." },
    tow: { tag: "Tow-in caution", text: "This can affect stopping or leave you stranded. Avoid driving if you can and call the shop about getting it there safely, or arrange a tow." }
  };
  var form = $("#symForm"), symStep = $("#symStep"), symGrid = $("#symGrid");
  var current = null;

  function renderSymptoms(sys) {
    symGrid.innerHTML = "";
    DATA[sys].symptoms.forEach(function (s) {
      var lab = document.createElement("label"); lab.className = "sym";
      var inp = document.createElement("input"); inp.type = "checkbox"; inp.name = "symptom"; inp.value = s.id;
      var sp = document.createElement("span"); sp.textContent = s.label;
      lab.appendChild(inp); lab.appendChild(sp); symGrid.appendChild(lab);
    });
    symStep.disabled = false;
  }
  function chosen() { return $$('input[name="symptom"]:checked', symGrid).map(function (i) { return i.value; }); }
  function clean(v) { return (v || "").replace(/\s+/g, " ").trim(); }

  function update() {
    var picked = current ? chosen() : [];
    var empty = $("#roEmpty"), result = $("#roResult");
    if (!current || !picked.length) { empty.hidden = false; result.hidden = true; return; }
    empty.hidden = true; result.hidden = false;
    var sys = DATA[current];
    var syms = sys.symptoms.filter(function (s) { return picked.indexOf(s.id) > -1; });
    var level = syms.some(function (s) { return s.level === "tow"; }) ? "tow" : "caution";
    var box = $("#safetyBox"); box.dataset.level = level;
    $("#safetyTag").textContent = LEVELS[level].tag;
    $("#safetyText").textContent = LEVELS[level].text;
    var checks = [];
    syms.forEach(function (s) { s.checks.forEach(function (c) { if (checks.indexOf(c) < 0) checks.push(c); }); });
    $("#roChecks").innerHTML = checks.slice(0, 7).map(function (c) { var li = document.createElement("li"); li.textContent = c; return li.outerHTML; }).join("");
    $("#roPrep").innerHTML = sys.prep.map(function (c) { var li = document.createElement("li"); li.textContent = c; return li.outerHTML; }).join("");
    var veh = [clean($("#vehYear").value), clean($("#vehMake").value), clean($("#vehModel").value)].filter(Boolean).join(" ");
    var tr = $("#vehTrans").value, notes = clean($("#vehNotes").value);
    var lines = ["ELGIN BRAKE & CLUTCH — DROP-OFF NOTES", "System: " + sys.label];
    lines.push("Vehicle: " + (veh || "Not given") + (tr ? " (" + tr + ")" : ""));
    lines.push("Symptoms:");
    syms.forEach(function (s) { lines.push("  - " + s.label); });
    if (notes) lines.push("Notes: " + notes);
    lines.push("Safety note: " + LEVELS[level].tag);
    lines.push("Shop: (512) 417-7371 · 176 Ella Ln, Elgin, TX");
    $("#summaryText").textContent = lines.join("\n");
  }

  $$('input[name="system"]').forEach(function (r) {
    r.addEventListener("change", function () { current = r.value; renderSymptoms(current); update(); });
  });
  symGrid.addEventListener("change", update);
  ["#vehYear", "#vehMake", "#vehModel", "#vehTrans", "#vehNotes"].forEach(function (s) { $(s).addEventListener("input", update); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  function selectSystem(sys) {
    var r = $('input[name="system"][value="' + sys + '"]');
    if (!r) return;
    r.checked = true; current = sys; renderSymptoms(sys); update();
  }
  $$("[data-preset]").forEach(function (a) { a.addEventListener("click", function () { selectSystem(a.dataset.preset); }); });

  $("#resetBtn").addEventListener("click", function () {
    form.reset(); current = null; symGrid.innerHTML = '<p class="sym-empty">Choose a system in Step 1 to see symptoms.</p>'; symStep.disabled = true; update();
    toast("Cleared");
    var first = $('input[name="system"]'); if (first) first.focus();
  });

  var toastEl = $("#toast"), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2400); }

  $("#copyBtn").addEventListener("click", function () {
    var text = $("#summaryText").textContent;
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); toast(ok ? "Summary copied" : "Select the summary text to copy it");
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast("Summary copied"); }, fallback);
    else fallback();
  });

  /* ---------- FAQ accordion ---------- */
  $$(".fq button").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      $("#" + b.getAttribute("aria-controls")).hidden = open;
    });
  });
})();
