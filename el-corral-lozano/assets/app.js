(function(){
  var root=document.documentElement;
  // language toggle
  function setLang(l){root.setAttribute('data-lang',l);root.lang=l;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l?'true':'false')});
    try{localStorage.setItem('ecl-lang',l)}catch(e){} render();status();}
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.set)})});
  var saved=null;try{saved=localStorage.getItem('ecl-lang')}catch(e){}
  // open / closed (Central Time) Mon-Sat 7-15
  function ct(){var s=new Date().toLocaleString('en-US',{timeZone:'America/Chicago'});return new Date(s)}
  function status(){
    var n=ct(),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),es=root.getAttribute('data-lang')==='es';
    var el=document.getElementById('status'),t=document.getElementById('statusTxt');if(!el)return;
    var open=d!==0&&m>=420&&m<900;
    el.className='status '+(open?'open':'closed');
    if(open){var left=900-m;t.textContent=es?('Abierto ahora · hasta las 3 PM'):('Open now · until 3 PM');}
    else{var tom=(d===6&&m>=900)||d===0?(es?'el lunes':'Monday'):(m<420?(es?'hoy':'today'):(es?'mañana':'tomorrow'));
      t.textContent=es?('Cerrado · abrimos '+tom+' a las 7 AM'):('Closed · opens '+tom+' at 7 AM');}
    document.querySelectorAll('#hours li').forEach(function(li){li.classList.toggle('today',+li.dataset.d===d)});
  }
  // taco builder
  var picks=[],qty=1;
  var colors={papa:'#e9c46a',huevo:'#ffd84d',tocino:'#b5452f',frijoles:'#6b3f2a',chorizo:'#c8312b',queso:'#f6d25d',guisada:'#7a3b1f'};
  var esN={papa:'papa',huevo:'huevo',tocino:'tocino',frijoles:'frijoles',chorizo:'chorizo',queso:'queso',guisada:'carne guisada'};
  var enN={papa:'potato',huevo:'egg',tocino:'bacon',frijoles:'bean',chorizo:'chorizo',queso:'cheese',guisada:'carne guisada'};
  var numEs=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'];
  function list(a,and){if(a.length<2)return a.join('');return a.slice(0,-1).join(', ')+' '+and+' '+a[a.length-1]}
  function render(){
    var es=document.getElementById('orderEs'),en=document.getElementById('orderEn'),pile=document.getElementById('pile');if(!es)return;
    document.getElementById('qty').textContent=qty;
    pile.innerHTML='';picks.forEach(function(k){for(var i=0;i<3;i++){var b=document.createElement('i');b.style.background=colors[k];b.style.animationDelay=(i*60)+'ms';pile.appendChild(b)}});
    if(!picks.length){es.textContent='Escoge tus ingredientes…';en.textContent='Pick your fillings…';return}
    var e1=picks.map(function(k){return esN[k]}),e2=picks.map(function(k){return enN[k]});
    es.textContent='“'+(qty===1?'Uno':numEs[qty].charAt(0).toUpperCase()+numEs[qty].slice(1))+' de '+list(e1,'con')+', por favor.”';
    en.textContent='“'+qty+' '+list(e2,'and')+' taco'+(qty>1?'s':'')+', please.”';
  }
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
    var k=c.dataset.k,i=picks.indexOf(k);
    if(i>-1){picks.splice(i,1);c.setAttribute('aria-pressed','false')}else{if(picks.length>=4)return;picks.push(k);c.setAttribute('aria-pressed','true')}
    render();})});
  var mi=document.getElementById('qMinus'),pl=document.getElementById('qPlus');
  if(mi)mi.addEventListener('click',function(){qty=Math.max(1,qty-1);render()});
  if(pl)pl.addEventListener('click',function(){qty=Math.min(12,qty+1);render()});
  setLang(saved==='es'?'es':'en');
  setInterval(status,60000);
})();
