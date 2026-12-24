(function(){
  var form = document.getElementById('intake-form');
  if(!form) return;
  var o = {
    kind: document.getElementById('o-kind'),
    surf: document.getElementById('o-surf'),
    room: document.getElementById('o-room'),
    town: document.getElementById('o-town'),
    photos: document.getElementById('o-photos'),
    lang: document.getElementById('o-lang')
  };
  var thumbs = document.getElementById('thumbs');
  var urls = [];
  function radio(n){ var el = form.querySelector('input[name="'+n+'"]:checked'); return el ? el.value : ''; }
  function update(){
    var surfs = Array.prototype.slice.call(form.querySelectorAll('input[name="surf"]:checked')).map(function(i){ return i.value; });
    o.kind.textContent = radio('kind') || 'Not chosen yet';
    o.surf.textContent = surfs.length ? surfs.join(', ') : 'None checked yet';
    o.room.textContent = form.room.value || 'Not chosen yet';
    o.town.textContent = form.town.value || 'Not chosen yet';
    o.lang.textContent = radio('lang') || 'No preference';
    var files = Array.prototype.slice.call(form.photos.files || []);
    o.photos.textContent = files.length ? files.length + (files.length === 1 ? ' photo added' : ' photos added') : 'None added';
  }
  function renderThumbs(){
    urls.forEach(function(u){ URL.revokeObjectURL(u); });
    urls = [];
    thumbs.innerHTML = '';
    Array.prototype.slice.call(form.photos.files || []).slice(0, 6).forEach(function(f){
      if (!/^image\//.test(f.type)) return;
      var u = URL.createObjectURL(f); urls.push(u);
      var img = document.createElement('img');
      img.src = u; img.alt = 'Preview of ' + f.name; img.width = 72; img.height = 72;
      thumbs.appendChild(img);
    });
  }
  form.addEventListener('change', function(e){
    if (e.target === form.photos) renderThumbs();
    update();
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    update();
    if (window.matchMedia('(max-width: 959px)').matches) document.getElementById('sheet').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  });
  update();
})();
