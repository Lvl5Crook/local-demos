(function () {
  var form = document.getElementById('scopeForm');
  var status = document.getElementById('scopeStatus');
  var list = document.getElementById('scopeList');
  if (!form || !status || !list) return;

  function picked(name) {
    return form.querySelector('input[name="' + name + '"]:checked');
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
    var work = picked('work');
    var time = picked('time');
    var size = (document.getElementById('size').value || '').trim();
    var place = (document.getElementById('place').value || '').trim();
    list.innerHTML = '';
    status.className = 'sheet-status';

    if (!work && !time && !size && !place) {
      status.textContent = 'Choose a type of work to start.';
      return;
    }

    if (work && work.hasAttribute('data-excluded')) {
      status.className = 'sheet-status bad';
      status.textContent = '3 Bar Field Services is currently not able to do chainlink or wooden fences. Pick one of the ranch fence, structure, entrance, or land improvement options instead.';
      list.appendChild(row('Requested', work.value));
      list.appendChild(row('Fit', 'Not available right now'));
      return;
    }

    if (work) {
      status.className = 'sheet-status good';
      status.textContent = 'Good fit. ' + work.value + ' is work 3 Bar Field Services does.';
    } else {
      status.textContent = 'Choose a type of work to check the fit.';
    }
    list.appendChild(row('Work', work ? work.value : 'Not chosen yet'));
    list.appendChild(row('Length or size', size || 'Not added yet'));
    list.appendChild(row('Location', place || 'Not added yet'));
    list.appendChild(row('Timeline', time ? time.value : 'Not chosen yet'));
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
    document.getElementById('scopeOut').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
