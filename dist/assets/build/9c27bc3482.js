
(function(){
  /* Each situation lists specific needs: [label, service slug]. Slugs match the site's own pages. */
  var T=[
    {t:"Starting or setting up a business",h:"Companies, entities and licences",o:[
      ["Register a company in India","startup-incorporation"],
      ["Set up in India from abroad","india-entry-services-business-setup"],
      ["Take my business overseas","global-business-setup"],
      ["Licensing for a fintech or NBFC","nbfc-fintech-advisory-services"],
      ["Agreement between co-founders","founder-agreements"]]},
    {t:"Tax, GST or accounts",h:"Returns, planning and audits",o:[
      ["GST registration or returns","gst-registration-returns"],
      ["Income tax returns or assessment","income-tax-compliance"],
      ["TDS compliance","tds-compliance"],
      ["Tax planning or advice","tax-planning"],
      ["Company tax","corporate-tax"],
      ["Tax across borders","international-taxation"],
      ["Tax notice or appeal","tax-litigation-support"],
      ["Accounts, audit or assurance","accounting-auditing-assurance"]]},
    {t:"Protecting a name, idea or creation",h:"Trademarks, copyright, patents and designs",o:[
      ["My brand name or logo","trademark-registration"],
      ["A book, film, music or software","copyright-registration"],
      ["An invention","patent-filing"],
      ["The look of a product","design-registration"],
      ["Someone is copying my work","ip-protection"]]},
    {t:"A dispute, notice or court case",h:"Courts, tribunals and recovery",o:[
      ["A case before a court or tribunal","litigation-dispute-resolution"],
      ["A tax notice or appeal","tax-litigation-support"],
      ["A company in financial distress","insolvency-resolution-services"],
      ["A contract that may go wrong","contracts-drafting-negotiation"]]},
    {t:"A deal, contract or investment",h:"Mergers, agreements and funding",o:[
      ["Buying, selling or merging a business","mergers-acquisitions"],
      ["Drafting or negotiating a contract","contracts-drafting-negotiation"],
      ["Raising money from investors","investor-funding-advisory"],
      ["Structuring a transaction","corporate-transaction-advisory"],
      ["Checking a business before I invest","risk-assurance-due-diligence"]]},
    {t:"Keeping my company compliant",h:"Filings, records and legal paperwork",o:[
      ["Annual filings and board records","company-law-secretarial-compliances"],
      ["Compliance for a start-up","startup-compliance"],
      ["Legal documents and policies","legal-documentation"],
      ["A risk or compliance review","risk-assurance-due-diligence"],
      ["Rules for a regulated business","nbfc-fintech-advisory-services"]]}
  ];
  var URG=[
    {k:"explore",t:"I am only exploring",h:"I want to read about the service first"},
    {k:"soon",t:"I need help in the next few weeks",h:"I would like to discuss my matter"},
    {k:"urgent",t:"It is urgent, or I have a notice",h:"I need to speak to someone now"}
  ];
  var PHONE="+91-11-4155 5096", TEL="tel:+911141555096", WA="https://wa.me/917678541283";
  var ROM=["I","II","III"], ARROW="&rarr;";
  var $=function(i){return document.getElementById(i);};
  var btn=$("qBtn"),bub=$("qBub"),qs=$("quest"),body=$("qBody"),chap=$("qChap"),fill=$("qFill"),back=$("qBack"),again=$("qRestart"),card=$("qCard");
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var path=[], busy=false, quiet=false, needleA=0, lastFocus=null, timers=[];

  var DIAL='<svg class="d-svg" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor">'+
    '<circle cx="200" cy="200" r="160" stroke-opacity=".4" stroke-dasharray="1 5"/>'+
    '<circle cx="200" cy="200" r="124" stroke-width="8" stroke-opacity=".45" stroke-dasharray="1.2 10.75"/>'+
    '<circle class="d-spin" cx="200" cy="200" r="112" stroke-opacity=".6" stroke-dasharray="3 9"/>'+
    '<circle class="d-spin2" cx="200" cy="200" r="186" stroke-opacity=".28" stroke-dasharray="2 14"/></svg>';
  var STAMP='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="qStampPath" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"/>'+
    '<filter id="qRough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></defs>'+
    '<g filter="url(#qRough)"><circle class="o" cx="50" cy="50" r="47"/><circle class="i" cx="50" cy="50" r="43"/><circle class="i" cx="50" cy="50" r="27"/>'+
    '<text class="t"><textPath href="#qStampPath">JURIS CONSULTANTS ✦ SELECTED ✦ </textPath></text><text class="j" x="50" y="61">J</text></g></svg>';

  function D(ms){return reduce?Math.min(ms,150):ms;}
  function later(fn,ms){timers.push(setTimeout(fn,D(ms)));}
  function clearT(){timers.forEach(clearTimeout);timers=[];}
  function log(a,d){try{(window.dataLayer=window.dataLayer||[]).push({event:"quest_"+a,detail:d||""});}catch(e){}}
  function svc(slug){try{return window.JC_SVC?window.JC_SVC(slug):null;}catch(e){return null;}}
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}

  /* The three dials, from broad to specific. Returns null once all three are stamped. */
  function level(){
    var n=path.length;
    if(n===0) return {c:"Chapter I · The matter",pct:18,q:"What is on your desk?",s:"Choose the closest match",list:T.map(function(x){return {t:x.t,h:x.h};})};
    if(n===1){var x=T[path[0].i], l=x.o.map(function(o){return {t:o[0],h:""};}); l.push({t:"I am not sure which one fits",h:"We will point you to the right team"});
      return {c:"Chapter II · The details",pct:48,q:"Which one fits best?",s:x.t,list:l};}
    if(n===2) return {c:"Chapter III · The timing",pct:78,q:"How soon do you need to move?",s:"This sets your first next step",list:URG.map(function(u){return {t:u.t,h:u.h};})};
    return null;
  }
  function dial(lv){
    var n=lv.list.length, h='<div class="d-stage" data-q="'+esc(lv.q)+'" data-s="'+esc(lv.s)+'" data-k="'+ROM[path.length]+'"><div class="d-dial">'+DIAL+'<div class="d-needle"></div>'+
      '<div class="d-hub"><span class="d-hk">Chapter '+ROM[path.length]+'</span><b class="d-ht'+(lv.q.length>28?" sm":"")+'">'+lv.q+'</b><span class="d-hs">'+esc(lv.s)+'</span></div></div><div class="d-nodes">';
    lv.list.forEach(function(it,i){
      var a=-90+360*i/n, r=a*Math.PI/180, c=Math.cos(r), s=Math.sin(r), side=Math.abs(c)<.3?(s<0?"t":"b"):(c>0?"r":"l");
      h+='<button type="button" class="d-node '+side+'" style="left:'+(50+40*c).toFixed(2)+'%;top:'+(50+40*s).toFixed(2)+'%;--i:'+i+'" data-i="'+i+'" data-a="'+a.toFixed(1)+'" aria-label="'+esc(it.t)+'">'+
        '<span class="no">'+(i+1)+'</span><span class="lb"><strong>'+it.t+'</strong>'+(it.h?'<small>'+it.h+'</small>':'')+'</span></button>';
    });
    return h+'</div><div class="d-stamp" aria-hidden="true">'+STAMP+'</div></div>';
  }
  function trail(){
    var h='<div class="d-trail">';
    path.forEach(function(p,i){h+='<button type="button" class="d-chip'+(i===path.length-1?" new":"")+'" data-lv="'+i+'" title="Go back to this step"><span class="cs">'+ROM[i]+'</span><span class="ct">'+esc(p.label)+'</span></button>';});
    if(!path.length) h+='<button type="button" class="d-fvb" data-founder="1"><span><svg viewBox="0 0 24 24"><path d="M5 3l15 9-15 9z"/></svg></span>Meet our founder</button>';
    return h+'</div>';
  }
  function result(){
    var p=path[1]&&path[1].p, u=path[2]&&path[2].k, s=p?svc(p[1]):null;
    var title=p?(s&&s.title?s.title:p[0]):"Our team will route it for you";
    var blurb=s&&s.short?s.short:(p?"Our team can walk you through this service and what it involves.":"Tell us briefly about your matter and it will be passed to the right practice.");
    var link=p?hrefOf(p[1]):"#/practice-areas", ask=p?"#/contact?area="+p[1]:"#/contact";
    var rd=p?"Read about this service":"Browse all services";
    var read='<a class="g" href="'+link+'" data-close="1">'+rd+" "+ARROW+"</a>", cta;
    if(u==="urgent") cta='<a href="'+TEL+'">Call '+PHONE+'</a><a class="g" href="'+WA+'" target="_blank" rel="noopener">WhatsApp us</a>'+read;
    else if(u==="soon") cta='<a href="'+ask+'" data-close="1">Discuss your matter '+ARROW+'</a>'+read;
    else cta='<a href="'+link+'" data-close="1">'+rd+" "+ARROW+'</a><a class="g" href="'+ask+'" data-close="1">Ask a question</a>';
    return '<div class="q-step"><svg class="q-seal" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="42"/><circle cx="45" cy="45" r="36" stroke-dasharray="2 4"/><text x="45" y="56">J</text></svg>'+
      '<h2>Your matter is <em>routed.</em></h2><p class="q-lead">Based on your answers, this is the best place to start.</p>'+
      '<div class="q-res"><span class="k">Recommended</span><h3>'+title+'</h3><p>'+blurb+'</p></div><div class="q-cta">'+cta+'</div></div>';
  }
  function render(){
    busy=false; clearT(); needleA=0;
    var lv=level();
    if(lv){chap.textContent=lv.c; fill.style.width=lv.pct+"%"; body.innerHTML=trail()+dial(lv);}
    else{chap.textContent="Your file is routed"; fill.style.width="100%"; body.innerHTML=trail()+result();}
    back.hidden=again.hidden=!path.length;
    card.scrollTop=0;
    var f=body.querySelector(".d-node,.q-cta a"); if(f){quiet=true; f.focus({preventScroll:true}); quiet=false;}
    log("view",path.length);
  }

  /* Hub text and needle follow the pointer or keyboard focus. */
  function hubSet(t,s,k){
    var hb=body.querySelector(".d-hub"); if(!hb) return;
    hb.querySelector(".d-hk").textContent=k; var ht=hb.querySelector(".d-ht"); ht.textContent=t; ht.classList.toggle("sm",t.length>28);
    hb.querySelector(".d-hs").textContent=s||""; hb.classList.remove("swap"); void hb.offsetWidth; hb.classList.add("swap");
  }
  function aim(a){
    var nd=body.querySelector(".d-needle"); if(!nd) return;
    var t=a+90, d=(((t-needleA)%360)+540)%360-180; needleA+=d; nd.style.transform="rotate("+needleA+"deg)"; nd.classList.add("on");
  }
  function preview(node){
    if(busy||quiet||!node) return;
    var lv=level(), i=+node.getAttribute("data-i"), it=lv.list[i];
    hubSet(it.t,it.h,"Option "+(i+1)); aim(+node.getAttribute("data-a"));
  }
  function restore(){
    if(busy) return; var st=body.querySelector(".d-stage"); if(!st) return;
    hubSet(st.getAttribute("data-q"),st.getAttribute("data-s"),"Chapter "+st.getAttribute("data-k"));
    var nd=body.querySelector(".d-needle"); if(nd) nd.classList.remove("on");
  }

  /* Choosing: aim, stamp slams onto the option, dial turns away, the next dial unfolds. */
  function choose(node){
    if(busy) return; busy=true;
    var i=+node.getAttribute("data-i"), it=level().list[i];
    var stage=body.querySelector(".d-stage"), stamp=stage.querySelector(".d-stamp");
    stage.classList.add("locked"); node.classList.add("sel");
    hubSet(it.t,"Noted","Chapter "+ROM[path.length]); aim(+node.getAttribute("data-a"));
    var s=stage.getBoundingClientRect(), r=node.querySelector(".no").getBoundingClientRect();
    stamp.style.left=(r.left+r.width/2-s.left)+"px"; stamp.style.top=(r.top+r.height/2-s.top)+"px";
    stamp.classList.remove("go"); void stamp.offsetWidth; stamp.classList.add("go");
    later(function(){stage.classList.add("hit");},300);
    later(function(){stage.classList.add("out");},1300);
    later(function(){commit(i,it);},1770);
  }
  function commit(i,it){
    var n=path.length, e={i:i,label:it.t};
    if(n===0) log("situation",T[i].t);
    else if(n===1){var o=T[path[0].i].o[i]||null; e.p=o; e.label=o?o[0]:"Not sure yet"; log("need",o?o[1]:"unsure");}
    else{e.k=URG[i].k; log("urgency",e.k);}
    path.push(e); render();
  }

  function open(){
    if(!qs.hidden) return;
    lastFocus=document.activeElement; path=[];
    qs.hidden=false; btn.hidden=true; bub.hidden=true; document.documentElement.style.overflow="hidden";
    try{localStorage.setItem("jc-quest-seen","1");}catch(e){}
    render(); log("open");
  }
  /* On the home page the guide lives in the hero as a dial, so the floating button stays hidden there. */
  function onHome(){var h=loc().replace(/^#\/?/,"").split("?")[0].replace(/\/$/,"");return h===""||h==="home";}
  function syncBtn(){btn.hidden=!qs.hidden||onHome(); if(onHome()) bub.hidden=true;}
  addEventListener("hashchange",syncBtn); syncBtn();
  window.JCQuest={open:function(i){open(); if(i!=null&&T[i]){path=[{i:i,label:T[i].t}]; log("situation",T[i].t); render();}}};
  function close(){
    clearT(); busy=false; qs.hidden=true; btn.hidden=onHome(); document.documentElement.style.overflow="";
    if(lastFocus&&lastFocus.focus) lastFocus.focus({preventScroll:true});
  }
  function founder(){
    close();
    var home=function(){var h=loc().replace(/^#\/?/,"").split("?")[0].replace(/\/$/,"");return h===""||h==="home";};
    var wasHome=home(); if(!wasHome) navTo("#/");
    setTimeout(function(){
      var pill=$("fvPill"), box=$("fv"); if(!pill||!box) return;
      if(!pill.hidden) pill.click();
      var hi=box.querySelector(".fv-hello"); if(hi) hi.click();
    },wasHome?60:500);
    log("founder");
  }

  body.addEventListener("click",function(e){
    if(e.target.closest("a[data-close]")){close();return;}
    if(e.target.closest("[data-founder]")){founder();return;}
    var c=e.target.closest(".d-chip"); if(c){if(!busy){path.length=+c.getAttribute("data-lv");render();}return;}
    var n=e.target.closest(".d-node"); if(n) choose(n);
  });
  body.addEventListener("mouseover",function(e){var n=e.target.closest(".d-node"); if(n) preview(n);});
  body.addEventListener("mouseout",function(e){var n=e.target.closest(".d-node"); if(n&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".d-node"))) restore();});
  body.addEventListener("focusin",function(e){var n=e.target.closest&&e.target.closest(".d-node"); if(n) preview(n);});
  body.addEventListener("focusout",function(e){var n=e.target.closest&&e.target.closest(".d-node"); if(n&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".d-node"))) restore();});
  body.addEventListener("keydown",function(e){
    var n=e.target.closest&&e.target.closest(".d-node"); if(!n||busy) return;
    var k=e.key, all=[].slice.call(body.querySelectorAll(".d-node")), i=all.indexOf(n), j=-1;
    if(k==="ArrowRight"||k==="ArrowDown") j=(i+1)%all.length; else if(k==="ArrowLeft"||k==="ArrowUp") j=(i-1+all.length)%all.length;
    if(j>-1){e.preventDefault(); all[j].focus({preventScroll:true});}
  });
  back.addEventListener("click",function(){if(busy) return; path.pop(); render();});
  again.addEventListener("click",function(){if(busy) return; path=[]; render();});
  $("qClose").addEventListener("click",close);
  qs.addEventListener("click",function(e){if(e.target===qs) close();});
  btn.addEventListener("click",open);
  bub.addEventListener("click",function(e){var k=e.target.getAttribute("data-qb"); if(k==="go") open(); else if(k==="no") bub.hidden=true;});
  addEventListener("keydown",function(e){
    if(qs.hidden) return;
    if(e.key==="Escape"){close();return;}
    if(e.key==="Tab"){
      var f=qs.querySelectorAll("button:not([hidden]):not([disabled]),a[href]"); if(!f.length) return;
      var a=f[0], z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
    }
  });
  /* First visit: offer the guide once, after the Bar Council disclaimer has been accepted. */
  var seen=false; try{seen=localStorage.getItem("jc-quest-seen")==="1";}catch(e){}
  if(!seen){
    var t0=Date.now(), iv=setInterval(function(){
      var d=$("disclaimer"), up=d&&d.classList.contains("show"), ld=$("loader");
      if(up||(ld&&!ld.classList.contains("done"))||Date.now()-t0<6000||onHome()) return;
      clearInterval(iv);
      if(qs.hidden){bub.hidden=false;try{localStorage.setItem("jc-quest-seen","1");}catch(e){}}
    },700);
  }
})();
