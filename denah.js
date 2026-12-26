/* Denah Lokasi versi elegan 20.57 - peta lebar OSM */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function pill(t,x,y){return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-50%);background:rgba(255,253,244,.96);border:1px solid rgba(122,31,43,.4);color:#7a1f2b;border-radius:999px;padding:3px 9px;font:600 10.5px Georgia,serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.18);z-index:4;pointer-events:none">'+t+'</span>';}
var wide='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.45);aspect-ratio:4/3;background:#eef2df">'
+'<div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)"><img src="https://tile.openstreetmap.org/13/6614/4092.png" alt="" style="width:100%;height:100%;object-fit:cover"><img src="https://tile.openstreetmap.org/13/6615/4092.png" alt="" style="width:100%;height:100%;object-fit:cover"><img src="https://tile.openstreetmap.org/13/6616/4092.png" alt="" style="width:100%;height:100%;object-fit:cover"><img src="https://tile.openstreetmap.org/13/6614/4093.png" alt="" style="width:100%;height:100%;object-fit:cover"><img src="https://tile.openstreetmap.org/13/6615/4093.png" alt="" style="width:100%;height:100%;object-fit:cover"><img src="https://tile.openstreetmap.org/13/6616/4093.png" alt="Peta OpenStreetMap Bundaran Ngabul ke Sukodono" style="width:100%;height:100%;object-fit:cover"></div>'
+'<svg viewBox="0 0 100 75" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none"><path d="M86 62 C68 52 52 42 38 30 C32 25 28 22 24 20" fill="none" stroke="#7a1f2b" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="0.1 2.4"/><circle r="1.6" fill="#c9a24b" stroke="#fff8e6" stroke-width=".5"><animateMotion dur="5s" repeatCount="indefinite" path="M86 62 C68 52 52 42 38 30 C32 25 28 22 24 20"/></circle></svg>'
+pill('Dari Bundaran Ngabul','80%','86%')+pill('Gapura Balai Desa Sukodono','42%','34%')+pill('Lokasi Acara','22%','18%')
+'<span style="position:absolute;right:4px;bottom:3px;z-index:4;font:9px Georgia,serif;color:#555;background:rgba(255,255,255,.75);padding:1px 5px;border-radius:4px">\u00a9 OpenStreetMap contributors</span></div>';
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf2057d)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf2057d='1';
    wrap.style.cssText='background:#fffdf4;border:1px solid rgba(201,162,75,.55);border-radius:18px;box-shadow:0 10px 28px rgba(122,31,43,.10);padding:16px 14px;margin:14px 0';
    bar.style.cssText='display:flex;flex-wrap:nowrap;gap:0;background:#f7f1e3;border:1px solid rgba(201,162,75,.55);border-radius:999px;padding:4px;margin:0 0 12px;overflow:hidden';
    bar.querySelectorAll('button').forEach(function(b){b.style.cssText+=';flex:1 1 0;min-width:0;white-space:nowrap;font-size:10.5px;line-height:1.2;padding:9px 2px;border-radius:999px;font-family:Georgia,serif;overflow:visible';});
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b">Denah Lokasi</div><div style="width:72px;height:1px;background:linear-gradient(90deg,transparent,#c9a24b,transparent);margin:6px auto 8px"></div><p style="text-align:center;font:italic 13px/1.6 Georgia,serif;margin:0 4px 10px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=wide+'<p style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;
    var card=wrap.closest('article')||wrap.parentElement;
    if(card)card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important';});
  });
}
fixDenah(); setInterval(fixDenah,500);
})();
