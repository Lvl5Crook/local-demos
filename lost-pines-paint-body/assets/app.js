(function(){
  // before/after slider
  var r=document.getElementById('baRange'),st=document.getElementById('baStage');
  function set(v){st.style.setProperty('--x',v+'%')}
  if(r){r.addEventListener('input',function(){set(r.value)});set(r.value)}
  // open status (shop time = America/Chicago)
  var el=document.getElementById('status');
  try{
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var days={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6},d=days[o.weekday],h=(+o.hour%24)+(+o.minute)/60;
    var open=d>=1&&d<=5&&h>=8&&h<17;
    el.textContent=open?'Open now':(d>=1&&d<=5&&h<8?'Opens 8 AM':'Closed now');
    el.className='status '+(open?'open':'closed');
    var row=document.querySelector('#hours tr[data-d="'+d+'"]');if(row)row.classList.add('today');
  }catch(e){}
  // estimate builder
  var picked=[],box=document.getElementById('picked');
  function msg(){
    var veh=document.getElementById('veh').value.trim()||'(vehicle)';
    var pay=(document.querySelector('input[name=pay]:checked')||{}).value||'';
    var drv=document.getElementById('drive').checked?'It still drives.':'';
    return 'Hi Lost Pines, I’d like a free estimate. Vehicle: '+veh+'. Damage: '+(picked.length?picked.join(', '):'(see photos)')+'. '+pay+'. '+drv+' Photos attached.';
  }
  function upd(){
    box.innerHTML=picked.length?picked.map(function(z){return '<span class="pill">'+z+'</span>'}).join(''):'<span class="mono">No areas picked yet</span>';
    var m=encodeURIComponent(msg());
    document.getElementById('sendText').href='sms:+15123033780?&body='+m;
    document.getElementById('sendMail').href='mailto:lostpinescollisioncenter@gmail.com?subject='+encodeURIComponent('Estimate request')+'&body='+m;
  }
  document.querySelectorAll('#truck .zone').forEach(function(z){
    z.setAttribute('tabindex','0');z.setAttribute('role','button');z.setAttribute('aria-label',z.dataset.z);
    function t(){var n=z.dataset.z,i=picked.indexOf(n);if(i<0){picked.push(n);z.classList.add('on')}else{picked.splice(i,1);z.classList.remove('on')}upd()}
    z.addEventListener('click',t);z.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});
  });
  ['veh','drive'].forEach(function(id){document.getElementById(id).addEventListener('input',upd)});
  document.querySelectorAll('input[name=pay]').forEach(function(x){x.addEventListener('change',upd)});
  upd();
})();
