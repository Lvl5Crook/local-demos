(function(){
  function ct(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'}))}
  var n=ct(),d=n.getDay(),m=n.getHours()*60+n.getMinutes();
  // open 3pm-midnight daily
  var on=m>=900, o=document.getElementById('open'),t=document.getElementById('openTxt');
  if(o){o.className='open '+(on?'on':'off');t.textContent=on?'Open now · till midnight':'Opens 3 PM today';}
  var rows=[].slice.call(document.querySelectorAll('.row')),dTag=document.getElementById('dTag'),dTxt=document.getElementById('dTxt');
  var names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function pick(day){rows.forEach(function(r){var me=+r.dataset.d===day;r.classList.toggle('sel',me);r.setAttribute('aria-pressed',me?'true':'false')});
    dTag.textContent=day===d?'Tonight':names[day];dTxt.textContent=(window.HB_WEEK||{})[day]||'';}
  rows.forEach(function(r){if(+r.dataset.d===d)r.classList.add('today');
    r.addEventListener('click',function(){pick(+r.dataset.d)});
    r.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick(+r.dataset.d)}})});
  pick(d);
  // .ics for Friday karaoke (time not published: all-evening event 8-11 PM placeholder? use all-day Friday)
  var b=document.getElementById('ics');
  if(b)b.addEventListener('click',function(){
    var f=ct();var add=(5-f.getDay()+7)%7;f.setDate(f.getDate()+add);
    var ymd=f.getFullYear()+String(f.getMonth()+1).padStart(2,'0')+String(f.getDate()).padStart(2,'0');
    var nx=new Date(f);nx.setDate(nx.getDate()+1);var ymd2=nx.getFullYear()+String(nx.getMonth()+1).padStart(2,'0')+String(nx.getDate()).padStart(2,'0');
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Huebels demo//EN','BEGIN:VEVENT','UID:huebels-karaoke@demo','DTSTAMP:'+ymd+'T000000Z',
      'DTSTART;VALUE=DATE:'+ymd,'DTEND;VALUE=DATE:'+ymd2,'RRULE:FREQ=WEEKLY;BYDAY=FR','SUMMARY:Karaoke night at Huebel\'s',
      'LOCATION:Huebel\'s Bier Garden\\, 207 NW 2nd St\\, Smithville\\, TX 78957','DESCRIPTION:Karaoke Friday nights. Free pool all day. Open 3 PM to midnight.','END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='huebels-friday-karaoke.ics';document.body.appendChild(a);a.click();a.remove();
  });
})();
