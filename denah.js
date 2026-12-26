/* Denah Lokasi versi elegan 20.57 */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf2057b)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf2057b='1';
    wrap.style.cssText='background:#fffdf4;border:1px solid rgba(201,162,75,.55);border-radius:18px;box-shadow:0 10px 28px rgba(122,31,43,.10);padding:16px 14px;margin:14px 0';
    bar.style.cssText='display:flex;flex-wrap:nowrap;gap:0;background:#f7f1e3;border:1px solid rgba(201,162,75,.55);border-radius:999px;padding:4px;margin:0 0 12px;overflow:hidden';
    bar.querySelectorAll('button').forEach(function(b){b.style.cssText+=';flex:1 1 0;min-width:0;white-space:nowrap;font-size:11.5px;line-height:1.2;padding:9px 4px;border-radius:999px;font-family:Georgia,serif';});
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b">Denah Lokasi</div><div style="width:72px;height:1px;background:linear-gradient(90deg,transparent,#c9a24b,transparent);margin:6px auto 8px"></div><p style="text-align:center;font:italic 13px/1.6 Georgia,serif;margin:0 4px 10px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    var clone=paneB.cloneNode(true);
    var cap=clone.querySelector('.rf-cap'); if(cap)cap.remove();
    paneA.innerHTML='';
    var box=document.createElement('div');
    box.style.cssText='position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.45)';
    while(clone.firstChild)box.appendChild(clone.firstChild);
    var svg=box.querySelector('svg');
    if(svg){svg.style.cssText='width:100%;height:auto;display:block';var vb=svg.getAttribute('viewBox');if(vb){var p=vb.split(/\s+/).map(Number);if(p.length===4)svg.setAttribute('viewBox',(p[0]-70)+' '+(p[1]-30)+' '+(p[2]+140)+' '+(p[3]+60));}}
    paneA.appendChild(box);
    var p=document.createElement('p');
    p.style.cssText='margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5a6b5e';
    p.textContent=capA; paneA.appendChild(p);
    var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;
    var card=wrap.closest('article')||wrap.parentElement;
    if(card)card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important';});
  });
}
fixDenah(); setInterval(fixDenah,500);
})();
