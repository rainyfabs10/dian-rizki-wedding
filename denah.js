/* Denah Lokasi versi bagus 20.57 - OSM maroon route.
   Ngabul: peta lebar zoom-out Tahunan (beda dari Detail).
   Animasi: satu titik kuning halus + riak lembut di pin. */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function pill(t,x,y){return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-50%);background:rgba(255,253,244,.95);border:1px solid rgba(122,31,43,.35);color:#7a1f2b;border-radius:999px;padding:2px 7px;font:600 clamp(7px,2.1vw,9px) Arial,Helvetica,sans-serif;max-width:calc(100% - 8px);box-sizing:border-box;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.15);z-index:8">'+t+'</span>';}
function tiles(z,x,y,cols,rows,ox,oy,tw){var s='',th=tw*2.34;for(var r=0;r<rows;r++)for(var c=0;c<cols;c++)s+='<img alt="" loading="lazy" src="https://tile.openstreetmap.org/'+z+'/'+(x+c)+'/'+(y+r)+'.png" style="position:absolute;left:'+(ox+c*tw)+'%;top:'+(oy+r*th)+'%;width:'+tw+'%;aspect-ratio:1;max-width:none;filter:sepia(.28) saturate(1.35) hue-rotate(-8deg) brightness(1.05) contrast(1.02)">';return s;}
var routeD='M196 68 C176 63 152 55 128 49 C104 43 84 41 70 42 C62 43 58 50 54 57 C51 62 49 65 47 68';
var ngabul='<div style="position:relative;aspect-ratio:2.34;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.45);background:#f3efe0">'
 +tiles(14,13227,8494,4,2,-36,-48,36)
 +'<svg viewBox="0 0 234 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none">'
 +'<path d="M222 -4 C214 22 206 44 198 66 C194 78 196 90 200 104" fill="none" stroke="#fff7e8" stroke-width="10" stroke-linecap="round"/><path d="M222 -4 C214 22 206 44 198 66 C194 78 196 90 200 104" fill="none" stroke="#f2994a" stroke-width="7" stroke-linecap="round"/>'  +'<path d="'+routeD+'" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-dasharray="0.1 6.8"/>'
 +'<path d="'+routeD+'" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-dasharray="0.1 6.8"/>' +'<path d="'+routeD+'" fill="none" stroke="#7a1f2b" stroke-width="3.7" stroke-linecap="round" stroke-dasharray="0.1 6.8" stroke-dashoffset="3.4"/>'
 +'<circle r="3.6" fill="#f6c945" stroke="#fff" stroke-width="1.4" style="filter:drop-shadow(0 0 4px rgba(246,201,69,.95))"><animateMotion dur="7s" repeatCount="indefinite" path="'+routeD+'"/></circle></svg>'
 +'<span style="position:absolute;left:84%;top:68%;transform:translate(-50%,-50%);z-index:6;width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid #7a1f2b;box-shadow:0 0 0 2px #fff,0 2px 5px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center"><span style="width:9px;height:9px;border-radius:50%;background:#c9a24b;border:2px solid #7a1f2b"></span></span>'
 +'<span style="position:absolute;left:28%;top:44%;transform:translate(-50%,-92%);z-index:6;width:34px;height:34px;border-radius:50%;background:rgba(255,253,244,.95);border:1.5px solid #c9a24b;box-shadow:0 2px 6px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 28 22" width="24" height="19" fill="none" stroke="#b8912f" stroke-width="2.2" stroke-linecap="round"><path d="M2 4h24M5 8h18M7 8v12M21 8v12M7 14h14"/></svg></span>'
 +'<span class="dn-riak" style="left:20%;top:69%"></span>'
 +'<span style="position:absolute;left:20%;top:69%;transform:translate(-50%,-100%);z-index:7;width:36px;height:43px;filter:drop-shadow(0 3px 4px rgba(90,40,50,.35))"><svg viewBox="0 0 30 36" width="36" height="43"><path d="M15 35C15 35 3 22 3 12a12 12 0 1 1 24 0c0 10-12 23-12 23z" fill="#a86a7d" stroke="#fff" stroke-width="1.6"/><circle cx="15" cy="12" r="5" fill="#fff"/></svg></span>'
 +pill('Gapura Balai Desa Sukodono','30%','9%')+pill('Lokasi Acara','16%','82%')+pill('Dari Bundaran Ngabul','79%','90%')
 +'<span style="position:absolute;left:5px;bottom:3px;z-index:7;font:7.5px Georgia,serif;color:#666">\u00a9 OpenStreetMap contributors</span></div>';
var st=document.createElement('style');
st.textContent='@keyframes dnRiak{0%{transform:translate(-50%,-50%) scale(.45);opacity:.75}70%{opacity:.18}100%{transform:translate(-50%,-50%) scale(1.9);opacity:0}}.dn-riak{position:absolute;z-index:5;width:30px;height:11px;border:1.6px solid rgba(168,106,125,.65);border-radius:50%;animation:dnRiak 2.6s ease-out infinite;pointer-events:none}';
document.head.appendChild(st);
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf2057)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf2057='1';
    wrap.style.cssText='background:#fffdf4;border:1px solid rgba(201,162,75,.55);border-radius:18px;box-shadow:0 10px 28px rgba(122,31,43,.10);padding:16px 14px;margin:14px 0';
    bar.style.cssText='display:flex;flex-wrap:nowrap;gap:4px;background:#f7f1e3;border:1px solid rgba(201,162,75,.5);border-radius:999px;padding:4px;margin:0 0 12px';
    bar.querySelectorAll('button').forEach(function(b){b.style.cssText+=';border-radius:999px;font-family:inherit;flex:1 1 0;min-width:0;white-space:nowrap;padding:9px 6px;font-size:clamp(11px,3.2vw,13px);';});
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b">Denah Lokasi</div><div style="width:72px;height:1px;background:linear-gradient(90deg,transparent,#c9a24b,transparent);margin:6px auto 8px"></div><p style="text-align:center;font:italic 13px/1.6 Georgia,serif;margin:0 4px 10px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=ngabul+'<p style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    var dm=paneB.firstElementChild;
    if(dm&&!paneB.querySelector('.dn-sindikat')){
      var holder=document.createElement('div');
      holder.style.cssText='position:relative';
      paneB.insertBefore(holder,dm); holder.appendChild(dm);
      var sp=document.createElement('span'); sp.className='dn-sindikat';
      sp.innerHTML=pill('Sindikat Kartu','76%','47%')+pill('Gapura Balai Desa Sukodono','23%','8%');
      holder.appendChild(sp);
    }
    var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;
    var card=wrap.closest('article')||wrap.parentElement;
    if(card)card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important;';});
  });
}
fixDenah(); setInterval(fixDenah,500);
})();

/* v68: tombol Lihat Lokasi selalu bisa diklik (overlay/petal/watermark tidak menghalangi) */
(function(){'use strict';var URL='https://maps.app.goo.gl/dg6kgyEMZzyY9NUg8';function fix(){document.querySelectorAll('a').forEach(function(a){var t=(a.textContent||'').trim();var h=a.getAttribute('href')||'';if(!/Lihat Lokasi/i.test(t)&&h.indexOf('maps.app.goo.gl')<0&&h.indexOf('google.com/maps')<0)return;a.setAttribute('href',URL);a.setAttribute('target','_blank');a.setAttribute('rel','noopener noreferrer');a.style.setProperty('pointer-events','auto','important');a.style.setProperty('position','relative','important');a.style.setProperty('z-index','30','important');a.style.setProperty('cursor','pointer','important');a.style.setProperty('touch-action','manipulation','important');if(a.dataset.rfMaps68)return;a.dataset.rfMaps68='1';a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var w=null;try{w=window.open(URL,'_blank','noopener,noreferrer');}catch(_){}if(!w)window.location.href=URL;},true);});}fix();setInterval(fix,500);document.addEventListener('DOMContentLoaded',fix);})();

/* Samakan denah Ngabul + Detail persis backup v68 (21.26). Bagian lain tidak diubah. */
(function(){'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Patokan Sindikat Kartu, Masjid Nurul Huda & SDN 2 Sukodono';

/* Crop Detail rapat ke peta v68, tanpa tepi kartu screenshot. */
(function(){function f(){document.querySelectorAll('[aria-label="Denah Detail lokasi acara"]').forEach(function(d){d.style.backgroundSize='135.4% auto';d.style.backgroundPosition='43.6% 51%';});}f();setInterval(f,500);})();
var ngabul='<div style="border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.45);background:#f3efe0;line-height:0"><img src="/denah-ngabul-elegan.jpg" alt="Denah dari Bundaran Ngabul ke Lokasi Acara" style="width:100%;height:auto;display:block"></div>';
var detail='<div role="img" aria-label="Denah Detail lokasi acara" style="aspect-ratio:1.7;border-radius:14px;border:1px solid rgba(201,162,75,.45);background-color:#f3efe0;background-image:url(/denah-detail-v68.jpg);background-repeat:no-repeat;background-size:118.1% auto;background-position:35.4% 51.4%"></div>';
function fix(){document.querySelectorAll('.rf-toggle').forEach(function(bar){
var paneA=bar.nextElementSibling;if(!paneA)return;
var paneB=paneA.nextElementSibling;if(!paneB||paneB.dataset.denahV68)return;
paneB.dataset.denahV68='1';
paneA.innerHTML=ngabul+'<p style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5b4632">'+capA+'</p>';
paneB.innerHTML=detail+'<p class="rf-cap" style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5b4632">'+capB+'</p>';
});}
fix();setInterval(fix,500);
})();
