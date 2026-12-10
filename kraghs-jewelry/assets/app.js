(function(){
  // open status (Central)
  try{
    var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'}));
    var d=now.getDay(),m=now.getHours()*60+now.getMinutes();
    var close=d>=1&&d<=5?1080:(d===6?900:0);
    var st=document.getElementById('status');
    if(close&&m>=540&&m<close){st.textContent='Open now · till '+(close===1080?'6 PM':'3 PM');st.classList.add('open');}
    else{var nx=(close&&m<540)?'today':(d===6?'Monday':(d===0?'tomorrow':'tomorrow'));if(d===5&&m>=1080)nx='Saturday';st.textContent='Closed · opens 9 AM '+nx;}
    document.querySelectorAll('.hrs tr').forEach(function(r){if(r.dataset.d.split(' ').indexOf(String(d))>-1)r.classList.add('today');});
  }catch(e){}

  var JOBS={
    ring:{label:'Ring',jobs:{
      'Resize':{bring:['The ring','A ring that fits the same finger, if you have one'],know:['Most metals can be sized up or down in-house']},
      'Loose or missing stone':{bring:['The ring, and the stone if it fell out','Keep it in a bag, not your pocket'],know:['We set all types of stones and shapes','Accent or center stones can be replaced to fit your budget']},
      'Worn or bent setting':{bring:['The ring','Stop wearing it until it’s checked, so a stone isn’t lost'],know:['A free cleaning and inspection shows what it needs']},
      'Engrave it':{bring:['The ring','The exact words or date, spelled out'],know:['Laser engraving fits even the inside of a band']}
    }},
    chain:{label:'Chain or bracelet',jobs:{
      'Broken chain':{bring:['Every piece of the chain','The clasp, even if it’s bent'],know:['Repairs are done in-house, not shipped out']},
      'Shorten or lengthen':{bring:['The piece','The length you want, in inches'],know:['Necklaces and bracelets can be altered to fit']},
      'Clasp replacement':{bring:['The piece'],know:['Ask about same-day options at the counter']}
    }},
    watch:{label:'Watch',jobs:{
      'New battery':{bring:['The watch'],know:['Most watch batteries, bought here or not','Usually a quick stop']},
      'Not keeping time':{bring:['The watch','Any papers or the original box, if you have them'],know:['From a tiny fix to a full overhaul']},
      'Band or link sizing':{bring:['The watch and any extra links'],know:['Ask at the counter']}
    }},
    earring:{label:'Earrings or pendant',jobs:{
      'Broken post or back':{bring:['Both earrings, so they match'],know:['Repairs are done in-house']},
      'Loose stone':{bring:['The piece and the stone, if it came out'],know:['We set all types of stones and shapes']},
      'Engrave a pendant':{bring:['The pendant','Your words, date, or logo'],know:['Detailed laser engraving made to last']}
    }},
    heirloom:{label:'Heirloom',jobs:{
      'Restore it':{bring:['The piece','Any old photos of how it used to look'],know:['Vintage and heirloom restoration in-house']},
      'Redesign it':{bring:['The piece and any family stones','A sketch or a photo of a style you like'],know:['Free design consultation','You approve a render before anything is made']},
      'Appraisal':{bring:['The piece, the day before your appointment'],know:['A GIA-certified gemologist visits about monthly, by appointment','Ready for pickup the day after']}
    }}
  };
  var item='ring',job=null;
  var itemsEl=document.getElementById('items'),jobsEl=document.getElementById('jobs');
  function drawJobs(){
    var js=Object.keys(JOBS[item].jobs); if(js.indexOf(job)<0) job=js[0];
    jobsEl.innerHTML=js.map(function(j){return '<button type="button" aria-pressed="'+(j===job)+'" data-job="'+j+'">'+j+'</button>';}).join('');
    drawTicket();
  }
  function drawTicket(){
    var o=JOBS[item].jobs[job];
    document.getElementById('tItem').textContent=JOBS[item].label;
    document.getElementById('tJob').textContent=job;
    document.getElementById('tBring').innerHTML=o.bring.map(function(x){return '<li>'+x+'</li>';}).join('');
    var know=o.know.concat(['Free cleaning and inspection while you’re here']);
    document.getElementById('tKnow').innerHTML=know.map(function(x){return '<li>'+x+'</li>';}).join('');
    var body='Hi Kragh\u2019s! I have a '+JOBS[item].label.toLowerCase()+' that needs: '+job.toLowerCase()+'. Here\u2019s a photo:';
    document.getElementById('textPhoto').href='sms:+15123212351?&body='+encodeURIComponent(body);
  }
  itemsEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;item=b.dataset.item;
    itemsEl.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});drawJobs();});
  jobsEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;job=b.dataset.job;
    jobsEl.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});drawTicket();});
  document.getElementById('printIt').addEventListener('click',function(){window.print();});
  drawJobs();
})();
