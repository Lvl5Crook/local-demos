(() => {
  const PHONE = "5122143801";
  const EMAIL = "dosreyestreeservice@gmail.com";

  const SERVICES = [
    { id: "trimming", en: "Tree Trimming", es: "Poda de Arboles", descEn: "Crown thinning, deadwood removal, and roofline clearance for healthy growth.", descEs: "Aclareo de copa, retiro de ramas secas y despeje de techos para un crecimiento sano." },
    { id: "removal", en: "Tree Removal", es: "Tala y Retiro de Arboles", descEn: "Safe sectional takedowns for dead, diseased, or hazardous trees near homes.", descEs: "Corte por secciones para arboles secos, enfermos o peligrosos cerca de casas." },
    { id: "hauling", en: "Hauling", es: "Retiro y Acarreo de Ramas", descEn: "Full branch chipping and debris haul-off so your yard stays spotless.", descEs: "Trituracion de ramas y retiro completo de escombros para dejar limpio su patio." },
    { id: "storm", en: "Storm Damage Cleanup", es: "Limpieza por Tormentas", descEn: "Fast clearing of downed limbs, split trunks, and wind-damaged oaks.", descEs: "Limpieza rapida de ramas caidas, troncos partidos y arboles afectados por viento." },
    { id: "stump", en: "Stump Removal", es: "Retiro de Tocones", descEn: "Clean stump removal so you can mow, replant, or reclaim your yard space.", descEs: "Eliminacion limpia de tocones para poder cortar el cesped o replantar." },
    { id: "clearing", en: "Lot / Land Clearing", es: "Limpieza de Terrenos y Lotes", descEn: "Brush, cedar, and overgrown lot clearing for Elgin and Central Texas acreage.", descEs: "Desmonte de maleza y terrenos en Elgin y el centro de Texas." },
    { id: "ballmoss", en: "Ball Moss Removal", es: "Retiro de Musgo Bola", descEn: "Careful ball moss clearing to open up Central Texas live oak canopies.", descEs: "Limpieza cuidadosa de musgo bola para abrir la copa de robles vivos." },
    { id: "emergency", en: "24 Hour Emergency Tree Removal", es: "Retiro de Emergencia 24 Horas", descEn: "Round-the-clock response when a fallen tree threatens a roof or driveway.", descEs: "Respuesta las 24 horas cuando un arbol caido amenaza un techo o entrada." },
    { id: "construction", en: "Construction Site Cleanup", es: "Limpieza de Sitios de Obra", descEn: "Clearing trees, limbs, and wood debris ahead of or after construction work.", descEs: "Limpieza de arboles, ramas y madera antes o despues de la construccion." },
    { id: "rescom", en: "Residential & Commercial Services", es: "Servicio Residencial y Comercial", descEn: "Dependable tree care for homeowners, HOAs, ranches, and local properties.", descEs: "Cuidado de arboles para casas, vecindarios, ranchos y propiedades comerciales." },
    { id: "planting", en: "Tree Planting", es: "Siembra de Arboles", descEn: "Proper placement and planting to establish strong roots from day one.", descEs: "Siembra y ubicacion adecuada para raices fuertes desde el primer dia." },
    { id: "arborist", en: "ISA Certified Arborist Consulting", es: "Consultoria de Arborista Certificado ISA", descEn: "Expert assessment of tree health, oak care, and safe pruning plans.", descEs: "Evaluacion profesional de salud del arbol y planes seguros de poda." }
  ];

  const I18N = {
    en: {
      skip: "Skip to main content",
      concept_prefix: "Free website concept built for Dos Reyes Tree Service LLC by",
      nav_quote: "Free Quote",
      nav_services: "12 Services",
      nav_story: "Two Brothers",
      nav_work: "Crew Work",
      hero_kicker: "Elgin, TX · Family Owned · Over 20 Years Experience",
      hero_title: "Safe, careful tree work for Central Texas oaks and properties.",
      hero_lead: "Alejandro and Ivan Reyes bring over 20 years of hands-on tree care to Elgin, Manor, Pflugerville, Cedar Park, and Austin. Insured for your protection, straight talk with no big sales pitch, and 24 hour emergency tree removal when storms hit.",
      cta_call: "Call (512) 214-3801",
      cta_builder: "Build a Free Estimate",
      proof_angi: "Angi (27 reviews)",
      proof_google: "Google (10 reviews)",
      proof_emerg_num: "24 Hr",
      proof_emerg_label: "Emergency Removal",
      proof_biling_num: "EN / ES",
      proof_biling_label: "Insured · Cards OK",
      hero_cap_main: "Vermeer chipper crew hauling and clearing every branch on site.",
      hero_tag: "FREE ESTIMATES",
      hero_note: "Call or text for a free quote on trimming, removals, storm cleanup, or lot clearing. Se habla espanol.",
      builder_kicker: "BILINGUAL ESTIMATE BUILDER · EN / ES",
      builder_title: "Tell the crew what your trees need in 30 seconds.",
      builder_sub: "Pick your services, urgency, and town below. Your summary updates live so you can text, call, or email Alejandro and Ivan without repeating details.",
      step1_label: "1. Select one or more services",
      step2_label: "2. Timeline or storm urgency",
      urg_std_title: "Standard Free Estimate",
      urg_std_sub: "Schedule a walk-through and written quote",
      urg_em_title: "24 Hour Emergency Removal",
      urg_em_sub: "Storm damage, leaning trunk, or limbs over roof",
      step3_town: "3. Your town",
      step3_prop: "Property type",
      step4_notes: "Optional note (tree count, near roof or fence, brush haul)",
      summary_badge: "READY TO SEND",
      summary_title: "Your Project Summary",
      act_sms: "Text (512) 214-3801",
      act_call: "Call Now",
      act_email: "Email Crew",
      act_copy: "Copy Summary",
      summary_foot: "Free estimates · Insured · Credit cards accepted · Se habla espanol.",
      srv_kicker: "COMPLETE ARBORIST SERVICES",
      srv_title: "All 12 tree and property services, done safely from crown to cleanup.",
      srv_lead: "Proper trimming protects your roof during Central Texas storms, improves tree health and growth, and keeps your property looking clean without cutting corners.",
      cap_roof: "Roofline clearance and careful limb rigging above homes.",
      cap_fence: "Controlled trunk cuts right beside fences and tight yards.",
      bros_role: "Founders · Dos Reyes Tree Service LLC",
      roots_quote: "\"To be without trees would, in the most literal way, to be without our roots.\"",
      bros_title: "Two brothers. Over 20 years in the trees.",
      bros_p1: "We are two brothers making a dream come true by creating a business from a passion in an industry we have grown up doing for over 20 years. With that same passion for the work, we give back to our community with careful, reliable tree care.",
      bros_p2: "Dos Reyes Tree Service LLC is committed to safe practices, an eye for detail, and long-lasting relationships with our customers. Our business is insured for your protection, we accept credit cards, and we give straight quotes with no big sales pitch.",
      pill_1: "Insured for Your Protection",
      pill_2: "ISA Certified Arborist Consulting",
      pill_3: "Credit Cards Accepted",
      pill_4: "Se Habla Espanol",
      gal_kicker: "ON THE JOB AROUND ELGIN & AUSTIN",
      gal_title: "Real crew. Real equipment. Clean yards when we leave.",
      gal_1: "Commercial Vermeer chipping and full brush hauling.",
      gal_2: "Canopy thinning and deadwood removal in mature live oaks.",
      gal_3: "Lot clearing and brush cleanup across Elgin and Bastrop County.",
      gal_4: "Residential oak care built for health and curb appeal.",
      foot_desc: "Family-owned tree trimming, removal, storm cleanup, and arborist care based in Elgin, TX. Call or text today for a free quote on your next project.",
      foot_contact_h: "Direct Contact",
      foot_area_h: "Service Area",
      foot_area_p: "Elgin, Manor, Pflugerville, Cedar Park, Austin, and surrounding Central Texas communities.",
      foot_emerg: "Call or text for a free estimate. 24 Hour Emergency Tree Removal available.",
      foot_meta: "Insured · Free Estimates · Credit Cards Accepted · Se Habla Espanol",
      placeholder: "Example: 2 live oaks hanging over roof + haul branches",
      copied: "Summary copied! Ready to paste into text or email."
    },
    es: {
      skip: "Ir al contenido principal",
      concept_prefix: "Concepto web gratuito disenado para Dos Reyes Tree Service LLC por",
      nav_quote: "Presupuesto",
      nav_services: "12 Servicios",
      nav_story: "Dos Hermanos",
      nav_work: "Trabajos",
      hero_kicker: "Elgin, TX · Negocio Familiar · Mas de 20 Anos de Experiencia",
      hero_title: "Trabajo seguro y cuidadoso para sus arboles y terrenos en Texas.",
      hero_lead: "Alejandro e Ivan Reyes cuentan con mas de 20 anos de experiencia en poda, tala y cuidado de arboles en Elgin, Manor, Pflugerville, Cedar Park y Austin. Asegurados para su proteccion, presupuesto sin presion y retiro de emergencia las 24 horas.",
      cta_call: "Llamar (512) 214-3801",
      cta_builder: "Armar Presupuesto Gratis",
      proof_angi: "Angi (27 resenas)",
      proof_google: "Google (10 resenas)",
      proof_emerg_num: "24 Hrs",
      proof_emerg_label: "Retiro de Emergencia",
      proof_biling_num: "EN / ES",
      proof_biling_label: "Asegurados · Tarjetas",
      hero_cap_main: "Equipo con trituradora Vermeer retirando cada rama del terreno.",
      hero_tag: "PRESUPUESTO GRATIS",
      hero_note: "Llame o envie mensaje de texto para un presupuesto gratis en poda, tala, limpieza por tormenta o terrenos. Se habla espanol.",
      builder_kicker: "CALCULADOR DE PRESUPUESTO · EN / ES",
      builder_title: "Cuentenos que necesitan sus arboles en 30 segundos.",
      builder_sub: "Elija los servicios, la urgencia y su ciudad. Su resumen se actualiza al instante para enviarlo por mensaje de texto, llamada o correo.",
      step1_label: "1. Seleccione uno o mas servicios",
      step2_label: "2. Urgencia o tormenta",
      urg_std_title: "Presupuesto Gratis Estandar",
      urg_std_sub: "Agendar visita y cotizacion clara",
      urg_em_title: "Emergencia 24 Horas",
      urg_em_sub: "Dano por tormenta, tronco inclinado o ramas sobre techo",
      step3_town: "3. Su ciudad",
      step3_prop: "Tipo de propiedad",
      step4_notes: "Nota opcional (cuantos arboles, cerca de techo o cerca)",
      summary_badge: "LISTO PARA ENVIAR",
      summary_title: "Resumen de su Proyecto",
      act_sms: "Enviar Texto al (512) 214-3801",
      act_call: "Llamar Ahora",
      act_email: "Enviar Correo",
      act_copy: "Copiar Resumen",
      summary_foot: "Presupuestos gratis · Asegurados · Aceptamos tarjetas · Se habla espanol.",
      srv_kicker: "SERVICIOS COMPLETOS DE ARBORICULTURA",
      srv_title: "Los 12 servicios para sus arboles y terreno, con limpieza total.",
      srv_lead: "Una poda profesional protege su techo en tormentas, fortalece el arbol y mantiene su propiedad limpia y segura.",
      cap_roof: "Despeje de techos y bajada controlada de ramas pesadas.",
      cap_fence: "Cortes precisos de troncos junto a cercas y patios cerrados.",
      bros_role: "Fundadores · Dos Reyes Tree Service LLC",
      roots_quote: "\"Estar sin arboles seria, en el sentido mas literal, estar sin nuestras raices.\"",
      bros_title: "Dos hermanos. Mas de 20 anos trabajando en los arboles.",
      bros_p1: "Somos dos hermanos haciendo realidad un sueno al formar una empresa dedicada a un oficio en el que crecimos durante mas de 20 anos. Con esa misma pasion servimos a nuestra comunidad con trabajo de primera calidad.",
      bros_p2: "Dos Reyes Tree Service LLC trabaja con practicas seguras, atencion al detalle y trato directo con cada cliente. Estamos asegurados para su proteccion, aceptamos tarjetas de credito y damos presupuestos claros sin presiones.",
      pill_1: "Asegurados para su Proteccion",
      pill_2: "Consultoria de Arborista ISA",
      pill_3: "Aceptamos Tarjetas",
      pill_4: "Se Habla Espanol",
      gal_kicker: "TRABAJANDO EN ELGIN Y AUSTIN",
      gal_title: "Equipo propio, maquinaria profesional y patios limpios.",
      gal_1: "Trituradora comercial Vermeer y retiro total de ramas.",
      gal_2: "Poda de copa y retiro de madera seca en robles maduros.",
      gal_3: "Limpieza de terrenos y maleza en Elgin y el condado de Bastrop.",
      gal_4: "Cuidado residencial de robles para salud y buena vista.",
      foot_desc: "Servicio familiar de poda, tala, limpieza por tormentas y cuidado de arboles en Elgin, TX. Llame o envie texto hoy para su presupuesto gratis.",
      foot_contact_h: "Contacto Directo",
      foot_area_h: "Area de Servicio",
      foot_area_p: "Elgin, Manor, Pflugerville, Cedar Park, Austin y comunidades cercanas del centro de Texas.",
      foot_emerg: "Llame o envie texto para presupuesto gratis. Servicio de emergencia 24 horas disponible.",
      foot_meta: "Asegurados · Presupuestos Gratis · Aceptamos Tarjetas · Se Habla Espanol",
      placeholder: "Ejemplo: 2 robles sobre el techo + retiro de ramas",
      copied: "Resumen copiado. Listo para pegar en texto o correo."
    }
  };

  let lang = "en";
  const selected = new Set(["trimming", "hauling"]);
  let urgency = "standard";

  const chipsEl = document.getElementById("service-chips");
  const dirEl = document.getElementById("service-directory");
  const townEl = document.getElementById("town-select");
  const propEl = document.getElementById("prop-type");
  const notesEl = document.getElementById("project-notes");
  const previewEl = document.getElementById("summary-preview");
  const smsBtn = document.getElementById("btn-sms");
  const emailBtn = document.getElementById("btn-email");
  const copyBtn = document.getElementById("btn-copy");
  const copyStatus = document.getElementById("copy-status");
  const langLabel = document.getElementById("summary-lang-label");

  function renderChips() {
    chipsEl.innerHTML = "";
    SERVICES.forEach(s => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "srv-chip" + (selected.has(s.id) ? " is-selected" : "");
      btn.textContent = lang === "es" ? s.es : s.en;
      btn.setAttribute("aria-pressed", selected.has(s.id) ? "true" : "false");
      btn.addEventListener("click", () => {
        if (selected.has(s.id)) {
          if (selected.size > 1) selected.delete(s.id);
        } else {
          selected.add(s.id);
        }
        renderChips();
        updateSummary();
      });
      chipsEl.appendChild(btn);
    });
  }

  function renderDirectory() {
    dirEl.innerHTML = "";
    SERVICES.forEach((s, i) => {
      const li = document.createElement("li");
      const num = String(i + 1).padStart(2, "0");
      li.innerHTML = '<span class="srv-num">' + num + '</span><div><span class="srv-title">' +
        (lang === "es" ? s.es : s.en) + '</span><p class="srv-desc">' +
        (lang === "es" ? s.descEs : s.descEn) + '</p></div>';
      dirEl.appendChild(li);
    });
  }

  function buildMessage() {
    const names = SERVICES.filter(s => selected.has(s.id)).map(s => lang === "es" ? s.es : s.en);
    const town = townEl.value;
    const propText = propEl.options[propEl.selectedIndex].text;
    const notes = notesEl.value.trim();

    if (lang === "es") {
      const urgText = urgency === "emergency" ? "EMERGENCIA 24 HORAS" : "Presupuesto Gratis Estandar";
      const lines = [
        "Hola Dos Reyes Tree Service, solicito un presupuesto gratis:",
        "- Servicios: " + names.join(", "),
        "- Urgencia: " + urgText,
        "- Ciudad: " + town,
        "- Propiedad: " + propText
      ];
      if (notes) lines.push("- Detalles: " + notes);
      return lines.join("\n");
    } else {
      const urgText = urgency === "emergency" ? "24 Hour Emergency Tree Removal" : "Standard Free Estimate";
      const lines = [
        "Hi Dos Reyes Tree Service, I would like a free estimate:",
        "- Services: " + names.join(", "),
        "- Urgency: " + urgText,
        "- Town: " + town,
        "- Property: " + propText
      ];
      if (notes) lines.push("- Details: " + notes);
      return lines.join("\n");
    }
  }

  function updateSummary() {
    const msg = buildMessage();
    previewEl.textContent = msg;
    langLabel.textContent = lang === "es" ? "Espanol" : "English";
    const enc = encodeURIComponent(msg);
    smsBtn.href = "sms:+1" + PHONE + "?&body=" + enc;
    const subj = encodeURIComponent(lang === "es"
      ? "Solicitud de Presupuesto - Dos Reyes Tree Service (" + townEl.value + ")"
      : "Free Tree Estimate Request - Dos Reyes Tree Service (" + townEl.value + ")");
    emailBtn.href = "mailto:" + EMAIL + "?subject=" + subj + "&body=" + enc;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const propLabels = lang === "es"
      ? ["Casa / patio residencial", "Comercial / sitio de obra", "Rancho / terreno con maleza"]
      : ["Residential home / yard", "Commercial / construction site", "Ranch / brushy lot"];
    Array.from(propEl.options).forEach((opt, idx) => { opt.textContent = propLabels[idx]; });
    notesEl.placeholder = dict.placeholder;
    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    copyStatus.textContent = "";
    renderChips();
    renderDirectory();
    updateSummary();
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll(".urgency-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      urgency = btn.dataset.urgency;
      document.querySelectorAll(".urgency-btn").forEach(b => {
        const sel = b === btn;
        b.classList.toggle("is-selected", sel);
        b.setAttribute("aria-checked", sel ? "true" : "false");
      });
      updateSummary();
    });
  });

  [townEl, propEl, notesEl].forEach(el => {
    el.addEventListener("input", updateSummary);
    el.addEventListener("change", updateSummary);
  });

  copyBtn.addEventListener("click", async () => {
    const text = buildMessage();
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
    copyStatus.textContent = I18N[lang].copied;
  });

  applyLang("en");
})();
