(function(){
  // open-now (Central time)
  var el=document.getElementById('openNow');
  try{
    var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'}));
    var d=now.getDay(),m=now.getHours()*60+now.getMinutes();
    var open=(d>=1&&d<=5&&m>=480&&m<1020)||(d===6&&m>=480&&m<720);
    var nxt='';
    if(!open){
      var names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      for(var k=0;k<8;k++){var dd=(d+k)%7; if(dd===0) continue; if(k===0&&m>=480) continue;
        nxt=k===0?'today':(k===1?'tomorrow':names[dd]); break;}
    }
    el.textContent=open?(d===6?'Open now · till noon':'Open now · till 5 PM'):'Closed · opens 8 AM '+nxt;
    if(open) el.classList.add('is-open');
    document.querySelectorAll('.hours tr').forEach(function(r){ if(r.dataset.d.split(' ').indexOf(String(d))>-1) r.classList.add('today'); });
  }catch(e){}

  // size helper
  var w=32,h=80,kind='Slab';
  var ft=function(inches){return Math.floor(inches/12)+'\u2032'+(inches%12)+'\u2033';};
  var code=function(){return ''+Math.floor(w/12)+(w%12)+Math.floor(h/12)+(h%12);};
  function draw(){
    document.getElementById('wOut').textContent=w+'\u2033';
    document.getElementById('tagCode').textContent=code();
    document.getElementById('tagIn').textContent='('+w+'\u2033)';
    document.getElementById('tagSay').innerHTML='Ask for a <b>'+code()+'</b>: a '+ft(w)+' \u00d7 '+ft(h)+' door.';
    document.getElementById('kindTip').textContent= kind==='Slab'
      ? 'A slab drops into the frame you already have. Bring the old door\u2019s measurements and where the hinges sit.'
      : 'A pre-hung door comes already in its frame. Measure the rough opening in the wall, and bring which way the door swings.';
  }
  document.querySelectorAll('.dial-btn').forEach(function(b){b.addEventListener('click',function(){
    w=Math.min(36,Math.max(18,w+(+b.dataset.step)));draw();});});
  function seg(sel,cb){document.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){
    b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-checked','false');});
    b.setAttribute('aria-checked','true');cb(b);draw();});});}
  seg('[data-h]',function(b){h=+b.dataset.h;});
  seg('[data-kind]',function(b){kind=b.dataset.kind;});
  draw();

  // door list
  var list=[];
  var ol=document.getElementById('doorList');
  function render(){
    if(!list.length){ol.innerHTML='<li class="empty">Nothing yet. Use the tag finder above, or add a line here.</li>';}
    else ol.innerHTML=list.map(function(it,i){return '<li><span class="qty">'+it.q+'\u00d7</span><span class="what">'+it.c+'<small>'+it.t+'</small></span><button type="button" aria-label="Remove" data-i="'+i+'">\u00d7</button></li>';}).join('');
    var body='Hi Door Store, do you have these?\n'+list.map(function(it){return it.q+' x '+it.c+' ('+it.t+')';}).join('\n');
    document.getElementById('smsList').href='sms:+15123033667?&body='+encodeURIComponent(body);
    document.getElementById('mailList').href='mailto:info@doorstorebastrop.com?subject='+encodeURIComponent('Door list')+'&body='+encodeURIComponent(body);
  }
  ol.addEventListener('click',function(e){if(e.target.dataset.i){list.splice(+e.target.dataset.i,1);render();}});
  document.getElementById('addBtn').addEventListener('click',function(){
    list.push({q:1,c:code(),t:kind+', '+ft(w)+' \u00d7 '+ft(h)});render();
    document.getElementById('builders').scrollIntoView({behavior:'smooth'});
  });
  document.getElementById('quickAdd').addEventListener('submit',function(e){
    e.preventDefault();var c=document.getElementById('qCode').value.trim();
    if(!/^\d{4,5}$/.test(c)){document.getElementById('qCode').focus();return;}
    list.push({q:+document.getElementById('qQty').value||1,c:c,t:document.getElementById('qType').value});
    document.getElementById('qCode').value='';render();
  });
  render();
})();
