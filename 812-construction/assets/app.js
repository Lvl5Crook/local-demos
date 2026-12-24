(function(){
  var form = document.getElementById('walk-form');
  if(!form) return;
  var empty = document.getElementById('ticket-empty');
  var lines = document.getElementById('ticket-lines');
  var out = {
    proj: document.getElementById('t-proj'),
    town: document.getElementById('t-town'),
    desc: document.getElementById('t-desc'),
    win: document.getElementById('t-win')
  };
  function val(name){ var el = form.querySelector('input[name="'+name+'"]:checked'); return el ? el.value : ''; }
  function update(force){
    var p = val('ptype'), t = form.town.value.trim(), d = form.desc.value.trim(), w = val('win');
    var any = p || t || d || w;
    if(!any && !force){ return; }
    empty.hidden = true; lines.hidden = false;
    out.proj.textContent = p || 'Not picked yet';
    out.town.textContent = t || 'Not added yet';
    out.desc.textContent = d || 'Not added yet';
    out.win.textContent = w || 'Not picked yet';
  }
  form.addEventListener('input', function(){ update(false); });
  form.addEventListener('change', function(){ update(false); });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    update(true);
    var pv = document.getElementById('ticket-preview');
    if (window.matchMedia('(max-width: 899px)').matches) pv.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  });
})();
