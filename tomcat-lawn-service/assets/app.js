(function(){
  var form = document.getElementById('route-form');
  if(!form) return;
  var svc = document.getElementById('h-svc');
  var town = document.getElementById('h-town');
  var yard = document.getElementById('h-yard');
  var msg = document.getElementById('h-msg');
  function pick(n){ var el = form.querySelector('input[name="'+n+'"]:checked'); return el ? el.value : ''; }
  function update(){
    var s = pick('svc'), t = form.town.value, y = pick('yard');
    svc.textContent = s || 'Pick a service';
    town.textContent = t || 'Pick a town';
    yard.textContent = y ? y + ' yard' : 'Pick a yard size';
    if (s && t && y) {
      msg.textContent = 'Hi TC, I would like ' + s.toLowerCase() + ' for a ' + y.toLowerCase() + ' yard in ' + t + '. Can you let me know about your route?';
    } else {
      msg.textContent = 'Fill in the three picks and your note shows up here.';
    }
  }
  form.addEventListener('change', update);
  form.addEventListener('submit', function(e){
    e.preventDefault();
    update();
    if (window.matchMedia('(max-width: 899px)').matches) document.getElementById('hanger').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'center'});
  });
  update();
})();
