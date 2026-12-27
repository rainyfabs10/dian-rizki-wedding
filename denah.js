/* Denah Lokasi elegan 20.57 - kartu putih, panel hijau tipis, peta lebar pendek 2.2:1 */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat,<br>lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Patokan Sindikat Kartu, Masjid Nurul Huda & SDN 2 Sukodono';
function pill(t,x,y){return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-50%);background:rgba(255,253,244,.96);border:1px solid rgba(122,31,43,.4);color:#7a1f2b;border-radius:999px;padding:2px 8px;font:600 10px Georgia,serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.18);z-index:5;pointer-events:none">'+t+'</span>';}
var pin='<span style="position:absolute;left:20%;top:32%;transform:translate(-50%,-94%);z-index:6;pointer-events:none;filter:drop-shadow(0 4px 5px rgba(0,0,0,.35))"><svg width="38" height="46" viewBox="0 0 38 46"><path d="M19 44C19 44 3 28.5 3 16.5A16 16 0 1 1 35 16.5C35 28.5 19 44 19 44Z" fill="#7a1f2b" stroke="#fff8e6" stroke-width="2"/><circle cx="19" cy="16.5" r="6.5" fill="#fff8e6"/></svg></span>';
var wide='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.55);aspect-ratio:2.2/1;background:#eef2df">'
+'<div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)"><img src="https://tile.openstreetmap.org/13/6612/4089.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"><img src="https://tile.openstreetmap.org/13/6613/4089.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"><img src="https://tile.openstreetmap.org/13/6614/4089.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"><img src="https://tile.openstreetmap.org/13/6612/4090.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"><img src="https://tile.openstreetmap.org/13/6613/4090.png" alt="" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"><img src="https://tile.openstreetmap.org/13/6614/4090.png" alt="Peta OpenStreetMap Bundaran Ngabul ke Sukodono" style="width:100%;height:100%;object-fit:cover;opacity:1!important;filter:saturate(1.5) contrast(1.06)"></div>'
+'<svg viewBox="0 0 100 45" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none"><path d="M88 37C72 33 54 25 40 19C32 16 25 14.5 20 14.4" fill="none" stroke="#7a1f2b" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="0.1 2.6"/><circle r="1.8" fill="#c9a24b" stroke="#fff8e6" stroke-width=".5"><animateMotion dur="5s" repeatCount="indefinite" path="M88 37C72 33 54 25 40 19C32 16 25 14.5 20 14.4"/></circle></svg>'
+pin+pill('Dari Bundaran Ngabul','81%','84%')+pill('Gapura Balai Desa Sukodono','48%','13%')+pill('Lokasi Acara','15%','63%')
+'<span style="position:absolute;right:4px;bottom:3px;z-index:4;font:8px Georgia,serif;color:#555;background:rgba(255,255,255,.75);padding:1px 5px;border-radius:4px">\u00a9 OpenStreetMap contributors</span></div>';
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf2057g)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf2057g='1';
    wrap.style.cssText='background:#f0f5e8;border:1px solid rgba(201,162,75,.5);border-radius:16px;box-shadow:0 6px 18px rgba(122,31,43,.08);padding:12px 12px 10px;margin:8px 0 12px';
    var pat=document.createElement('p');
    pat.textContent='Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.';
    pat.style.cssText='text-align:center;font:italic 12.5px/1.5 Georgia,serif;margin:12px 10px 4px;color:#7a4a52';
    wrap.parentElement.insertBefore(pat,wrap);
    bar.style.cssText='display:flex;flex-wrap:nowrap;gap:0;background:#f7f1e3;border:1px solid rgba(201,162,75,.55);border-radius:999px;padding:3px;margin:10px 0 10px;overflow:hidden';
    bar.querySelectorAll('button').forEach(function(b){b.style.cssText+=';flex:1 1 0;min-width:0;white-space:nowrap;font-size:11px;line-height:1.2;padding:8px 2px;border-radius:999px;border:0!important;outline:0!important;box-shadow:none!important;font-family:Georgia,serif;overflow:visible';});
    var head=document.createElement('div');
    head.innerHTML='<div style="display:flex;align-items:center;gap:12px;padding:2px 2px 0"><span style="flex:1;height:1px;background:linear-gradient(90deg,transparent,#c9a24b)"></span><span style="font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b;white-space:nowrap">Denah Lokasi</span><span style="flex:1;height:1px;background:linear-gradient(90deg,#c9a24b,transparent)"></span></div>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=wide+'<p style="margin:9px 6px 2px;text-align:center;font:italic 13px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;
    var card=wrap.closest('article')||wrap.parentElement;
    if(card){card.style.setProperty('background','#fffefa','important');card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;padding:14px 38px!important;font-size:13px!important;letter-spacing:.18em!important;font-weight:700!important;text-transform:uppercase!important;box-shadow:0 10px 24px rgba(122,31,43,.28)!important;margin-top:4px!important';});}
  });
}
fixDenah(); setInterval(fixDenah,500);
})();
