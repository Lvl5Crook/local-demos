(function(){
  /* open / closed badge (Central time). Hours: daily 6 AM - 2 PM. Confirm with the owner. */
  var el=document.getElementById('status');
  try{
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var h=+p.find(function(x){return x.type==='hour'}).value%24, m=+p.find(function(x){return x.type==='minute'}).value, t=h*60+m;
    if(t>=360&&t<840){el.textContent='Open now \u00b7 until 2 PM';el.className='tb-status open'}
    else if(t<360){el.textContent='Opens at 6 AM';el.className='tb-status closed'}
    else{el.textContent='Closed \u00b7 opens 6 AM';el.className='tb-status closed'}
  }catch(e){}

  /* order pad */
  var order=[],pad=document.getElementById('pad'),bar=document.getElementById('padBar'),
      list=document.getElementById('padList'),empty=document.getElementById('padEmpty'),say=document.getElementById('padSay');
  function money(n){return '$'+n.toFixed(2)}
  function render(){
    var total=0,count=0;list.innerHTML='';
    order.forEach(function(o,i){
      total+=o.price*o.q;count+=o.q;
      var li=document.createElement('li');
      li.innerHTML='<span class="q">'+o.q+'\u00d7</span><span class="n"></span><button type="button" aria-label="Remove one '+o.name.replace(/"/g,'')+'">\u2715</button>';
      li.querySelector('.n').textContent=o.name;
      li.querySelector('button').onclick=function(){o.q--;if(o.q<=0)order.splice(i,1);sync();render()};
      list.appendChild(li);
    });
    document.getElementById('padCount').textContent=count;
    document.getElementById('padTotal').textContent=money(total);
    document.getElementById('padTotalBar').textContent=money(total);
    empty.hidden=count>0;
    if(count){say.hidden=false;say.textContent='\u201cI\u2019ll have '+order.map(function(o){return (o.q>1?o.q+' ':'')+o.name}).join(', ')+'.\u201d'}else say.hidden=true;
  }
  function sync(){document.querySelectorAll('.line').forEach(function(b){b.classList.toggle('on',order.some(function(o){return o.name===b.dataset.name}))})}
  document.querySelectorAll('.line').forEach(function(b){
    b.addEventListener('click',function(){
      var f=order.find(function(o){return o.name===b.dataset.name});
      if(f)f.q++;else order.push({name:b.dataset.name,price:parseFloat(b.dataset.price),q:1});
      sync();render();
    });
  });
  bar.addEventListener('click',function(){var o=pad.classList.toggle('open');bar.setAttribute('aria-expanded',o)});
  document.getElementById('padClear').onclick=function(){order=[];sync();render()};
  render();
})();
