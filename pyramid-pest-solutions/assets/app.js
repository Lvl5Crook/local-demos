(function(){
  var b=document.body,btns=[document.getElementById('uvBtn'),document.getElementById('uvBig'),document.getElementById('uvDock')];
  var toast=document.getElementById('toast'),fc=document.getElementById('fc'),tt;
  function say(t){toast.textContent=t;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2600)}
  function setUV(on){b.classList.toggle('uv',on);btns.forEach(function(x){if(x)x.setAttribute('aria-pressed',on)});
    document.getElementById('uvBig').textContent=on?'Turn the blacklight off':'Turn on the blacklight';
    document.querySelector('meta[name=theme-color]').content=on?'#07031a':'#0b0b0a';
    if(on)say('Blacklight on. Scroll and tap the glowing scorpions.')}
  btns.forEach(function(x){if(x)x.addEventListener('click',function(){setUV(!b.classList.contains('uv'))})});
  var all=document.querySelectorAll('[data-sc]'),n=0;
  all.forEach(function(s){s.setAttribute('role','button');s.setAttribute('aria-label','Hidden scorpion');
    s.addEventListener('click',function(){if(!b.classList.contains('uv')||s.classList.contains('got'))return;s.classList.add('got');n++;fc.textContent=n;
      say(n<all.length?('Got one. '+(all.length-n)+' to go.'):'All '+all.length+' found. If you’re finding them at home, call Kaream.')})});
  try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short'}).format(new Date());
    var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[p];var r=document.querySelector('#hours tr[data-d="'+d+'"]');if(r)r.classList.add('today')}catch(e){}
})();
