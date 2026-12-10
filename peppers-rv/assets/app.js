(function(){
  var NIGHT=60,WEEK=250,XN=10,XW=20,XM=75,DEP=200;
  var st={mode:'night',n:3,p:2,m:580};
  var $=function(s){return document.querySelector(s)};
  var money=function(v){return '$'+v.toLocaleString('en-US')};
  function setMode(m){
    st.mode=m;
    $('#tabN').setAttribute('aria-selected',m==='night');
    $('#tabM').setAttribute('aria-selected',m==='month');
    $('#panelN').hidden=m!=='night'; $('#panelM').hidden=m!=='month';
    render();
  }
  function line(a,b){return '<li><span>'+a+'</span><b>'+b+'</b></li>'}
  function render(){
    $('#nOut').textContent=st.n;
    document.querySelectorAll('#pOut,.pOut2').forEach(function(o){o.textContent=st.p});
    var L='',tot=0,extra=Math.max(0,st.p-2),note;
    if(st.mode==='night'){
      var w=Math.floor(st.n/7),r=st.n%7,base=w*WEEK+Math.min(r*NIGHT,WEEK);
      if(w) L+=line(w+(w>1?' weeks':' week')+' × $250',money(w*WEEK));
      if(r) L+=line(r+(r>1?' nights':' night')+' × $60'+(r*NIGHT>WEEK?' (capped at a week)':''),money(Math.min(r*NIGHT,WEEK)));
      var ex=0;
      if(extra){ex=extra*(w*XW+Math.min(r*XN,XW));L+=line(extra+' extra '+(extra>1?'people':'person'),money(ex));}
      tot=base+ex;
      $('#totLbl').textContent='Estimated total';
      note='Nightly and weekly sites don’t include internet or cable. Check-in 3 PM, check-out noon.';
    }else{
      L+=line(st.m===580?'Monthly site, internet & cable':'Monthly site 1D–10D',money(st.m));
      if(extra) L+=line(extra+' extra '+(extra>1?'people':'person'),money(extra*XM));
      L+=line('Electric','billed separately');
      tot=st.m+extra*XM;
      $('#totLbl').textContent='Per month + electric';
      note='Plus a '+money(DEP)+' deposit. Email the office a photo of your RV before you book a monthly site.';
    }
    $('#lines').innerHTML=L; $('#tot').textContent=money(tot);
    $('#rnote').textContent=note+' Estimate from posted rates. The office has the final word.';
  }
  $('#tabN').addEventListener('click',function(){setMode('night')});
  $('#tabM').addEventListener('click',function(){setMode('month')});
  document.querySelectorAll('.st').forEach(function(b){b.addEventListener('click',function(){
    var k=b.dataset.k,d=+b.dataset.d;
    if(k==='n') st.n=Math.min(28,Math.max(1,st.n+d));
    if(k==='p') st.p=Math.min(8,Math.max(1,st.p+d));
    render();
  })});
  document.querySelectorAll('.pick button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.pick button').forEach(function(x){x.setAttribute('aria-checked',x===b)});
    st.m=+b.dataset.m; render();
  })});
  document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(){setMode(a.dataset.go)})});
  render();

  // map
  var card=$('#scT'),body=$('#scB'),on=null;
  function pick(g){
    if(on) on.classList.remove('on'); on=g; g.classList.add('on');
    var z=g.dataset.row;
    card.textContent=z==='drive'?'Along the entry drive':z==='inner'?'Inside the loop':'On the big loop';
    body.textContent=(z==='drive'?'Big pads lined with oaks on the way in. ':z==='inner'?'A short walk to the laundry, showers and pavilion. ':'Room to spread out, close to the office. ')+'Every site: 20/30/50 amp, water, sewer and garbage. Call the office to ask which sites are open.';
  }
  document.querySelectorAll('.pad').forEach(function(g){
    g.addEventListener('click',function(){pick(g)});
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g)}});
  });
  $('#shadeT').addEventListener('change',function(e){$('#mapWrap').classList.toggle('shade-on',e.target.checked)});
})();
