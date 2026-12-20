(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------- mobile nav ---------- */
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');
  const top = $('.top');
  function placeNav() {
    const bar = $('.cwc-bar');
    const y = Math.max(0, top.getBoundingClientRect().bottom);
    document.documentElement.style.setProperty('--navtop', y + 'px');
  }
  function setMenu(open) {
    if (open) placeNav();
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1080) setMenu(false); else if (nav.classList.contains('open')) placeNav(); });
  window.addEventListener('scroll', () => { if (nav.classList.contains('open')) placeNav(); }, { passive: true });

  /* ---------- material tabs ---------- */
  const tabs = $$('.tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });

  /* ---------- FAQ accordion ---------- */
  $$('.acc-btn').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    panel.hidden = true;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  /* ---------- scope planner ---------- */
  const STYLES = {
    wood:  { label: 'Wood Privacy', dwg: 'PB-01', tips: ['Note fence height and whether you want a top cap and trim.', 'Mark where walk or equipment gates should go.', 'Mention if you want the cedar stained or sealed.'] },
    iron:  { label: 'Custom Iron', dwg: 'PB-02', tips: ['Think about gate width for your vehicles.', 'Note any limestone columns or walls the iron will meet.', 'Mention opener or keypad plans if you have them.'] },
    ranch: { label: 'Ranch & Estate Gate', dwg: 'PB-03', tips: ['Measure the driveway opening for gate width.', 'Note trailer or equipment clearance needed.', 'Point out slopes, creek crossings or utility lines.'] },
    repair:{ label: 'Repair & Replace', dwg: 'PB-04', tips: ['Describe what is damaged: posts, panels, hinges or latch.', 'Note if storm, vehicle or age caused it.', 'A photo on your phone helps when you talk it through.'] }
  };
  const form = $('#planForm');
  const footage = $('#footage');
  const footage2 = $('#footage2');
  const footageWrap = $('#footageWrap');
  const gateWrap = $('#gateWrap');
  const ranchFootage = $('#ranchFootage');
  const withFence = $('#withFence');
  const notes = $('#notes');
  const sizeLegend = $('#sizeLegend');

  const getStyle = () => (form.querySelector('input[name="style"]:checked') || {}).value || 'wood';
  const ftText = v => (Number(v) >= 1000 ? '1,000+ ft' : Number(v) + ' ft');

  function buildBrief() {
    const s = getStyle();
    const st = STYLES[s];
    const terrain = $$('input[name="terrain"]:checked').map(i => i.value);
    const lines = [];
    lines.push(['Project', st.label]);
    if (s === 'ranch') {
      const g = (form.querySelector('input[name="gate"]:checked') || {}).value || 'Not sure yet';
      lines.push(['Gate', g]);
      lines.push(['Fence run', withFence.checked ? 'About ' + ftText(footage2.value) + ' of fencing' : 'Gate only / not sure yet']);
    } else if (s === 'repair') {
      lines.push(['Area', 'About ' + ftText(footage.value) + ' affected (rough)']);
    } else {
      lines.push(['Length', 'About ' + ftText(footage.value) + ' (rough estimate)']);
    }
    lines.push(['Terrain & access', terrain.length ? terrain.join('; ') : 'Not specified']);
    const n = notes.value.trim();
    if (n) lines.push(['Notes', n]);
    lines.push(['Contact', 'David Rowland · (512) 448-2197']);
    return { s, st, lines };
  }

  function render() {
    const s = getStyle();
    const isRanch = s === 'ranch';
    gateWrap.hidden = !isRanch;
    footageWrap.hidden = isRanch;
    ranchFootage.hidden = !(isRanch && withFence.checked);
    sizeLegend.textContent = isRanch ? 'What kind of gate?' : (s === 'repair' ? 'Roughly how much is affected?' : 'Roughly how much fence?');
    $('#footageOut').textContent = ftText(footage.value);
    $('#footage2Out').textContent = ftText(footage2.value);
    $$('.chip').forEach(c => c.classList.toggle('on', Number(c.dataset.ft) === Number(footage.value)));

    const { st, lines } = buildBrief();
    $('#briefDwg').textContent = st.dwg;
    const dl = $('#briefLines');
    dl.textContent = '';
    lines.forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd); dl.append(row);
    });
    const tips = $('#briefTips');
    tips.textContent = '';
    const b = document.createElement('b'); b.textContent = 'Good to mention on the call';
    const ul = document.createElement('ul');
    st.tips.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
    tips.append(b, ul);
  }

  function briefText() {
    const { lines } = buildBrief();
    return ['Lauderdale Custom Fence — Project brief', 'Cedar Creek · Bastrop County, TX', '']
      .concat(lines.map(([k, v]) => k + ': ' + v))
      .concat(['', 'Concept demo preview: this form does not submit.'])
      .join('\n');
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', e => e.preventDefault());
  $$('.chip').forEach(c => c.addEventListener('click', () => { footage.value = c.dataset.ft; render(); }));

  // links from material tabs preselect a style
  $$('[data-plan]').forEach(a => a.addEventListener('click', () => {
    const r = form.querySelector('input[name="style"][value="' + a.dataset.plan + '"]');
    if (r) { r.checked = true; render(); }
  }));

  $('#copyBrief').addEventListener('click', async () => {
    const text = briefText();
    let done = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); done = true; }
    } catch (e) { done = false; }
    if (!done) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { done = document.execCommand('copy'); } catch (e) { done = false; }
      ta.remove();
    }
    toast(done ? 'Project brief copied' : 'Could not copy. Select the brief text to copy it.');
  });
  $('#printBrief').addEventListener('click', () => window.print());

  render();
})();
