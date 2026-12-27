/* Denah Lokasi versi bagus 20.57 - OSM maroon route */
(function(){
'use strict';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function pill(t,x,y){return '<span style="position:absolute;left:'+x+';top:'+y+';transform:translate(-50%,-50%);background:rgba(255,253,244,.95);border:1px solid rgba(122,31,43,.35);color:#7a1f2b;border-radius:999px;padding:3px 10px;font:600 11px Georgia,serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.15);z-index:3">'+t+'</span>';}
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rf2057)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling; if(!paneB)return;
    wrap.dataset.rf2057='1';
    wrap.style.cssText='background:#fffdf4;border:1px solid rgba(201,162,75,.55);border-radius:18px;box-shadow:0 10px 28px rgba(122,31,43,.10);padding:16px 14px;margin:14px 0';
    bar.style.cssText='display:flex;gap:4px;background:#f7f1e3;border:1px solid rgba(201,162,75,.5);border-radius:999px;padding:4px;margin:0 0 12px';
    bar.querySelectorAll('button').forEach(function(b){b.style.cssText+=';border-radius:999px;font-family:Georgia,serif;';});
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;font-family:\'Pinyon Script\',\'Great Vibes\',cursive;font-size:34px;line-height:1.1;color:#7a1f2b">Denah Lokasi</div><div style="width:72px;height:1px;background:linear-gradient(90deg,transparent,#c9a24b,transparent);margin:6px auto 8px"></div><p style="text-align:center;font:italic 13px/1.6 Georgia,serif;margin:0 4px 10px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    var osm=paneB.innerHTML;
    paneA.innerHTML='<div style="position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(201,162,75,.45)">'+osm+pill('Dari Bundaran Ngabul','78%','14%')+pill('Gapura Balai Desa Sukodono','46%','30%')+pill('Lokasi Acara','30%','72%')+'</div><p style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    var dm=paneB.firstElementChild; if(dm){dm.style.position='relative';dm.insertAdjacentHTML('beforeend',pill('Sindikat Kartu','76%','47%')+pill('Gapura Balai Desa Sukodono','34%','8%'));}     var c=paneB.querySelector('.rf-cap'); if(c)c.textContent=capB;
    var card=wrap.closest('article')||wrap.parentElement;
    if(card)card.querySelectorAll('a').forEach(function(a){if(/Lihat Lokasi/i.test(a.textContent||''))a.style.cssText+=';background:#7a1f2b!important;color:#fff8e6!important;border-radius:999px!important;border:1px solid #c9a24b!important;';});
  });
}
fixDenah(); setInterval(fixDenah,500);
})();
