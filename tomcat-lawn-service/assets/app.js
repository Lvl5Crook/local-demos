(function () {
  var form = document.getElementById('routeForm');
  var body = document.getElementById('routePreview');
  var list = document.getElementById('routeList');
  if (!form || !body || !list) return;

  function picked(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function row(label, value) {
    var d = document.createElement('div');
    var dt = document.createElement('dt');
    var dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    d.appendChild(dt);
    d.appendChild(dd);
    return d;
  }

  function render() {
    var svc = picked('svc');
    var town = document.getElementById('town').value;
    var yard = picked('yard');
    list.innerHTML = '';
    if (!svc && !town && !yard) {
      body.textContent = 'Pick a service to start your lawn request.';
      return;
    }
    body.textContent = 'Hi TC, I would like to ask about ' + (svc ? svc.toLowerCase() : 'lawn care') + (town ? ' in ' + town : '') + '.';
    list.appendChild(row('Service', svc || 'Not chosen yet'));
    list.appendChild(row('Area', town || 'Not chosen yet'));
    list.appendChild(row('Yard size', yard || 'Not chosen yet'));
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
    document.querySelector('.note-card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
