(function(){
  var D=window.CC||{};
  function ct(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'}))}
  var n=ct(),day=n.getDay(),mins=n.getHours()*60+n.getMinutes();
  function toM(t){var a=t.split(':');return +a[0]*60+ +a[1]}
  function fmt(t){var m=toM(t),h=Math.floor(m/60),mm=m%60,ap=h<12?'AM':'PM';h=h%12||12;return h+(mm?':'+String(mm).padStart(2,'0'):'')+' '+ap}
  function state(id){var b=D[id];if(!b||!b.hours)return{txt:'Books on theCut',in:false,today:false};
    var sl=b.hours[String(day)];if(!sl)return{txt:'Off today',in:false,today:false};
    for(var i=0;i<sl.length;i++){var a=toM(sl[i][0]),z=toM(sl[i][1]);
      if(mins>=a&&mins<z)return{txt:'In till '+fmt(sl[i][1]),in:true,today:true};
      if(mins<a)return{txt:'In at '+fmt(sl[i][0]),in:false,today:true};}
    return{txt:'Done today',in:false,today:false};}
  var first=null,inNow=[];
  document.querySelectorAll('.c-state').forEach(function(s){var st=state(s.dataset.state);s.textContent=st.txt;s.classList.toggle('in',st.in);
    if(st.in){inNow.push(D[s.dataset.state].name);if(!first)first=s.dataset.state}
    else if(st.today&&!first&&!inNow.length){}});
  if(!first){document.querySelectorAll('.c-state').forEach(function(s){if(!first&&state(s.dataset.state).today)first=s.dataset.state})}
  var who=document.getElementById('who');if(who)who.textContent=inNow.length?('In now: '+inNow.join(', ')):'';
  function pick(id,scroll){document.querySelectorAll('.chair').forEach(function(c){c.setAttribute('aria-pressed',c.dataset.b===id?'true':'false')});
    document.querySelectorAll('.panel').forEach(function(p){p.hidden=p.dataset.b!==id});
    if(scroll){var p=document.getElementById('p-'+id);if(p&&window.innerWidth<900)p.scrollIntoView({behavior:'smooth',block:'start'})}}
  document.querySelectorAll('.chair').forEach(function(c){c.addEventListener('click',function(){pick(c.dataset.b,true)})});
  document.querySelectorAll('.p-hours li').forEach(function(li){if(+li.dataset.d===day)li.classList.add('today')});
  pick(first||'juan',false);
})();
