/* Closing/credit spacing, dark-mode button placement, elegant gallery lightbox */
(function(){
'use strict';
var st=document.createElement('style');
st.textContent='#rf-credit{padding:22px 16px 128px!important;margin-top:6px}'
+'#rf-credit .rf-brand{font-size:17px!important;margin:5px 0 2px!important}'
+'#rf-credit .rf-small{font-size:9px!important}'
+'#rf-credit p{font-size:11.5px!important}'
+'main{padding-bottom:20px}'
+'button[aria-label="Aktifkan mode gelap"],button[aria-label="Nonaktifkan mode gelap"]{top:14px!important;bottom:auto!important;right:14px!important;z-index:9980!important}'
+'figure[aria-label="Foto diperbesar"]{display:none!important}'
+'#rf-lightbox{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;background:rgba(250,246,234,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}'
+'#rf-lightbox.open{display:flex}'
+'#rf-lb-frame{max-width:min(92vw,560px);max-height:88vh;text-align:center}'
+'#rf-lb-img{max-width:100%;max-height:74vh;object-fit:contain;border:1px solid rgba(201,162,75,.75);border-radius:14px;box-shadow:0 18px 50px rgba(49,92,70,.25);background:#fffdf4;padding:6px;box-sizing:border-box}'
+'#rf-lb-cap{font-family:Georgia,serif;color:#315c46;margin:12px 0 2px;font-size:16px}'
+'#rf-lb-count{color:#8a7a4a;font-size:12px;letter-spacing:.18em}'
+'.rf-lb-btn{position:absolute;width:42px;height:42px;border-radius:50%;border:1px solid rgba(201,162,75,.6);background:rgba(255,253,244,.78);backdrop-filter:blur(6px);color:#315c46;font-size:20px;cursor:pointer;display:grid;place-items:center;z-index:2}'
+'#rf-lb-close{top:16px;right:16px}#rf-lb-prev{left:12px;top:50%;transform:translateY(-50%)}#rf-lb-next{right:12px;top:50%;transform:translateY(-50%)}';
document.head.appendChild(st);
var lb=document.createElement('div');lb.id='rf-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Foto galeri');
lb.innerHTML='<div id="rf-lb-frame"><img id="rf-lb-img" alt=""><div id="rf-lb-cap"></div><div id="rf-lb-count"></div></div>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-close" aria-label="Tutup">\u00D7</button>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-prev" aria-label="Foto sebelumnya">\u2039</button>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-next" aria-label="Foto berikutnya">\u203A</button>';
document.body.appendChild(lb);
var items=[],idx=0;
function collect(){
  items=[];
  document.querySelectorAll('main button').forEach(function(b){
    var img=b.querySelector('img');
    if(!img||!img.src)return;
    if((img.alt||'').indexOf('QRIS')!==-1)return;
    var cap=(b.textContent||'').trim();
    if(img.alt&&cap.indexOf(img.alt)===0)cap=cap.slice(img.alt.length).trim();
    items.push({btn:b,src:img.src,cap:cap||img.alt||''});
  });
}
function show(i){
  if(!items.length)return;
  idx=(i+items.length)%items.length;
  document.getElementById('rf-lb-img').src=items[idx].src;
  document.getElementById('rf-lb-cap').textContent=items[idx].cap;
  document.getElementById('rf-lb-count').textContent=(idx+1)+' / '+items.length;
  lb.classList.add('open');document.body.style.overflow='hidden';
}
function close(){lb.classList.remove('open');document.body.style.overflow='';}
window.addEventListener('click',function(e){
  if(lb.classList.contains('open'))return;
  var b=e.target&&e.target.closest?e.target.closest('button'):null;
  if(!b||!b.querySelector('img'))return;
  collect();
  for(var i=0;i<items.length;i++){
    if(items[i].btn===b){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();show(i);return;}
  }
},true);
document.getElementById('rf-lb-close').addEventListener('click',close);
document.getElementById('rf-lb-prev').addEventListener('click',function(e){e.stopPropagation();show(idx-1);});
document.getElementById('rf-lb-next').addEventListener('click',function(e){e.stopPropagation();show(idx+1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){
  if(!lb.classList.contains('open'))return;
  if(e.key==='Escape')close();
  if(e.key==='ArrowLeft')show(idx-1);
  if(e.key==='ArrowRight')show(idx+1);
});
})();
