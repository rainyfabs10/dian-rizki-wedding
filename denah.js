/* Elegant Denah Lokasi panel + stable bottom navigation */
(function(){
'use strict';
var svg='<svg viewBox="0 0 640 470" role="img" aria-label="Denah rute dari Bundaran Ngabul ke lokasi acara" style="width:100%;height:auto;display:block;border-radius:16px">'
+'<defs><linearGradient id="rfbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf6ea"/><stop offset="1" stop-color="#f1ead6"/></linearGradient>'
+'<filter id="rfsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#315c46" flood-opacity="0.18"/></filter></defs>'
+'<rect width="640" height="470" rx="16" fill="url(#rfbg)"/>'
+'<ellipse cx="90" cy="430" rx="210" ry="90" fill="#e3ecd4" opacity=".8"/>'
+'<ellipse cx="590" cy="400" rx="190" ry="110" fill="#e8efdb" opacity=".8"/>'
+'<ellipse cx="330" cy="30" rx="260" ry="70" fill="#eef2df" opacity=".7"/>'
+'<g fill="#b9cfa4" opacity=".85"><circle cx="70" cy="90" r="16"/><circle cx="105" cy="70" r="11"/><circle cx="560" cy="250" r="15"/><circle cx="595" cy="285" r="10"/><circle cx="80" cy="300" r="12"/><circle cx="430" cy="395" r="14"/><circle cx="465" cy="420" r="9"/></g>'
+'<path d="M500 118 H180 V372" fill="none" stroke="#d9c69c" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path d="M500 118 H180 V372" fill="none" stroke="#fffdf4" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path d="M500 118 H180 V372" fill="none" stroke="#c9a24b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14" class="rf-route"/>'
+'<g filter="url(#rfsh)"><circle cx="500" cy="118" r="40" fill="#fffdf4" stroke="#d9c69c" stroke-width="13"/><circle cx="500" cy="118" r="15" fill="#8fb573"/><circle cx="500" cy="118" r="6" fill="#6d9a55"/></g>'
+'<g><rect x="138" y="196" width="84" height="15" rx="7" fill="#315c46"/><rect x="146" y="211" width="7" height="20" fill="#315c46"/><rect x="207" y="211" width="7" height="20" fill="#315c46"/></g>'
+'<circle r="8" fill="#c9a24b" stroke="#fff8e6" stroke-width="3"><animateMotion dur="6s" repeatCount="indefinite" path="M500 118 H180 V372"/></circle>'
+'<g><circle cx="180" cy="372" r="12" fill="none" stroke="#c9a24b" stroke-width="3"><animate attributeName="r" values="12;30" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".75;0" dur="2s" repeatCount="indefinite"/></circle>'
+'<path d="M180 392 C164 368 158 356 158 344 a22 22 0 1 1 44 0 c0 12 -6 24 -22 48z" fill="#b3543f" filter="url(#rfsh)"/><circle cx="180" cy="344" r="9" fill="#fff8e6"/></g>'
+'<g font-family="Georgia,serif" fill="#2f4238" style="paint-order:stroke;stroke:#faf6ea;stroke-width:5px;stroke-linejoin:round">'
+'<text x="500" y="52" text-anchor="middle" font-size="21" font-weight="700">Bundaran Ngabul</text>'
+'<text x="340" y="92" text-anchor="middle" font-size="16.5" font-style="italic">Jl. Sultan Hadlirin</text>'
+'<text x="340" y="152" text-anchor="middle" font-size="15" fill="#7a6420">\u2190 ke arah barat</text>'
+'<text x="238" y="202" font-size="17" font-weight="700">Gapura Balai Desa</text>'
+'<text x="238" y="226" font-size="17" font-weight="700">Sukodono</text>'
+'<text x="238" y="282" font-size="15" font-style="italic">ke arah selatan \u2193</text>'
+'<text x="238" y="332" font-size="15.5">SD Negeri 2 Sukodono</text>'
+'<text x="222" y="372" font-size="20" font-weight="700" fill="#315c46">Lokasi Acara</text>'
+'<text x="222" y="396" font-size="14.5">di belakang SDN 2 Sukodono</text>'
+'</g>'
+'<g font-family="Georgia,serif"><circle cx="592" cy="52" r="21" fill="rgba(255,253,244,.9)" stroke="#d9c69c"/><text x="592" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#315c46">U</text><path d="M592 52 l5 11 h-10z" fill="#c9a24b"/></g>'
+'</svg>';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement;
    if(!wrap||wrap.dataset.rfDenah)return;
    var paneA=bar.nextElementSibling;
    if(!paneA)return;
    var paneB=paneA.nextElementSibling;
    wrap.dataset.rfDenah='1';
    wrap.style.cssText='background:linear-gradient(180deg,#fdfaf1,#f7f1de);border:1px solid rgba(201,162,75,.45);border-radius:22px;padding:20px 16px 14px;margin:16px 0;box-shadow:0 10px 30px rgba(49,92,70,.10)';
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;letter-spacing:.24em;font-size:11px;color:#a07d2c;text-transform:uppercase">Denah Lokasi</div>'
    +'<p style="text-align:center;font-size:13.5px;line-height:1.65;margin:8px 4px 2px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=svg+'<p class="rf-cap">'+capA+'</p>';
    if(paneB){var c=paneB.querySelector('.rf-cap');if(c)c.textContent=capB;}
  });
}
function fixNav(){
  if(document.getElementById('rf-nav-css'))return;
  var st=document.createElement('style');st.id='rf-nav-css';
  st.textContent='#rf-bottomnav{position:fixed!important;bottom:0!important;top:auto!important;left:0!important;right:0!important;transform:none!important;transition:none!important;animation:none!important;will-change:transform;backface-visibility:hidden;-webkit-backface-visibility:hidden;z-index:9990!important;padding-bottom:env(safe-area-inset-bottom,0px)}'
  +'body{padding-bottom:92px}';
  document.head.appendChild(st);
}
function tagNav(){
  if(document.getElementById('rf-bottomnav'))return;
  var best=null,bestArea=1e12;
  document.querySelectorAll('nav,div,footer').forEach(function(el){
    var t=el.textContent||'';
    if(t.indexOf('Mempelai')===-1||t.indexOf('Acara')===-1||t.indexOf('Galeri')===-1||t.indexOf('RSVP')===-1)return;
    var r=el.getBoundingClientRect();
    if(r.height<30||r.height>150||r.width<200)return;
    var area=r.width*r.height;
    if(area<bestArea){bestArea=area;best=el;}
  });
  if(best)best.id='rf-bottomnav';
}
function run(){fixDenah();fixNav();tagNav();}
run();
setInterval(run,900);
})();
