/* Denah elegan: Ngabul 20.57 + Detail Sukodono 18.09, terang & gelap */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Patokan Sindikat Kartu, Masjid Nurul Huda & SDN 2 Sukodono';
function pill(t,x,y,s){return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-50%);background:rgba(255,253,244,.96);border:1px solid rgba(122,31,43,.4);color:#7a1f2b;border-radius:999px;padding:2px 7px;font:600 '+(s||10)+'px Georgia,serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.18);z-index:5;pointer-events:none">'+t+'</span>';}
function pinAt(x,y,w){var h=Math.round(w*1.21);return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-94%);z-index:6;pointer-events:none;filter:drop-shadow(0 4px 5px rgba(0,0,0,.35))"><svg width="'+w+'" height="'+h+'" viewBox="0 0 38 46"><path d="M19 44C19 44 3 28.5 3 16.5A16 16 0 1 1 35 16.5C35 28.5 19 44 19 44Z" fill="#7a1f2b" stroke="#fff8e6" stroke-width="2"/><circle cx="19" cy="16.5" r="6.5" fill="#fff8e6"/></svg></span>';}
function tiles(z,x,y){var s='';for(var r=0;r<2;r++)for(var c=0;c<3;c++)s+='<img src="https://tile.openstreetmap.org/'+z+'/'+(x+c)+'/'+(y+r)+'.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(2) contrast(1.1)">';return '<div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)">'+s+'</div>';}
var attr='<span style="position:absolute;left:4px;bottom:3px;z-index:4;font:8px Georgia,serif;color:#555;background:rgba(255,255,255,.75);padding:1px 5px;border-radius:4px">\u00a9 OpenStreetMap contributors</span>';
var wide='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.55);aspect-ratio:2.2/1;background:#eef2df">'+tiles(12,3306,2044)
+'<svg viewBox="0 0 100 45" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none"><path d="M84 37C70 31 54 20 40 14L29 16 20 18" fill="none" stroke="#7a1f2b" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="0.1 2.6"/><circle r="1.8" fill="#c9a24b" stroke="#fff8e6" stroke-width=".5"><animateMotion dur="5s" repeatCount="indefinite" path="M84 37C70 31 54 20 40 14L29 16 20 18"/></circle></svg>'
+pill('Dari Bundaran Ngabul','76%','82%',8.5)+pill('Gapura Balai Desa Sukodono','56%','13%',8.5)+'<span style="position:absolute;left:40%;top:31%;transform:translate(-50%,-50%);z-index:6;font-size:18px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))">\u26e9</span>'+pinAt('20%','40%',30)+pill('Lokasi Acara','16%','64%',9)+attr+'</div>';
var _crop='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.55);background:#eef2df;line-height:0"><img src="/denah-ngabul-elegan.jpg" alt="Denah dari Bundaran Ngabul ke Lokasi Acara" style="width:100%;height:auto;display:block;opacity:1!important;filter:none"><span style="position:absolute;left:66%;top:58%;width:16px;height:16px;transform:translate(-50%,-50%);border-radius:50%;background:#f3ead6;z-index:6"></span>'+anim('M84 35C70 29 52 17 38 13L27 15 18 18',18,18,42.4,'2.36/1')+'</div>';var detail='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.55);aspect-ratio:1.55/1;background:#eef2df">'+tiles(15,26453,16357)
+'<svg viewBox="0 0 100 64.5" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none"><path d="M57 6L57 34C57 44 50 48 42 48L34 48" fill="none" stroke="#7a1f2b" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="0.1 2.4"/><circle r="1.5" fill="#c9a24b" stroke="#fff8e6" stroke-width=".5"><animateMotion dur="5s" repeatCount="indefinite" path="M57 6L57 34C57 44 50 48 42 48L34 48"/></circle></svg>'
+pinAt('33%','76%',34)
+pill('Gapura Balai Desa Sukodono','34%','8%',9)+pill('\ud83c\udf93 SDN 1 Sukodono','72%','9%',9)+pill('\ud83d\udd4c Masjid Nurul Huda','71%','30%',9)+pill('SDN 3 Sukodono','27%','34%',9)+pill('Sindikat Kartu','76%','47%',9)+pill('Lokasi Acara','15%','68%',9)+pill('Balai Desa Sukodono','68%','64%',9)+pill('SDN 2 Sukodono','63%','79%',9)+attr+'</div>';
function anim(path,x,y,h,ar){function dot(r,o,b){return '<circle r="'+r+'" fill="#c9a24b" opacity="'+o+'" stroke="#fff8e6" stroke-width=".4"><animateMotion dur="7s" begin="'+b+'s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.86;1" path="'+path+'"/></circle>';}return '<svg class="rf-anim" viewBox="0 0 100 '+h+'" preserveAspectRatio="none" style="position:absolute;top:0;left:0;width:100%;aspect-ratio:'+ar+';z-index:7;pointer-events:none">'+dot(1.6,1,0)+'</svg>';}function watch(el){if(!window.IntersectionObserver)return;new IntersectionObserver(function(es){es.forEach(function(e){el.querySelectorAll('.rf-anim').forEach(function(s){if(e.isIntersecting){if(s.unpauseAnimations)s.unpauseAnimations();}else if(s.pauseAnimations)s.pauseAnimations();});});},{threshold:.15}).observe(el);}var items=[];
function isDark(){return !!document.querySelector('button[aria-label="Aktifkan mode terang"]')||/dark/i.test(document.documentElement.className+' '+document.body.className)||document.documentElement.getAttribute('data-theme')==='dark';}
function theme(){
  var d=isDark();
  items.forEach(function(it){
    it.wrap.style.background=d?'#1a2a1f':'#f0f5e8';
    it.title.style.color=d?'#e8a7b8':'#7a1f2b';
    it.pat.style.color=d?'#e8a7b8':'#c45a72';
    it.bar.style.setProperty('background',d?'#243528':'#f7f1e3','important');
    it.caps.forEach(function(c){c.style.color=d?'#d8e6d5':'#5a6b5e';});
    if(it.card)it.card.style.setProperty('background',d?'#14201a':'#fffefa','important');if(it.btn)it.btn.style.setProperty('background',d?'#c45a72':'#7a1f2b','important');
    it.bar.querySelectorAll('button').forEach(function(b){b.style.setProperty('background',b.getAttribute('aria-pressed')==='true'?'#315c46':'transparent','important');b.style.setProperty('color',b.getAttribute('aria-pressed')==='true'?'#fff8e6':(d?'#e9e2cf':'#315c46'),'important');});
  });
}
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf1809)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf1809='1';
    wrap.style.cssText='background:#f0f5e8;border:1px solid rgba(201,162,75,.5);border-radius:16px;box-shadow:0 6px 18px rgba(122,31,43,.08);padding:12px 12px 10px;margin:8px 0 12px';
    var pat=document.createElement('p');
    pat.textContent='Patokan Gapura Balai Desa Sukodono & Belakang SDN 2 Sukodono';
    pat.style.cssText='text-align:center;font:italic 12.5px/1.5 Georgia,serif;margin:12px 10px 4px;color:#c45a72';
    wrap.parentElement.insertBefore(pat,wrap);
    bar.style.cssText='display:flex;flex-wrap:nowrap;gap:0;background:#f7f1e3;border:1px solid rgba(201,162,75,.55);border-radius:999px;padding:4px;margin:12px 0 12px;overflow:hidden';
    bar.querySelectorAll('button').forEach(function(b,i){b.style.cssText+=';flex:'+(i?0.82:1.3)+' 1 0;min-width:0;white-space:nowrap;font-size:10px;letter-spacing:-.2px;line-height:1.2;padding:21px 1px;border-radius:999px;border:0!important;outline:0!important;box-shadow:none!important;font-family:Georgia,serif;overflow:visible';b.addEventListener('click',function(){setTimeout(theme,60);});});
    var head=document.createElement('div');
    head.innerHTML='<div style="display:flex;align-items:center;gap:12px;padding:2px 2px 0"><span style="flex:1;height:1px;background:linear-gradient(90deg,transparent,#c9a24b)"></span><span class="rf-denah-title" style="font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b;white-space:nowrap">Denah Lokasi</span><span style="flex:1;height:1px;background:linear-gradient(90deg,#c9a24b,transparent)"></span></div>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=wide+'<p class="rf-denah-cap" style="margin:9px 6px 2px;text-align:center;font:italic 13px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;paneB.style.position='relative';paneB.insertAdjacentHTML('beforeend',pill('Gapura Sukodono','34%','8%',8.5)+'<span style="position:absolute;left:59%;top:44%;width:14px;height:14px;transform:translate(-50%,-50%);border-radius:50%;background:#f3ead6;z-index:6"></span>'+anim('M57 6L57 30C57 38 51 41 43 41',43,41,64.5,'1.55/1'));watch(wrap);
    var card=wrap.closest('article')||wrap.parentElement;
    var btn=null;if(card){card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))btn=a;a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;padding:14px 38px!important;font-size:13px!important;letter-spacing:.18em!important;font-weight:700!important;text-transform:uppercase!important;box-shadow:0 10px 24px rgba(122,31,43,.28)!important;margin-top:4px!important';});}
    if(card)card.querySelectorAll('*').forEach(function(el){if(el.children.length===0&&/Berada di belakang SD Negeri 2 Sukodono/.test(el.textContent||''))el.style.display='none';});items.push({wrap:wrap,bar:bar,pat:pat,title:head.querySelector('.rf-denah-title'),caps:[].slice.call(wrap.querySelectorAll('.rf-denah-cap')),card:card,btn:btn});
  });
  theme();
}
fixDenah(); setInterval(fixDenah,500);
})();
