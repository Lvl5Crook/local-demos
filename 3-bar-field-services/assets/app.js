(function(){
  var form = document.getElementById('scope-form');
  if(!form) return;
  var status = document.getElementById('sheet-status');
  var flag = document.getElementById('sheet-flag');
  var oWork = document.getElementById('s-work');
  var oSize = document.getElementById('s-size');
  var oTime = document.getElementById('s-time');
  function checked(n){ return Array.prototype.slice.call(form.querySelectorAll('input[name="'+n+'"]:checked')); }
  function radio(n){ var el = form.querySelector('input[name="'+n+'"]:checked'); return el ? el.value : ''; }
  function update(){
    var all = checked('work');
    var ok = all.filter(function(i){ return !i.dataset.excluded; }).map(function(i){ return i.value; });
    var no = all.filter(function(i){ return i.dataset.excluded; }).map(function(i){ return i.value; });
    var size = radio('size'), time = radio('time');
    oWork.textContent = ok.length ? ok.join(', ') : 'None picked yet';
    oSize.textContent = size || 'Not picked yet';
    oTime.textContent = time || 'Not picked yet';
    if (!all.length) {
      status.textContent = 'Choose a type of work to start.'; status.dataset.state = 'empty';
    } else if (no.length && !ok.length) {
      status.textContent = 'Not a fit right now.'; status.dataset.state = 'flag';
    } else if (no.length) {
      status.textContent = 'Partly a fit. Some picks are not offered.'; status.dataset.state = 'flag';
    } else if (ok.length && size && time) {
      status.textContent = 'Looks like a fit for 3 Bar.'; status.dataset.state = 'ok';
    } else {
      status.textContent = 'Good start. Add size and timeline.'; status.dataset.state = 'empty';
    }
    if (no.length) {
      flag.hidden = false;
      flag.textContent = no.join(' and ') + ': 3 Bar Field Services is currently not able to do chainlink or wooden fences. Those picks are left off the scope sheet.';
    } else {
      flag.hidden = true; flag.textContent = '';
    }
  }
  form.addEventListener('change', update);
  form.addEventListener('submit', function(e){
    e.preventDefault();
    update();
    if (window.matchMedia('(max-width: 919px)').matches) document.getElementById('sheet').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  });
  update();
})();
