/* Elegant Denah Lokasi */
(function(){
'use strict';
var svg='<svg viewBox="0 0 640 380" role="img" aria-label="Denah rute dari Bundaran Ngabul ke lokasi acara" style="width:100%;height:auto;display:block;border-radius:16px">'
+'<defs><linearGradient id="rfbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ea"/><stop offset="1" stop-color="#f1ead6"/></linearGradient>'
+'<filter id="rfsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#315c46" flood-opacity="0.18"/></filter></defs>'
+'<rect width="640" height="380" rx="16" fill="url(#rfbg)"/>'
+'<ellipse cx="110" cy="340" rx="190" ry="70" fill="#e6ecd2" opacity=".85"/><ellipse cx="560" cy="40" rx="170" ry="70" fill="#e9efdb" opacity=".8"/><ellipse cx="330" cy="360" rx="220" ry="55" fill="#eef2df" opacity=".75"/>'
+'<g fill="#9bcfa4" opacity=".8"><circle cx="70" cy="70" r="15"/><circle cx="104" cy="52" r="10"/><circle cx="580" cy="300" r="14"/><circle cx="606" cy="330" r="10"/><circle cx="70" cy="300" r="12"/><circle cx="420" cy="330" r="11"/></g>'
+'<path d="M520 92 C430 70 360 96 292 118 C230 138 196 150 188 196 C182 232 196 262 164 292" fill="none" stroke="#d9c69c" stroke-width="30" stroke-linecap="round"/>'
+'<path d="M520 92 C430 70 360 96 292 118 C230 138 196 150 188 196 C182 232 196 262 164 292" fill="none" stroke="#fffdf4" stroke-width="21" stroke-linecap="round"/>'
+'<path d="M520 92 C430 70 360 96 292 118 C230 138 196 150 188 196 C182 232 196 262 164 292" fill="none" stroke="#c9a24b" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 13"/>'
+'<g filter="url(#rfsh)"><circle cx="520" cy="92" r="34" fill="#fffdf4" stroke="#d9c69c" stroke-width="11"/><circle cx="520" cy="92" r="13" fill="#8fb573"/><circle cx="520" cy="92" r="5" fill="#315c46"/></g>'
+'<g filter="url(#rfsh)"><rect x="166" y="166" width="44" height="12" rx="6" fill="#315c46"/><rect x="172" y="178" width="7" height="18" fill="#315c46"/><rect x="197" y="178" width="7" height="18" fill="#315c46"/></g>'
+'<rect x="118" y="238" width="62" height="30" rx="7" fill="#fffdf4" stroke="#d9c69c" stroke-width="2" filter="url(#rfsh)"/><path d="M112 240 L149 222 L186 240 Z" fill="#315c46"/>'
+'<circle r="8" fill="#c9a24b" stroke="#fff8e6" stroke-width="3"><animateMotion dur="5s" repeatCount="indefinite" path="M520 92 C430 70 360 96 292 118 C230 138 196 150 188 196 C182 232 196 262 164 292"/></circle>'
+'<circle cx="164" cy="292" r="11" fill="none" stroke="#c9a24b" stroke-width="3"><animate attributeName="r" values="11;27" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".75;0" dur="2s" repeatCount="indefinite"/></circle>'
+'<g filter="url(#rfsh)"><path d="M164 312 C146 294 142 282 142 270 a22 22 0 1 1 44 0 c0 12-4 24-22 42z" fill="#b3543f"/><circle cx="164" cy="270" r="9" fill="#fff8e6"/></g>'
+'<g font-family="Georgia,serif" fill="#2f4238" style="paint-order:stroke;stroke:#fbf7ea;stroke-width:5px;stroke-linejoin:round">'
+'<text x="520" y="42" text-anchor="middle" font-size="21" font-weight="700">Bundaran Ngabul</text>'
+'<text x="360" y="82" text-anchor="middle" font-size="16" font-style="italic">Jl. Sultan Hadlirin</text>'
+'<text x="360" y="106" text-anchor="middle" font-size="14" fill="#7a6420">\u2190 ke arah barat</text>'
+'<text x="222" y="172" font-size="17" font-weight="700">Gapura Balai Desa</text>'
+'<text x="222" y="196" font-size="17" font-weight="700">Sukodono</text>'
+'<text x="222" y="222" font-size="14" font-style="italic">ke arah selatan \u2193</text>'
+'<text x="196" y="258" font-size="15">SD Negeri 2 Sukodono</text>'
+'<text x="196" y="292" font-size="20" font-weight="700" fill="#315c46">Lokasi Acara</text>'
+'<text x="196" y="316" font-size="14">di belakang SDN 2 Sukodono</text>'
+'</g>'
+'<g font-family="Georgia,serif"><circle cx="596" cy="44" r="20" fill="rgba(255,253,244,.92)" stroke="#d9c69c"/><text x="596" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#315c46">U</text><path d="M596 62 L590 48 L596 53 L602 48 Z" fill="#c9a24b"/></g>'
+'</svg>';
var capA='Dari Bundaran Ngabul, lanjutkan ke arah barat, lalu masuk melalui Gapura Balai Desa Sukodono.';
var capB='Dari Gapura Balai Desa Sukodono, lanjutkan ke arah selatan. Di pertigaan Balai Desa, berbelok ke barat, lalu masuk di pertigaan belakang SDN 2 Sukodono.';
function fixDenah(){
  document.querySelectorAll('.rf-toggle').forEach(function(bar){
    var wrap=bar.parentElement; if(!wrap||wrap.dataset.rfDenah)return;
    var paneA=bar.nextElementSibling; if(!paneA)return;
    var paneB=paneA.nextElementSibling;
    wrap.dataset.rfDenah='1';
    wrap.style.cssText='background:linear-gradient(180deg,#fffdf4,#f4ecd9);border:1px solid rgba(201,162,75,.55);border-radius:18px;box-shadow:0 10px 28px rgba(49,92,70,.12);padding:14px;margin:14px 0';
    bar.style.cssText='display:flex;gap:4px;background:rgba(255,253,244,.9);border:1px solid rgba(201,162,75,.5);border-radius:999px;padding:4px;margin:0 0 12px';
    var head=document.createElement('div');
    head.innerHTML='<div style="text-align:center;letter-spacing:.24em;font-size:11px;color:#a07d2c;font-family:Georgia,serif">DENAH LOKASI</div><p style="text-align:center;font:italic 13px/1.6 Georgia,serif;margin:6px 4px 10px;color:#3c5546">Patokan: Gapura Balai Desa Sukodono \u2014 lokasi di belakang SDN 2 Sukodono.</p>';
    wrap.insertBefore(head,bar);
    paneA.innerHTML=svg+'<p style="margin:10px 4px 2px;text-align:center;font:italic 13.5px/1.55 Georgia,serif;color:#5a6b5e">'+capA+'</p>';
    if(paneB){var c=paneB.querySelector('.rf-cap');if(c)c.textContent=capB;}
  });
}
fixDenah(); setInterval(fixDenah,500);
})();
