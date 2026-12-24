(function () {
  var form = document.getElementById('walkForm');
  var out = document.getElementById('walkPreviewText');
  if (!form || !out) return;

  function val(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function render() {
    var type = val('ptype');
    var town = (document.getElementById('town').value || '').trim();
    var desc = (document.getElementById('desc').value || '').trim();
    var win = val('win');
    if (!type && !town && !desc && !win) {
      out.textContent = 'Fill in the form to see how your walkthrough request would read.';
      return;
    }
    var lines = ['Walkthrough request for 812 Construction LLC'];
    lines.push('Project: ' + (type || 'Not chosen yet'));
    lines.push('Location: ' + (town || 'Not added yet'));
    lines.push('Details: ' + (desc || 'No description yet'));
    lines.push('Preferred window: ' + (win || 'Not chosen yet'));
    lines.push('The owner and his sons would personally come out to see the site.');
    out.textContent = lines.join('\n');
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
    var box = document.getElementById('walkPreview');
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
