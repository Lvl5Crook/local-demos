(function(){
  var form = document.getElementById('b-form');
  if(!form) return;
  var oType = document.getElementById('o-type');
  var oSize = document.getElementById('o-size');
  var oTown = document.getElementById('o-town');
  var oPhoto = document.getElementById('o-photo');
  var thumb = document.getElementById('slip-thumb');
  var url = null;
  function update(){
    var t = form.querySelector('input[name="ptype"]:checked');
    oType.textContent = t ? t.value : 'Choose a project type to start';
    var l = parseFloat(form.len.value), w = parseFloat(form.wid.value);
    if (l > 0 && w > 0) {
      var sq = Math.round(l * w);
      oSize.textContent = l + ' ft x ' + w + ' ft (about ' + sq.toLocaleString('en-US') + ' sq ft)';
    } else if (l > 0 || w > 0) {
      oSize.textContent = (l > 0 ? l : w) + ' ft, add the other side';
    } else {
      oSize.textContent = 'Not added yet';
    }
    oTown.textContent = form.town.value || 'Not chosen yet';
    var f = form.photo.files && form.photo.files[0];
    oPhoto.textContent = f ? f.name : 'None attached';
  }
  function renderThumb(){
    if (url) { URL.revokeObjectURL(url); url = null; }
    thumb.innerHTML = '';
    var f = form.photo.files && form.photo.files[0];
    if (f && /^image\//.test(f.type)) {
      url = URL.createObjectURL(f);
      var img = document.createElement('img');
      img.src = url; img.alt = 'Preview of your backyard photo'; img.width = 120; img.height = 90;
      thumb.appendChild(img);
    }
  }
  form.addEventListener('input', update);
  form.addEventListener('change', function(e){ if (e.target === form.photo) renderThumb(); update(); });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    update();
    if (window.matchMedia('(max-width: 959px)').matches) document.getElementById('slip').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  });
  update();
})();
