(function () {
  var form = document.getElementById('planForm');
  if (!form) return;
  var main = document.getElementById('ppMain');
  var dims = document.getElementById('ppDims');
  var photo = document.getElementById('photo');
  var photoName = '';

  function render() {
    var type = form.querySelector('input[name="ptype"]:checked');
    var len = parseFloat(document.getElementById('len').value);
    var wid = parseFloat(document.getElementById('wid').value);
    var town = document.getElementById('town').value;

    if (!type && !town && !(len > 0) && !(wid > 0) && !photoName) {
      main.textContent = 'Choose a project type to start.';
      dims.hidden = true;
      return;
    }
    var s = 'Free estimate request: ' + (type ? type.value.toLowerCase() : 'outdoor project');
    if (town) s += ' in ' + town;
    if (photoName) s += ', with backyard photo ' + photoName;
    s += '.';
    main.textContent = s;

    if (len > 0 && wid > 0) {
      var sq = Math.round(len * wid);
      dims.textContent = 'About ' + len + ' ft x ' + wid + ' ft (' + sq.toLocaleString('en-US') + ' sq ft)';
      dims.hidden = false;
    } else if (len > 0 || wid > 0) {
      dims.textContent = 'Add both length and width to show the approximate area';
      dims.hidden = false;
    } else {
      dims.hidden = true;
    }
  }

  photo.addEventListener('change', function () {
    photoName = photo.files && photo.files[0] ? photo.files[0].name : '';
    render();
  });
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
    document.querySelector('.plan-preview').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
