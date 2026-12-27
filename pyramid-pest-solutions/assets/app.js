(function(){
  'use strict';
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var PHONE = '(737) 233-1659';

  /* toast */
  var toast = $('#toast'), tt;
  function say(t){ if(!toast) return; toast.textContent = t; if(top){ toast.style.top = (Math.max(0, top.getBoundingClientRect().bottom) + 12) + 'px'; } toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function(){ toast.classList.remove('show'); }, 2800); }

  /* mobile nav */
  var menuBtn = $('#menuBtn'), nav = $('#nav'), top = $('.top');
  function setNavTop(){ if(top) document.documentElement.style.setProperty('--navtop', top.getBoundingClientRect().bottom + 'px'); }
  function closeMenu(){ if(!menuBtn) return; menuBtn.setAttribute('aria-expanded','false'); menuBtn.setAttribute('aria-label','Open menu'); nav.classList.remove('open'); document.body.classList.remove('menu-open'); }
  if(menuBtn && nav){
    menuBtn.addEventListener('click', function(){
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      if(open){ closeMenu(); } else { setNavTop(); menuBtn.setAttribute('aria-expanded','true'); menuBtn.setAttribute('aria-label','Close menu'); nav.classList.add('open'); document.body.classList.add('menu-open'); }
    });
    $$('a', nav).forEach(function(a){ a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function(e){ if(nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(); });
    window.addEventListener('resize', function(){ setNavTop(); if(window.innerWidth > 1040) closeMenu(); });
    window.addEventListener('scroll', function(){ if(nav.classList.contains('open')) setNavTop(); }, {passive:true});
  }

  /* blacklight + scorpion hunt */
  var body = document.body;
  var uvBtns = [$('#uvBtn'), $('#uvBig')];
  var hidden = $$('[data-sc]'), found = 0, fc = $('#fc'), ft = $('#ft');
  if(ft) ft.textContent = hidden.length;
  function setUV(on){
    body.classList.toggle('uv', on);
    uvBtns.forEach(function(b){ if(b) b.setAttribute('aria-pressed', on); });
    var big = $('#uvBig'); if(big) big.textContent = on ? 'Turn the blacklight off' : 'Turn on the blacklight';
    var tc = $('meta[name=theme-color]'); if(tc) tc.content = on ? '#0a0620' : '#0f2622';
    if(on) say('Blacklight on. Scroll and tap the glowing scorpions.');
  }
  uvBtns.forEach(function(b){ if(b) b.addEventListener('click', function(){ setUV(!body.classList.contains('uv')); }); });
  hidden.forEach(function(s){
    s.setAttribute('role','button'); s.setAttribute('aria-label','Hidden scorpion'); s.setAttribute('tabindex','0');
    function hit(){
      if(!body.classList.contains('uv') || s.classList.contains('got')) return;
      s.classList.add('got'); found++; if(fc) fc.textContent = found;
      say(found < hidden.length ? ('Got one. ' + (hidden.length - found) + ' to go.') : ('All ' + hidden.length + ' found. Finding them at home? Call ' + PHONE + '.'));
    }
    s.addEventListener('click', hit);
    s.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); hit(); } });
  });

  /* generic tab helper */
  function tabs(listSel, onPick){
    var list = $(listSel); if(!list) return null;
    var items = $$('[role=tab]', list);
    function select(i, focus){
      items.forEach(function(t, j){ t.setAttribute('aria-selected', j === i); t.setAttribute('tabindex', j === i ? '0' : '-1'); });
      if(focus) items[i].focus();
      onPick(items[i], i);
    }
    items.forEach(function(t, i){
      t.addEventListener('click', function(){ select(i); });
      t.addEventListener('keydown', function(e){
        var k = e.key, n = items.length, j = -1;
        if(k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % n;
        else if(k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + n) % n;
        else if(k === 'Home') j = 0; else if(k === 'End') j = n - 1;
        if(j >= 0){ e.preventDefault(); select(j, true); }
      });
    });
    return { items: items, select: select };
  }

  /* pest field guide */
  var PESTS = {
    'scorpions': { no:'01', name:'Scorpions', latin:'Striped bark scorpion · Central Texas', img:'bark-scorpion-limestone.webp', alt:'Illustration: a striped bark scorpion on limestone at dusk', text:'The big one in Central Texas. Many customers keep the owner on a regular schedule to stay ahead of them.', where:'Inside and around the house, rock and wood piles', by:'General pest visit, inside and out' },
    'fire-ants': { no:'02', name:'Fire ants', latin:'Red imported fire ant · yards', img:'fire-ant-mound-yard.webp', alt:'Illustration: a fire ant mound in a sandy yard beside prickly pear', text:'Yard treatments for mounds, so the kids and the dog can walk barefoot again.', where:'Lawn, fence lines, sunny sandy soil', by:'Yard treatment' },
    'termites': { no:'03', name:'Termites & WDI reports', latin:'Subterranean termites · foundations', img:'termite-tube.webp', alt:'Real termite mud tube photographed by Pyramid Pest Solutions', text:'Subterranean termites show up under a lot of houses out here. Termite estimates are free, and wood-destroying-insect (WDI) reports are available too.', where:'Mud tubes on foundation walls, crawl spaces', by:'Termite inspection and estimate' },
    'spiders': { no:'04', name:'Spiders', latin:'Including black widows · eaves & garages', img:'black-widow.webp', alt:'Real black widow spider photographed on a Pyramid Pest Solutions job', text:'Webs knocked down from the eaves, and spiders treated inside and out as part of a general pest visit.', where:'Eaves, garages, sheds, corners', by:'General pest visit, inside and out' },
    'roaches': { no:'05', name:'Roaches', latin:'General pest · kitchen & garage', img:'tech-sprayer.webp', alt:'Pyramid Pest Solutions technician applying perimeter treatment', text:'Covered in a general pest treatment, inside the home and garage and around the outside.', where:'Kitchen, garage, entry points', by:'General pest visit, inside and out' },
    'mosquitos': { no:'06', name:'Mosquitos', latin:'Yard pests · warm months', img:'trailer.webp', alt:'Pyramid Pest Solutions trailer in Elgin, Texas', text:'Ask about a yard treatment for mosquitoes so evenings outside are pleasant again.', where:'Shady, damp spots in the yard', by:'Yard treatment' },
    'wasps': { no:'07', name:'Wasps & rodents', latin:'Nests & intruders', img:'pet-safe-living-room.webp', alt:'Illustration: a calm living room with a dog resting on a rug', text:'Wasp nests taken down, and rodents handled as their own treatment.', where:'Eaves, porches, attics, sheds', by:'Nest removal or rodent treatment' },
    'flies': { no:'08', name:'Flies', latin:'General pest', img:'fire-ant-mound-yard.webp', alt:'Illustration: a Central Texas yard detail', text:'Call or text and tell him what you’re seeing, and he’ll tell you how he can help.', where:'Inside or around the house', by:'Ask on the call' }
  };
  var panel = $('#platePanel');
  var guide = tabs('#plateTabs', function(t){
    var key = t.getAttribute('data-pest'), p = PESTS[key]; if(!p) return;
    var img = $('#ppImg'); img.src = 'images/' + p.img; img.alt = p.alt;
    $('#ppNo').textContent = 'Plate ' + p.no;
    $('#ppLatin').textContent = p.latin;
    $('#ppName').textContent = p.name;
    $('#ppText').textContent = p.text;
    $('#ppWhere').textContent = p.where;
    $('#ppBy').textContent = p.by;
    if(panel) panel.setAttribute('aria-labelledby', t.id);
    var pc = $('#ppCheck'); if(pc) pc.setAttribute('data-pest', key === 'flies' ? 'general' : key);
  });

  /* pest check (client-side only) */
  var PLAN = {
    scorpions: { label:'scorpions', svc:'General pest visit for scorpions', scope:['Doors, windows and porches treated','Weep holes dusted and the foundation treated','Inside treatment where they’re getting in'], prep:['Shake out shoes and clothes left on the floor','Pull clutter away from the walls in the garage','Move rock or wood piles back from the foundation'], note:'Many customers keep scorpion service on a regular schedule. Ask about monthly, quarterly or yearly visits.' },
    'fire-ants': { label:'fire ants', svc:'Yard treatment for fire ants', scope:['Mounds and yard areas treated','Granules or bait out from the house where needed'], prep:['Point out the mounds you’ve seen','Ask the provider about label-specific access and reentry instructions for people and pets'], note:'' },
    termites: { label:'termites', svc:'Termite inspection & free estimate', scope:['Look for mud tubes and signs of termites or other wood-destroying insects','Free termite estimate','WDI reports available'], prep:['Note where you saw mud tubes or damaged wood','Clear access to the foundation and crawl space if you can'], note:'Termite estimates are free.' },
    spiders: { label:'spiders', svc:'General pest visit for spiders', scope:['Webs knocked down from the eaves','Spiders treated inside and out','Doors, windows and the foundation treated'], prep:['Point out the corners and eaves with webs','Let him know about garages or sheds'], note:'' },
    roaches: { label:'roaches', svc:'General pest visit for roaches', scope:['Inside the home and garage treated','Doors, windows and the outside perimeter treated'], prep:['Clear under the kitchen and bathroom sinks if you can','Wipe crumbs and put pet food away'], note:'' },
    mosquitos: { label:'mosquitos', svc:'Yard treatment for mosquitos', scope:['Shady resting spots in the yard treated','Ask about timing around rain'], prep:['Empty standing water from buckets, pots and toys','Tell him which parts of the yard you use most'], note:'' },
    wasps: { label:'wasps', svc:'Wasp nest removal', scope:['Wasp nests taken down from the eaves and porch','Entry points checked as part of the visit'], prep:['Keep people and pets away from the nest','Note where the nest is'], note:'' },
    rodents: { label:'rodents', svc:'Rodent treatment', scope:['Rodents handled as their own treatment','Likely entry points checked'], prep:['Store pet food and bird seed in sealed bins','Note scratching sounds or droppings you’ve seen'], note:'' },
    general: { label:'general pests', svc:'General pest visit', scope:['Doors, windows and porches treated','Weep holes dusted and the foundation treated','Webs and wasp nests taken down from the eaves'], prep:['Make a note of what you’ve seen and where','Let him know about pets and kids'], note:'' },
    flies: { label:'flies', svc:'General pest visit', scope:[], prep:[], note:'' }
  };
  var PROP = { home:'House', large:'Larger home or acreage', business:'Business' };
  var WHERE = { inside:'inside', outside:'outside / yard', both:'inside and outside' };
  var form = $('#checkForm');
  function val(name){ var el = form && form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; }
  function li(t){ var x = document.createElement('li'); x.textContent = t; return x; }
  var summary = '';
  function updateCheck(){
    if(!form) return;
    var pest = val('pest') || 'scorpions', prop = val('prop') || 'home', where = val('where') || 'both';
    var pets = $('#optPets') && $('#optPets').checked, organic = $('#optOrganic') && $('#optOrganic').checked;
    var p = PLAN[pest] || PLAN.general;
    var scope = p.scope.slice();
    if(prop === 'large') scope.push('Yard and outbuildings looked at too, since larger lots have more places for pests to hide');
    if(prop === 'business') scope.push('Commercial property: ask about a schedule that works around your business hours');
    if(where === 'inside' && (pest === 'fire-ants' || pest === 'mosquitos')) scope.push('Mention you’re seeing them inside, so he can check entry points');
    var prep = p.prep.slice();
    if(pets) prep.push('Tell him about pets and kids so he can plan around them');
    var notes = [];
    if(p.note) notes.push(p.note);
    if(organic) notes.push('Ask the licensed provider about product options and label instructions.');
    if(pest === 'termites'){ /* estimate line already in note */ }

    $('#resTitle').textContent = p.svc;
    $('#resSub').textContent = PROP[prop] + ' · ' + WHERE[where];
    var s = $('#resScope'); s.innerHTML = ''; scope.forEach(function(t){ s.appendChild(li(t)); });
    var q = $('#resPrep'); q.innerHTML = ''; prep.forEach(function(t){ q.appendChild(li(t)); });
    $('#resNote').textContent = notes.join(' ');

    summary = 'Hi, I used the pest check on your demo site.\n' +
      'Problem: ' + p.label + '\n' +
      'Property: ' + PROP[prop] + '\n' +
      'Where: ' + WHERE[where] + '\n' +
      (pets ? 'Pets or kids at home: yes\n' : '') +
      (organic ? 'Questions about treatment products: yes\n' : '') +
      'Suggested: ' + p.svc;
    var txt = $('#resText'); if(txt) txt.href = 'sms:+17372331659?&body=' + encodeURIComponent(summary);
  }
  if(form){
    form.addEventListener('change', updateCheck);
    form.addEventListener('submit', function(e){ e.preventDefault(); });
    updateCheck();
  }
  var pc = $('#ppCheck');
  if(pc) pc.addEventListener('click', function(){
    var key = pc.getAttribute('data-pest') || 'scorpions';
    var input = form && form.querySelector('input[name=pest][value="' + key + '"]');
    if(input){ input.checked = true; updateCheck(); }
  });
  var copyBtn = $('#resCopy');
  function fallbackCopy(text){
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch(e) { ok = false; }
    document.body.removeChild(ta); return ok;
  }
  if(copyBtn) copyBtn.addEventListener('click', function(){
    var done = function(){ say('Summary copied. Paste it into a text to ' + PHONE + '.'); };
    var fail = function(){ say(fallbackCopy(summary) ? 'Summary copied.' : 'Couldn’t copy. Use “Text this summary” instead.'); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(summary).then(done, fail); }
    else fail();
  });

  /* seasonal calendar */
  var SEASONS = {
    spring: { title:'Spring', months:[2,3,4], text:'Warming soil wakes up ants and termites. Spring is a common time to spot termite swarmers and fresh mud tubes.', pests:[['i-termite','Termites'],['i-ant','Fire ants'],['i-spider','Spiders']] },
    summer: { title:'Summer', months:[5,6,7], text:'Heat and rain bring mosquitoes, and scorpions, roaches and wasps are busy. Yards see the most action.', pests:[['i-scorp','Scorpions'],['i-mosquito','Mosquitos'],['i-wasp','Wasps'],['i-roach','Roaches']] },
    fall:   { title:'Fall', months:[8,9,10], text:'Cooler nights push pests toward warm houses. Watch for spiders in the eaves and rodents looking for a way in.', pests:[['i-spider','Spiders'],['i-rodent','Rodents'],['i-scorp','Scorpions']] },
    winter: { title:'Winter', months:[11,0,1], text:'A quieter season outside, but rodents and roaches may settle indoors. A good time to ask about a yearly plan.', pests:[['i-rodent','Rodents'],['i-roach','Roaches']] }
  };
  var MNAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function seasonOf(m){ return (m>=2&&m<=4)?'spring':(m>=5&&m<=7)?'summer':(m>=8&&m<=10)?'fall':'winter'; }
  var nowMonth = new Date().getMonth();
  try { nowMonth = parseInt(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',month:'numeric'}).format(new Date()),10) - 1; } catch(e){}
  var seasonTabs = tabs('#seasonTabs', function(t){
    var s = SEASONS[t.getAttribute('data-season')]; if(!s) return;
    $('#snTitle').textContent = s.title;
    $('#snText').textContent = s.text;
    var cur = seasonOf(nowMonth) === t.getAttribute('data-season');
    $('#snNow').textContent = cur ? 'Right now in Central Texas' : 'Season guide';
    var ul = $('#snList'); ul.innerHTML = '';
    s.pests.forEach(function(p){ var l = document.createElement('li'); var sv = document.createElementNS('http://www.w3.org/2000/svg','svg'); sv.setAttribute('class','bug'); var u = document.createElementNS('http://www.w3.org/2000/svg','use'); u.setAttribute('href','#' + p[0]); sv.appendChild(u); l.appendChild(sv); l.appendChild(document.createTextNode(p[1])); ul.appendChild(l); });
    var mm = $('#snMonths'); mm.innerHTML = '';
    MNAMES.forEach(function(n, i){ var sp = document.createElement('span'); sp.textContent = n; if(s.months.indexOf(i) >= 0) sp.classList.add('on'); if(i === nowMonth) sp.classList.add('now'); mm.appendChild(sp); });
    var pnl = $('#seasonPanel'); if(pnl) pnl.setAttribute('aria-labelledby', t.id);
  });
  if(seasonTabs){ var idx = ['spring','summer','fall','winter'].indexOf(seasonOf(nowMonth)); seasonTabs.select(idx < 0 ? 0 : idx); }

  /* hours: today + open state (Central Time) */
  try {
    var parts = new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var wd, hh = 0, mi = 0;
    parts.forEach(function(p){ if(p.type==='weekday') wd = p.value; if(p.type==='hour') hh = parseInt(p.value,10) % 24; if(p.type==='minute') mi = parseInt(p.value,10); });
    var d = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[wd];
    var row = $('#hours tr[data-d="' + d + '"]'); if(row) row.classList.add('today');
    var mins = hh * 60 + mi, open = false;
    if(d >= 1 && d <= 5) open = mins >= 480 && mins < 1020;
    if(d === 6) open = mins >= 480 && mins < 840;
    var os = $('#openState'); if(os) os.textContent = open ? 'Open now' : 'Closed now';
  } catch(e){}

  /* reveal on scroll: only hide elements still below the fold, and reveal anything scrolled past */
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var els = $$('.sec-head, .guide-grid, .check-grid, .visit-grid, .pets, .season-tabs, .season-panel, .notes-grid, .area-grid, .faq-list, .contact-grid');
    var io = new IntersectionObserver(function(entries){ entries.forEach(function(en){
      if(en.isIntersecting || en.boundingClientRect.top < 0){ en.target.classList.add('in'); io.unobserve(en.target); }
    }); }, {rootMargin:'0px 0px -6% 0px', threshold:0});
    els.forEach(function(el){ if(el.getBoundingClientRect().top > window.innerHeight * 0.9){ el.classList.add('rv'); io.observe(el); } });
    var sweep = function(){ $$('.rv:not(.in)').forEach(function(el){ if(el.getBoundingClientRect().top < window.innerHeight){ el.classList.add('in'); io.unobserve(el); } }); };
    window.addEventListener('scroll', sweep, {passive:true});
    window.addEventListener('hashchange', function(){ setTimeout(sweep, 50); });
  }
})();
