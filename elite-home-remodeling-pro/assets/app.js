(function () {
  var form = document.getElementById('intakeForm');
  if (!form) return;
  var photos = document.getElementById('photos');
  var names = [];

  function set(id, text) { document.getElementById(id).textContent = text; }

  function render() {
    var kind = form.querySelector('input[name="kind"]:checked');
    var surf = Array.prototype.map.call(form.querySelectorAll('input[name="surf"]:checked'), function (c) { return c.value; });
    var room = (document.getElementById('room').value || '').trim();
    var town = document.getElementById('town').value;
    set('sKind', kind ? kind.value : 'Not chosen yet');
    set('sSurf', surf.length ? surf.join(', ') : 'None checked yet');
    set('sRoom', room || 'Not added yet');
    set('sTown', town || 'Not chosen yet');
    set('sPhotos', names.length ? names.length + (names.length === 1 ? ' photo: ' : ' photos: ') + names.join(', ') : 'None added');
  }

  photos.addEventListener('change', function () {
    names = Array.prototype.map.call(photos.files || [], function (f) { return f.name; });
    render();
  });
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
    document.querySelector('.summary').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  var bar = document.querySelector('.mobile-bar');
  var hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    bar.classList.add('bar-hidden');
    new IntersectionObserver(function (entries) {
      bar.classList.toggle('bar-hidden', entries[0].isIntersecting);
    }, { threshold: 0.05 }).observe(hero);
  }
})();
