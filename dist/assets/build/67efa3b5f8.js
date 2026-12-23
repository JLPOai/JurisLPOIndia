
(function(){
  var box=document.getElementById('fv'), v=document.getElementById('fvVideo'), shade=document.getElementById('fvShade'), pill=document.getElementById('fvPill');
  var btn=function(n){return box.querySelector('[data-fv="'+n+'"]');}, play=btn('play'), mute=btn('mute'), size=btn('size'), seek=box.querySelector('.fv-seek');
  var closed=false;
  var svg=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';};
  function paint(){
    play.innerHTML=svg(v.paused?'M7 4l13 8-13 8z':'M8 5v14M16 5v14'); play.setAttribute('aria-label',v.paused?'Play':'Pause');
    mute.innerHTML=svg(v.muted?'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6':'M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12'); mute.setAttribute('aria-label',v.muted?'Unmute':'Mute');
    var big=box.classList.contains('big');
    size.innerHTML=svg(big?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'); size.setAttribute('aria-label',big?'Make video smaller':'Make video bigger');
  }
  function start(){var p=v.play(); if(p&&p.catch) p.catch(paint);}
  function setBig(on){
    box.classList.toggle('big',on); shade.classList.toggle('on',on);
    if(on&&!box.classList.contains('empty')){v.muted=false;v.currentTime=0;start();} else if(!on) v.muted=true;
    paint();
  }
  function home(){var h=loc().replace(/^#\/?/,'').split('?')[0].replace(/\/$/,''); return h===''||h==='home';}
  function route(){
    var on=home();
    if(!on){setBig(false); v.pause();}
    box.hidden=!on||closed; pill.hidden=!on||!closed;
    if(on&&!closed&&!matchMedia('(prefers-reduced-motion:reduce)').matches) start();
    paint();
  }
  function toggle(){if(v.paused) start(); else v.pause();}
  play.addEventListener('click',toggle);
  mute.addEventListener('click',function(){v.muted=!v.muted;paint();});
  size.addEventListener('click',function(){setBig(!box.classList.contains('big'));});
  v.addEventListener('click',function(){if(box.classList.contains('big')) toggle(); else setBig(true);});
  box.querySelector('.fv-soon').addEventListener('click',function(){setBig(true);});
  box.querySelector('.fv-hello').addEventListener('click',function(){setBig(true);});
  box.querySelector('.fv-x').addEventListener('click',function(){
    if(box.classList.contains('big')){setBig(false);return;}
    closed=true;v.pause();route();
  });
  pill.addEventListener('click',function(){closed=false;route();});
  shade.addEventListener('click',function(){setBig(false);});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('big')) setBig(false);});
  v.addEventListener('play',paint); v.addEventListener('pause',paint);
  v.addEventListener('timeupdate',function(){if(v.duration) seek.value=v.currentTime/v.duration*1000;});
  seek.addEventListener('input',function(){if(v.duration) v.currentTime=seek.value/1000*v.duration;});
  function missing(){box.classList.add('empty');play.disabled=mute.disabled=seek.disabled=true;}
  v.addEventListener('error',missing); if(v.error||v.networkState===3) missing();
  addEventListener('hashchange',route);
  route();
})();
