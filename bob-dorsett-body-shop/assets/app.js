(() => {
  // 1. Live Central Time shop status (Mon-Fri 7:30 AM to 4:30 PM CT)
  const statusEl = document.getElementById('liveStatus');
  if (statusEl) {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
      const day = map.weekday;
      const mins = Number(map.hour) * 60 + Number(map.minute);
      const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
      const openMins = 7 * 60 + 30;
      const closeMins = 16 * 60 + 30;

      if (isWeekday && mins >= openMins && mins < closeMins) {
        statusEl.textContent = 'Open · Closes 4:30 PM';
        statusEl.classList.add('is-open');
      } else {
        statusEl.textContent = 'Closed · Mon-Fri 7:30 AM';
        statusEl.classList.add('is-closed');
      }
    } catch {
      statusEl.textContent = 'Mon-Fri 7:30 AM to 4:30 PM';
    }
  }

  // 2. Interactive Vehicle Damage Diagram & Repair Ticket Builder
  const state = {
    bodyType: 'Pickup / SUV',
    zones: new Set(),
    severity: 'Scuff or paint scrape',
    payment: 'Insurance claim',
    vehicle: '',
    name: '',
    note: '',
  };

  const zoneGroups = Array.from(document.querySelectorAll('.zone-group'));
  const zoneChips = Array.from(document.querySelectorAll('.zone-chip'));
  const bodyButtons = Array.from(document.querySelectorAll('.switch-btn'));
  const sevButtons = Array.from(document.querySelectorAll('[data-severity]'));
  const payButtons = Array.from(document.querySelectorAll('[data-pay]'));

  const rearZoneLabel = document.getElementById('rearZoneLabel');
  const chassisOutline = document.getElementById('chassisOutline');
  const selectedTags = document.getElementById('selectedTags');
  const ticketPreview = document.getElementById('ticketPreview');
  const emailTicketBtn = document.getElementById('emailTicketBtn');
  const copyTicketBtn = document.getElementById('copyTicketBtn');
  const copyToast = document.getElementById('copyToast');
  const resetTicketBtn = document.getElementById('resetTicket');

  const vehicleInput = document.getElementById('vehicleInput');
  const nameInput = document.getElementById('nameInput');
  const noteInput = document.getElementById('noteInput');

  function toggleZone(zoneName) {
    if (state.zones.has(zoneName)) {
      state.zones.delete(zoneName);
    } else {
      state.zones.add(zoneName);
    }
    render();
  }

  zoneGroups.forEach(group => {
    const z = group.getAttribute('data-zone');
    group.addEventListener('click', () => toggleZone(z));
    group.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleZone(z);
      }
    });
  });

  zoneChips.forEach(chip => {
    const z = chip.getAttribute('data-zone');
    chip.addEventListener('click', () => toggleZone(z));
  });

  bodyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      bodyButtons.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      const isSedan = btn.getAttribute('data-body') === 'sedan';
      state.bodyType = isSedan ? 'Sedan / Coupe' : 'Pickup / SUV';
      if (rearZoneLabel) {
        rearZoneLabel.textContent = isSedan ? 'TRUNK / QUARTER' : 'BED / QUARTER';
      }
      if (chassisOutline) {
        chassisOutline.setAttribute('rx', isSedan ? '44' : '28');
      }
      render();
    });
  });

  sevButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sevButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.severity = btn.getAttribute('data-severity');
      render();
    });
  });

  payButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      payButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.payment = btn.getAttribute('data-pay');
      render();
    });
  });

  [vehicleInput, nameInput, noteInput].forEach(input => {
    if (!input) return;
    input.addEventListener('input', () => {
      state.vehicle = vehicleInput.value.trim();
      state.name = nameInput.value.trim();
      state.note = noteInput.value.trim();
      render();
    });
  });

  if (resetTicketBtn) {
    resetTicketBtn.addEventListener('click', () => {
      state.zones.clear();
      state.vehicle = '';
      state.name = '';
      state.note = '';
      if (vehicleInput) vehicleInput.value = '';
      if (nameInput) nameInput.value = '';
      if (noteInput) noteInput.value = '';
      if (copyToast) copyToast.textContent = '';
      render();
    });
  }

  function buildSummaryText() {
    const zonesList = state.zones.size ? Array.from(state.zones).join(', ') : 'Not selected yet';
    const lines = [
      'BOB DORSETT BODY SHOP · ESTIMATE TICKET',
      '628 US-290, Elgin, TX · (512) 281-5054',
      '----------------------------',
      'Vehicle type: ' + state.bodyType,
      'Vehicle: ' + (state.vehicle || 'Not entered yet'),
      'Damaged areas: ' + zonesList,
      'Severity: ' + state.severity,
      'Payment: ' + state.payment,
    ];
    if (state.name) lines.push('Driver: ' + state.name);
    if (state.note) lines.push('Notes: ' + state.note);
    return lines.join('\n');
  }

  function render() {
    // Sync SVG zones & quick chips
    zoneGroups.forEach(g => {
      const active = state.zones.has(g.getAttribute('data-zone'));
      g.classList.toggle('is-selected', active);
      g.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    zoneChips.forEach(c => {
      const active = state.zones.has(c.getAttribute('data-zone'));
      c.classList.toggle('is-selected', active);
    });

    // Selected tags
    if (selectedTags) {
      selectedTags.innerHTML = '';
      if (state.zones.size === 0) {
        const span = document.createElement('span');
        span.className = 'empty-note';
        span.textContent = 'Tap any panel on the diagram to mark damage.';
        selectedTags.appendChild(span);
      } else {
        state.zones.forEach(z => {
          const pill = document.createElement('span');
          pill.className = 'tag-pill';
          pill.textContent = z + ' ';
          const x = document.createElement('button');
          x.type = 'button';
          x.setAttribute('aria-label', 'Remove ' + z);
          x.textContent = 'x';
          x.addEventListener('click', () => toggleZone(z));
          pill.appendChild(x);
          selectedTags.appendChild(pill);
        });
      }
    }

    // Live preview + mailto link
    const summary = buildSummaryText();
    if (ticketPreview) ticketPreview.textContent = summary;

    if (emailTicketBtn) {
      const subj = 'Estimate Request: ' + (state.vehicle || state.bodyType);
      const body = summary + '\n\n(I will attach damage photos to this email.)';
      emailTicketBtn.href =
        'mailto:scottdorsett70@gmail.com?subject=' +
        encodeURIComponent(subj) +
        '&body=' +
        encodeURIComponent(body);
    }
  }

  if (copyTicketBtn) {
    copyTicketBtn.addEventListener('click', async () => {
      const text = buildSummaryText();
      try {
        await navigator.clipboard.writeText(text);
        if (copyToast) copyToast.textContent = 'Copied to clipboard';
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        if (copyToast) copyToast.textContent = 'Copied to clipboard';
      }
      setTimeout(() => {
        if (copyToast) copyToast.textContent = '';
      }, 2800);
    });
  }

  render();
})();
