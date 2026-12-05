
  var lb=document.getElementById('lb'), lbImg=lb.querySelector('img');
  document.querySelectorAll('.pic img').forEach(function(im){ im.addEventListener('click',function(){ lbImg.src=im.getAttribute('data-full'); lbImg.alt=im.alt; lb.classList.add('on'); }); });
  lb.addEventListener('click',function(){ lb.classList.remove('on'); });

  var track=document.querySelector('.track'), slides=[].slice.call(document.querySelectorAll('.slide')),
      prev=document.querySelector('.prev'), next=document.querySelector('.next'),
      dots=document.querySelector('.dots'), count=document.querySelector('.count'), i=0;
  slides.forEach(function(s,k){ var b=document.createElement('button'); b.setAttribute('aria-label','Slide '+(k+1)); b.onclick=function(){go(k);}; dots.appendChild(b); });
  function go(k){ i=Math.max(0,Math.min(slides.length-1,k)); track.style.transform='translateX('+(-100*i)+'%)';
    [].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i);});
    prev.disabled=i===0; next.disabled=i===slides.length-1; count.textContent=(i+1)+' / '+slides.length;
    slides.forEach(function(s,j){ s.setAttribute('aria-hidden', j!==i); s.querySelectorAll('video').forEach(function(v){ if(j===i){v.play&&v.play().catch(function(){});} else {v.pause();} }); });
    history.replaceState(null,'','#'+(i+1)); }
  prev.onclick=function(){go(i-1);}; next.onclick=function(){go(i+1);};
  document.addEventListener('keydown',function(e){ if(lb.classList.contains('on')){ if(e.key==='Escape') lb.classList.remove('on'); return; }
    if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();go(i+1);} if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(i-1);} if(e.key==='Home')go(0); if(e.key==='End')go(slides.length-1); });
  var x0=null,y0=null; document.querySelector('.deck').addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  document.querySelector('.deck').addEventListener('touchend',function(e){ if(x0===null)return; var dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)) go(i+(dx<0?1:-1)); x0=null; },{passive:true});
  window.addEventListener('hashchange',function(){ var k=(parseInt(location.hash.slice(1),10)||1)-1; if(k!==i) go(k); });
  go((parseInt(location.hash.slice(1),10)||1)-1);
