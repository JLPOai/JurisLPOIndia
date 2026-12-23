
/* Hero seal glides to the pointer on scroll, and glides home at the top */
(function(){
  if(matchMedia('(hover:none),(pointer:coarse)').matches) return;
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cur=null, mx=innerWidth*.72, my=innerHeight*.5, x=mx, y=my, p=0, raf=0, last=0, away=false, home=null;
  function hero(){return document.querySelector('.hero .seal');}
  function build(){
    var s=hero(); if(!s) return null;
    var c=document.createElement('div'); c.className='seal-cur'; c.setAttribute('aria-hidden','true');
    var k=s.cloneNode(true); k.classList.remove('gone'); c.appendChild(k); document.body.appendChild(c); return c;
  }
  function frame(now){
    raf=0; var dt=last?Math.min(.05,(now-last)/1000):1/60; last=now;
    var follow=1-Math.exp(-dt*16); x+=(mx-x)*follow; y+=(my-y)*follow;
    p=still?(away?1:0):Math.max(0,Math.min(1,p+(away?dt:-dt)/1.1));
    var s=hero(); if(s){var r=s.getBoundingClientRect(); home={x:r.left+r.width/2,y:Math.max(r.top+r.height/2,0),s:r.width/104};}
    var h=home||{x:x,y:y,s:1};
    var e=p*p*p*(p*(p*6-15)+10);
    var bow=(h.x<innerWidth/2?-1:1)*Math.sin(Math.PI*e)*90;
    var px=h.x+(x-h.x)*e, py=h.y+(y-h.y)*e+bow*.5, sc=h.s+(40/104-h.s)*e;
    cur.style.transform='translate3d('+(px+bow-52)+'px,'+(py-52)+'px,0) scale('+sc+')';
    var flying=away||p>0;
    cur.classList.toggle('on',flying); if(s) s.classList.toggle('gone',flying);
    if((away&&(p<1||Math.abs(mx-x)>.1||Math.abs(my-y)>.1))||(!away&&p>0)) raf=requestAnimationFrame(frame); else last=0;
  }
  function kick(){ if(cur&&!raf) raf=requestAnimationFrame(frame); }
  function chk(){
    if(!cur) cur=build(); if(!cur) return;
    var hs=hero(), hr=hs&&hs.getBoundingClientRect(), now=!hr||hr.bottom<0||hr.top>innerHeight;
    if(now&&!away&&p===0){x=mx;y=my;}
    away=now; if(away||p>0) kick();
  }
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(away)kick();},{passive:true});
  addEventListener('scroll',chk,{passive:true});
  addEventListener('hashchange',function(){home=null;setTimeout(chk,400);});
  setTimeout(chk,600);
})();
