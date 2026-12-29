
/* Language button: the whole site, including text added later, is translated by Google Translate.
   Google's script is loaded only after a visitor picks another language. */
(function(){
  var L=window.JC_LANGS, cur=window.JC_LANG||'en', b=document.getElementById('langBtn'), m=document.getElementById('langMenu');
  document.getElementById('langNow').textContent=cur.split('-')[0].toUpperCase();
  m.innerHTML=L.map(function(l){return '<button type="button" lang="'+l[0]+'" data-l="'+l[0]+'"'+(l[0]===cur?' class="on" aria-current="true"':'')+'>'+l[1]+(l[1]!==l[2]?'<em lang="en">'+l[2]+'</em>':'')+'</button>';}).join('')+'<small>Machine translation by Google. The English text is the reference version.</small>';
  function open(on){m.hidden=!on;b.setAttribute('aria-expanded',on);}
  function clear(){ /* Google may set the cookie on the host and on each parent domain */
    var p=location.hostname.split('.'), end='=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT'; document.cookie='googtrans'+end;
    for(var i=0;i<p.length;i++){var d=p.slice(i).join('.');document.cookie='googtrans'+end+';domain='+d;document.cookie='googtrans'+end+';domain=.'+d;}
  }
  b.addEventListener('click',function(){open(m.hidden);});
  m.addEventListener('click',function(e){var x=e.target.closest('[data-l]');if(!x)return;var l=x.getAttribute('data-l');open(false);if(l===cur)return;
    clear();try{if(l==='en')localStorage.removeItem('jcLang');else localStorage.setItem('jcLang',l);}catch(err){}
    location.reload();});
  document.addEventListener('click',function(e){if(!e.target.closest('#lang'))open(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){open(false);b.focus();}});
  if(cur==='en') return;
  function fail(){window.JC_TOAST('Translation is not available right now. Showing the English site.');}
  window.jcTranslate=function(){
    new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'gt-host');
    /* the cookie normally starts the translation; if it was blocked, use Google's own list */
    var n=0, iv=setInterval(function(){
      var h=document.documentElement, c=document.querySelector('.goog-te-combo');
      if(/translated-/.test(h.className)){clearInterval(iv);return;}
      if(++n>6&&c&&c.options.length){c.value=cur;c.dispatchEvent(new Event('change'));}
      if(n>30){clearInterval(iv);fail();}
    },500);
  };
  var s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=jcTranslate';s.onerror=fail;document.body.appendChild(s);
})();
