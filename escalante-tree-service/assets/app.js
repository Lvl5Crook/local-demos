(() => {
  const PHONE = "5127438068";
  const EMAIL = "lescalante630@gmail.com";

  const SERVICES = [
    { id: "pruning", en: "Tree Pruning & Trimming", es: "Poda de Arboles", copyEn: "Lift low-hanging limbs over roofs, driveways, and sidewalks while keeping oaks healthy.", copyEs: "Levantamos ramas bajas sobre techos, entradas y banquetas cuidando la salud del arbol." },
    { id: "removal", en: "Tight-Space Tree Removal", es: "Tala en Espacios Reducidos", copyEn: "Careful sectional climbing and rigging for trees wedged between houses, roofs, and fences.", copyEs: "Corte por secciones con cuerdas para arboles pegados a casas, techos y cercas." },
    { id: "hauling", en: "Brush Hauling & Wood Chipping", es: "Trituracion y Retiro de Ramas", copyEn: "Cut branches go straight into our commercial chipper truck so nothing gets left piled in your yard.", copyEs: "Cada rama cortada pasa por nuestra maquina trituradora para dejar su patio completamente limpio." },
    { id: "grass", en: "Grass Installation", es: "Instalacion de Cesped", copyEn: "Fresh sod and grass installation to bring bare or worn Elgin yards back to life.", copyEs: "Instalacion de pasto fresco para renovar patios desgastados o sin cesped en Elgin." },
    { id: "lawn", en: "Lawn Service & Bush Trimming", es: "Servicio de Cesped y Arbustos", copyEn: "Clean mowing, edging, and neat bush shaping to keep residential and HOA yards sharp.", copyEs: "Corte limpio, orillado y poda de arbustos para mantener patios residenciales y HOA impecables." },
    { id: "cleanup", en: "Landscape Cleanup & Hauling", es: "Limpieza General de Patios", copyEn: "Full yard brush clearing, dead limb removal, and debris haul-off ready for inspection.", copyEs: "Limpieza completa de maleza, ramas secas y retiro de escombros en toda la propiedad." }
  ];

  const FLAGS = [
    { id: "house", en: "Near house or roof", es: "Cerca de casa o techo" },
    { id: "fence", en: "Close to fence", es: "Junto a la cerca" },
    { id: "hoa", en: "HOA neighborhood lot", es: "Vecindario con HOA" },
    { id: "lines", en: "Near utility lines", es: "Cerca de cables" },
    { id: "photos", en: "Have tree photos to attach", es: "Tengo fotos para enviar" }
  ];

  const I18N = {
    en: {
      skip: "Skip to main content",
      concept_prefix: "Free website concept built for Escalante Tree Service by",
      nav_services: "Services",
      nav_estimate: "Text Estimate",
      nav_trust: "Why Escalante",
      hero_badge: "ELGIN, TX · NEXTDOOR NEIGHBORHOOD FAVORITE 2024",
      hero_title: "TIGHT-SPACE TREE REMOVAL, PRUNING & CLEAN YARD HAULING.",
      hero_lead: "Over 10 years of experience taking down tough trees between houses and fences, pruning oaks, chipping and hauling every branch on site, and installing fresh grass across Elgin and Bastrop County.",
      cta_text: "Text for a Free Estimate",
      cta_call: "Call (512) 743-8068",
      m_google: "Google · 17 Reviews",
      m_nextdoor: "Nextdoor Favorite",
      m_years: "Elgin Tree & Lawn Crew",
      hero_photo_cap: "Real tight-clearance takedown between two neighborhood homes and a wood fence.",
      rig_cap: "High-limb rigging and controlled lowering near utility lines and roofs.",
      chip_tag: "FULL CLEANUP INCLUDED",
      chip_text: "Our commercial wood-chipper truck reduces cut branches right on site so your driveway, roof line, and lawn are left clean.",
      srv_tag: "TREE & YARD SERVICES",
      srv_heading: "FROM TIGHT REMOVALS TO FRESH SOD, DONE CLEANLY.",
      srv_intro: "Whether a dead tree is leaning over a fence or your yard needs pruning, brush hauling, or new grass installation, you deal directly with the crew doing the work.",
      est_tag: "FASTEST WAY TO GET A QUOTE · EN / ES",
      est_heading: "TEXT OR CALL FOR A FREE ESTIMATE.",
      est_sub: "Tap what you need done and note any tight clearance around your house, roof, or fence. We build a clean text message to (512) 743-8068 so you can attach a quick photo right from your phone.",
      step1: "1. What job do you need?",
      step2: "2. Tight clearance or yard details (optional)",
      step3_area: "3. Town or neighborhood",
      step3_notes: "Quick note (optional)",
      photo_tip: "Tip: Once your text app opens, attach 1 or 2 photos of the tree or yard for an even faster free estimate.",
      btn_sms: "Open Text Message (SMS)",
      btn_call: "Call (512) 743-8068",
      btn_email: "Email Quote",
      btn_copy: "Copy Text",
      rep_tag: "LOCAL REPUTATION IN ELGIN",
      rep_heading: "PROVEN WITH NEIGHBORS ACROSS ELGIN & BASTROP COUNTY.",
      p1_h: "Nextdoor Neighborhood Favorite 2024",
      p1_p: "Recommended by Elgin homeowners for showing up on time, protecting roofs and fences, and charging fair prices.",
      p2_h: "4.8 Stars Across 17 Google Reviews",
      p2_p: "Homeowners highlight careful work in tight residential spaces and a chipper truck that clears every last branch.",
      p3_h: "Over 10 Years of Tree & Yard Craft",
      p3_p: "From heavy pruning and removals to grass installation and bush trimming, one dependable crew handles the full yard.",
      foot_cta: "Text or call (512) 743-8068 for a free estimate on tree pruning, removal, brush hauling, or grass installation.",
      foot_area: "Serving Elgin, Bastrop County, Manor & East Austin · Free Estimates",
      placeholder: "Example: Tall oak limb over roof, back fence gate is 4 ft wide",
      copied: "Text copied! Paste into SMS or email to (512) 743-8068."
    },
    es: {
      skip: "Ir al contenido principal",
      concept_prefix: "Concepto web gratuito disenado para Escalante Tree Service por",
      nav_services: "Servicios",
      nav_estimate: "Presupuesto SMS",
      nav_trust: "Por Que Nosotros",
      hero_badge: "ELGIN, TX · FAVORITO DE VECINOS EN NEXTDOOR 2024",
      hero_title: "TALA EN ESPACIOS REDUCIDOS, PODA Y RETIRO TOTAL DE RAMAS.",
      hero_lead: "Mas de 10 anos de experiencia cortando arboles dificiles entre casas y cercas, podando robles, triturando cada rama en el lugar e instalando cesped nuevo en Elgin y el condado de Bastrop.",
      cta_text: "Texto para Presupuesto Gratis",
      cta_call: "Llamar (512) 743-8068",
      m_google: "Google · 17 Resenas",
      m_nextdoor: "Favorito Nextdoor",
      m_years: "Equipo en Elgin",
      hero_photo_cap: "Corte real en espacio reducido entre dos casas y una cerca de madera.",
      rig_cap: "Trabajo en altura con cuerdas y control cerca de techos y cables.",
      chip_tag: "LIMPIEZA TOTAL INCLUIDA",
      chip_text: "Nuestro camion con maquina trituradora reduce todas las ramas en el sitio para dejar limpia su entrada y patio.",
      srv_tag: "SERVICIOS DE ARBOLES Y PATIO",
      srv_heading: "DESDE TALAS DIFICILES HASTA CESPED NUEVO, TODO LIMPIO.",
      srv_intro: "Ya sea un arbol seco junto a su cerca, poda de ramas sobre el techo, retiro de maleza o instalacion de pasto, trata directo con el equipo que hace el trabajo.",
      est_tag: "LA FORMA MAS RAPIDA DE COTIZAR · EN / ES",
      est_heading: "ENVIE TEXTO O LLAME PARA UN PRESUPUESTO GRATIS.",
      est_sub: "Seleccione el trabajo que necesita y si esta cerca de casa, techo o cerca. Armamos su mensaje de texto al (512) 743-8068 listo para adjuntar una foto desde su telefono.",
      step1: "1. Que trabajo necesita?",
      step2: "2. Detalles de espacio o patio (opcional)",
      step3_area: "3. Ciudad o vecindario",
      step3_notes: "Nota rapida (opcional)",
      photo_tip: "Consejo: Al abrir sus mensajes, adjunte 1 o 2 fotos del arbol o patio para cotizar aun mas rapido.",
      btn_sms: "Abrir Mensaje de Texto (SMS)",
      btn_call: "Llamar (512) 743-8068",
      btn_email: "Enviar Correo",
      btn_copy: "Copiar Texto",
      rep_tag: "REPUTACION LOCAL EN ELGIN",
      rep_heading: "RECOMENDADOS POR VECINOS EN ELGIN Y BASTROP COUNTY.",
      p1_h: "Favorito del Vecindario en Nextdoor 2024",
      p1_p: "Recomendados por duenos de casa en Elgin por puntualidad, cuidado con techos y cercas, y precios justos.",
      p2_h: "4.8 Estrellas en 17 Resenas de Google",
      p2_p: "Los clientes destacan nuestro cuidado en espacios cerrados y la maquina trituradora que deja todo limpio.",
      p3_h: "Mas de 10 Anos de Experiencia",
      p3_p: "Desde poda y tala hasta instalacion de cesped y recorte de arbustos, un solo equipo confiable para todo su patio.",
      foot_cta: "Envie texto o llame al (512) 743-8068 para un presupuesto gratis en poda, tala, retiro de ramas o instalacion de cesped.",
      foot_area: "Sirviendo Elgin, Bastrop County, Manor y Este de Austin · Presupuestos Gratis",
      placeholder: "Ejemplo: Rama grande sobre el techo, porton trasero de 4 pies",
      copied: "Texto copiado. Listo para enviar al (512) 743-8068."
    }
  };

  let lang = "en";
  const pickedJobs = new Set(["removal", "hauling"]);
  const pickedFlags = new Set(["house", "photos"]);

  const serviceRows = document.getElementById("service-rows");
  const jobChips = document.getElementById("job-chips");
  const flagChips = document.getElementById("flag-chips");
  const areaEl = document.getElementById("esc-area");
  const notesEl = document.getElementById("esc-notes");
  const previewEl = document.getElementById("sms-preview");
  const smsLink = document.getElementById("esc-sms-link");
  const emailLink = document.getElementById("esc-email-link");
  const copyBtn = document.getElementById("esc-copy-btn");
  const copyMsg = document.getElementById("esc-copy-msg");
  const langBadge = document.getElementById("sms-lang-badge");

  function renderServices() {
    serviceRows.innerHTML = "";
    SERVICES.forEach((s, i) => {
      const li = document.createElement("li");
      li.innerHTML = '<span class="s-idx">' + String(i + 1).padStart(2, "0") +
        '</span><div><span class="s-name">' + (lang === "es" ? s.es : s.en) +
        '</span><p class="s-copy">' + (lang === "es" ? s.copyEs : s.copyEn) + '</p></div>';
      serviceRows.appendChild(li);
    });
  }

  function renderChips() {
    jobChips.innerHTML = "";
    SERVICES.forEach(s => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pick-chip" + (pickedJobs.has(s.id) ? " is-on" : "");
      b.textContent = lang === "es" ? s.es : s.en;
      b.setAttribute("aria-pressed", pickedJobs.has(s.id) ? "true" : "false");
      b.addEventListener("click", () => {
        if (pickedJobs.has(s.id)) {
          if (pickedJobs.size > 1) pickedJobs.delete(s.id);
        } else {
          pickedJobs.add(s.id);
        }
        renderChips();
        updateSms();
      });
      jobChips.appendChild(b);
    });

    flagChips.innerHTML = "";
    FLAGS.forEach(f => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pick-chip" + (pickedFlags.has(f.id) ? " is-on" : "");
      b.textContent = lang === "es" ? f.es : f.en;
      b.setAttribute("aria-pressed", pickedFlags.has(f.id) ? "true" : "false");
      b.addEventListener("click", () => {
        if (pickedFlags.has(f.id)) pickedFlags.delete(f.id);
        else pickedFlags.add(f.id);
        renderChips();
        updateSms();
      });
      flagChips.appendChild(b);
    });
  }

  function buildSms() {
    const jobs = SERVICES.filter(s => pickedJobs.has(s.id)).map(s => lang === "es" ? s.es : s.en);
    const flags = FLAGS.filter(f => pickedFlags.has(f.id)).map(f => lang === "es" ? f.es : f.en);
    const area = areaEl.value;
    const note = notesEl.value.trim();

    if (lang === "es") {
      const lines = [
        "Hola Escalante Tree Service, me gustaria un presupuesto gratis:",
        "- Trabajo: " + jobs.join(", "),
        "- Area: " + area
      ];
      if (flags.length) lines.push("- Detalles: " + flags.join(", "));
      if (note) lines.push("- Nota: " + note);
      return lines.join("\n");
    } else {
      const lines = [
        "Hi Escalante Tree Service, I would like a free estimate:",
        "- Job: " + jobs.join(", "),
        "- Area: " + area
      ];
      if (flags.length) lines.push("- Clearance / Notes: " + flags.join(", "));
      if (note) lines.push("- Extra note: " + note);
      return lines.join("\n");
    }
  }

  function updateSms() {
    const msg = buildSms();
    previewEl.textContent = msg;
    langBadge.textContent = lang.toUpperCase();
    const enc = encodeURIComponent(msg);
    smsLink.href = "sms:+1" + PHONE + "?&body=" + enc;
    const subj = encodeURIComponent(lang === "es"
      ? "Presupuesto Gratis - Escalante Tree Service (" + areaEl.value + ")"
      : "Free Estimate Request - Escalante Tree Service (" + areaEl.value + ")");
    emailLink.href = "mailto:" + EMAIL + "?subject=" + subj + "&body=" + enc;
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    notesEl.placeholder = dict.placeholder;
    document.querySelectorAll(".lang-opt").forEach(btn => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    copyMsg.textContent = "";
    renderServices();
    renderChips();
    updateSms();
  }

  document.querySelectorAll(".lang-opt").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  [areaEl, notesEl].forEach(el => {
    el.addEventListener("input", updateSms);
    el.addEventListener("change", updateSms);
  });

  copyBtn.addEventListener("click", async () => {
    const text = buildSms();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copyMsg.textContent = I18N[lang].copied;
  });

  applyLang("en");
})();
