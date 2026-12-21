(function(){
  var lang='en';
  // year list
  var yr=document.getElementById('yr'),y=new Date().getFullYear()+1;
  yr.innerHTML='<option value="">—</option>';for(var i=y;i>=1960;i--){yr.innerHTML+='<option>'+i+'</option>'}
  function L(en,es){return lang==='es'?es:en}
  function v(id){return (document.getElementById(id).value||'').trim()}
  function finder(){
    var Y=v('yr'),M=v('mk'),Md=v('md'),P=v('pt');
    var yy=Y?('’'+Y.slice(2)+' '):'';
    document.getElementById('w1').textContent=(yy+(M||L('ANY MAKE','MARCA'))).toUpperCase();
    document.getElementById('w2').textContent=(Md||L('MODEL ?','MODELO ?')).toUpperCase();
    document.getElementById('w3').textContent=((P||L('PART','PIEZA'))+' ?').toUpperCase();
    var msg=L('Hi Fidel’s, do you have this part? ','Hola Fidel’s, ¿tienen esta pieza? ')+[Y,M,Md].filter(Boolean).join(' ')+' — '+(P||L('(part)','(pieza)'))+'. '+L('Photo attached if I have one.','Mando foto si tengo.');
    document.getElementById('sendSms').href='sms:+15123032000?&body='+encodeURIComponent(msg);
  }
  document.getElementById('go').addEventListener('click',function(){var r=document.getElementById('result');r.hidden=false;finder();r.scrollIntoView({behavior:'smooth',block:'nearest'})});
  ['yr','mk','md','pt'].forEach(function(id){document.getElementById(id).addEventListener('input',function(){if(!document.getElementById('result').hidden)finder()})});
  function sell(){var sr=document.getElementById('sr'),sb=document.getElementById('sellSms');if(!sr||!sb)return;var m=L('Hi Fidel’s, I want to sell a car: ','Hola Fidel’s, quiero vender un carro: ')+(v('sv')||L('(year make model)','(año marca modelo)'))+'. '+L('Runs: ','¿Enciende?: ')+sr.selectedOptions[0].textContent+'. '+L('Photos attached.','Mando fotos.');
    sb.href='sms:+15123032000?&body='+encodeURIComponent(m)}
  ['sv','sr'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('input',sell)});sell();
  // language toggle
  var nodes=document.querySelectorAll('[data-es]');nodes.forEach(function(n){n.dataset.en=n.innerHTML});
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){
    lang=b.dataset.lang;document.documentElement.lang=lang;
    document.querySelectorAll('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    nodes.forEach(function(n){n.innerHTML=lang==='es'?n.dataset.es:n.dataset.en});
    if(!document.getElementById('result').hidden)finder();sell();status();
  })});
  // open status
  function status(){var el=document.getElementById('open');try{
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'numeric',hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});
    var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],h=+o.hour%24,on=d>=1&&d<=6&&h>=9&&h<18;
    el.textContent=on?L('Open now · till 6 PM','Abierto ahora · hasta las 6 PM'):L('Closed now · Mon–Sat 9–6','Cerrado ahora · lun–sáb 9–6');el.className='open '+(on?'on':'off')}catch(e){}}
  status();
})();
