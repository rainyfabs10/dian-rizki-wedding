/* Stamp restore (no white), centred pinned bottom nav, credit, denah, lightbox */
(function(){
'use strict';
var st=document.createElement('style');
st.textContent=''
+'#rf-credit{padding:20px 16px 76px!important;margin-top:6px;text-align:center}'
+'#rf-credit .rf-brand{font-size:16px!important;margin:4px 0 2px!important}'
+'#rf-credit .rf-small{font-size:8.5px!important}'
+'#rf-credit p{font-size:11px!important;margin:2px 0!important}'
+'#rf-credit a{display:inline-block;margin-top:7px;border:1px solid rgba(201,162,75,.65);border-radius:999px;padding:6px 14px;color:#315c46!important;background:rgba(255,253,244,.65);font-size:11.5px}'
+'main{padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}'
+'.rf-toggle{flex-wrap:nowrap!important}.rf-toggle button{flex:1 1 0;padding:9px 6px!important;font-size:11.5px!important;white-space:normal;line-height:1.3}'
+'button[aria-label="Aktifkan mode gelap"],button[aria-label="Nonaktifkan mode gelap"]{top:14px!important;bottom:auto!important;right:14px!important;z-index:9980!important}'
+'figure[aria-label="Foto diperbesar"]{display:none!important}'
+'#rf-lightbox{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;background:rgba(250,246,234,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}'
+'#rf-lightbox.open{display:flex}'
+'#rf-lb-frame{max-width:min(92vw,560px);max-height:88vh;text-align:center}'
+'#rf-lb-img{max-width:100%;max-height:74vh;object-fit:contain;border:1px solid rgba(201,162,75,.75);border-radius:14px;box-shadow:0 18px 50px rgba(49,92,70,.25);background:#fffdf4;padding:6px;box-sizing:border-box}'
+'#rf-lb-cap{font-family:Georgia,serif;color:#315c46;margin:12px 0 2px;font-size:16px}'
+'#rf-lb-count{color:#8a7a4a;font-size:12px;letter-spacing:.18em}'
+'.rf-lb-btn{position:absolute;width:42px;height:42px;border-radius:50%;border:1px solid rgba(201,162,75,.6);background:rgba(255,253,244,.78);color:#315c46;font-size:20px;cursor:pointer;display:grid;place-items:center;z-index:2}'
+'#rf-lb-close{top:16px;right:16px}#rf-lb-prev{left:12px;top:50%;transform:translateY(-50%)}#rf-lb-next{right:12px;top:50%;transform:translateY(-50%)}';
document.head.appendChild(st);
function fixStamp(){
  document.querySelectorAll('body *').forEach(function(el){
    if(el.children.length>3)return;
    var t=(el.textContent||'').trim();if(t.length>42)return;
    if(t==='D&R'||/^D\s*&\s*R$/.test(t)||(/D&R/.test(t)&&/DIAN/.test(t)&&/RIZKI/.test(t))){
      var node=el,hops=0;
      while(node.parentElement&&hops<5){var p=node.parentElement,pt=(p.textContent||'').trim();if(pt.length>70)break;node=p;hops++;var r=node.getBoundingClientRect();if(r.width>320||r.height>320)break;}
      node.style.setProperty('display','flex','important');
      node.style.setProperty('background','transparent','important');
      node.style.setProperty('box-shadow','none','important');
      node.style.setProperty('border-radius','50%','important');
      node.style.setProperty('border','1.5px solid rgba(201,162,75,.85)','important');
      node.style.setProperty('color','#fff8e6','important');
      node.style.setProperty('text-shadow','0 1px 8px rgba(49,92,70,.55)','important');
      node.querySelectorAll('*').forEach(function(c){c.style.setProperty('background','transparent','important');c.style.setProperty('box-shadow','none','important');c.style.setProperty('display','revert','important');});
    }
  });
}
function pinNav(){
  var link=null;
  document.querySelectorAll('a,button').forEach(function(a){if((a.textContent||'').trim()==='Mempelai')link=a;});
  if(!link)return;
  var node=link,target=null;
  while(node&&node!==document.body){
    var cs=getComputedStyle(node);
    if(cs.position==='fixed'||cs.position==='sticky'){target=node;break;}
    node=node.parentElement;
  }
  if(!target)target=link.parentElement;
  if(!target)return;
  target.style.setProperty('position','fixed','important');
  target.style.setProperty('bottom','0px','important');
  target.style.setProperty('top','auto','important');
  target.style.setProperty('left','0px','important');
  target.style.setProperty('right','0px','important');
  target.style.setProperty('width','min(480px,100vw)','important');
  target.style.setProperty('max-width','100vw','important');
  target.style.setProperty('margin-left','auto','important');
  target.style.setProperty('margin-right','auto','important');target.style.setProperty('margin-bottom','0px','important');target.style.setProperty('margin-top','0px','important');target.style.setProperty('padding-bottom','env(safe-area-inset-bottom,0px)','important');target.style.setProperty('box-shadow','0 -6px 24px rgba(49,92,70,.14),0 160px 0 0 #fffdf6','important');
  target.style.setProperty('transform','none','important');
  target.style.setProperty('transition','none','important');
  target.style.setProperty('animation','none','important');
  target.style.setProperty('z-index','9990','important');
  document.body.style.setProperty('padding-bottom','64px','important');
}
function hideDup(){
  document.querySelectorAll('button').forEach(function(b){
    if((b.textContent||'').trim()==='MUAT ULANG UCAPAN'&&!document.getElementById('rf-wishes'))return;
    if((b.textContent||'').trim()==='MUAT ULANG UCAPAN'&&!(document.getElementById('rf-wishes')&&document.getElementById('rf-wishes').contains(b))){
      b.style.setProperty('display','none','important');
    }
  });
}
function fixDenahLabels(){
  document.querySelectorAll('svg[aria-label^="Denah rute"]').forEach(function(svg){
    if(svg.dataset.rfBig)return;svg.dataset.rfBig='1';
    svg.querySelectorAll('text').forEach(function(tx){
      var fs=parseFloat(tx.getAttribute('font-size')||'14');
      tx.setAttribute('font-size',String(Math.round(fs*1.18)));
      if(tx.textContent==='Bundaran Ngabul')tx.setAttribute('x','468');
      if(tx.textContent==='U')tx.setAttribute('x','54');
    });
    svg.querySelectorAll('circle').forEach(function(c){if(c.getAttribute('cx')==='592')c.setAttribute('cx','54');});
    svg.querySelectorAll('path').forEach(function(p){var d=p.getAttribute('d')||'';if(d.indexOf('M592')===0)p.setAttribute('d',d.replace('M592','M54'));});
  });
}
var lb=document.createElement('div');lb.id='rf-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Foto galeri');
lb.innerHTML='<div id="rf-lb-frame"><img id="rf-lb-img" alt=""><div id="rf-lb-cap"></div><div id="rf-lb-count"></div></div>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-close" aria-label="Tutup">\u00D7</button>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-prev" aria-label="Foto sebelumnya">\u2039</button>'
+'<button type="button" class="rf-lb-btn" id="rf-lb-next" aria-label="Foto berikutnya">\u203A</button>';
document.body.appendChild(lb);
var items=[],idx=0;
function collect(){items=[];document.querySelectorAll('main button').forEach(function(b){var img=b.querySelector('img');if(!img||!img.src)return;if((img.alt||'').indexOf('QRIS')!==-1)return;var cap=(b.textContent||'').trim();if(img.alt&&cap.indexOf(img.alt)===0)cap=cap.slice(img.alt.length).trim();items.push({btn:b,src:img.src,cap:cap||img.alt||''});});}
function show(i){if(!items.length)return;idx=(i+items.length)%items.length;document.getElementById('rf-lb-img').src=items[idx].src;document.getElementById('rf-lb-cap').textContent=items[idx].cap;document.getElementById('rf-lb-count').textContent=(idx+1)+' / '+items.length;lb.classList.add('open');document.body.style.overflow='hidden';}
function close(){lb.classList.remove('open');document.body.style.overflow='';}
window.addEventListener('click',function(e){if(lb.classList.contains('open'))return;var b=e.target&&e.target.closest?e.target.closest('button'):null;if(!b||!b.querySelector('img'))return;collect();for(var i=0;i<items.length;i++){if(items[i].btn===b){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();show(i);return;}}},true);
document.getElementById('rf-lb-close').addEventListener('click',close);
document.getElementById('rf-lb-prev').addEventListener('click',function(e){e.stopPropagation();show(idx-1);});
document.getElementById('rf-lb-next').addEventListener('click',function(e){e.stopPropagation();show(idx+1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
function run(){pinNav();hideDup();fixDenahLabels();}
run();setInterval(run,400);
window.addEventListener('scroll',pinNav,{passive:true});
window.addEventListener('resize',pinNav);
})();

;(function(){function h(){document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').replace(/\s+/g,' ').trim().toUpperCase()==='MUAT ULANG UCAPAN'){b.style.setProperty('display','none','important');}});}h();setInterval(h,300);})();

;(function(){var s=document.createElement('style');s.textContent='button[aria-label="Aktifkan mode gelap"],button[aria-label="Nonaktifkan mode gelap"]{right:14px!important;left:auto!important;top:14px!important}';document.head.appendChild(s);})();


;(function(){var s=document.createElement('style');s.textContent='body{padding-bottom:64px!important}#rf-credit{font-family:Georgia,serif!important}#rf-credit .rf-brand{font-size:15px!important;letter-spacing:.04em}';document.head.appendChild(s);function dedupe(){if(!document.getElementById('rf-wishes'))return;document.querySelectorAll('article').forEach(function(a){if(a.closest('#rf-wishes'))return;if(/Andi Prasetyo|Sari Wijaya|Budi Santoso/.test(a.textContent||''))a.style.setProperty('display','none','important');});}dedupe();setInterval(dedupe,400);})();

;(function(){var s=document.createElement('style');s.textContent='html,body{background:#f7f1e3!important}nav[aria-label="Navigasi undangan"]{border-radius:0!important;margin:0 auto!important}.rf-denah,.rf-map{background:linear-gradient(180deg,#fffdf4,#f4ecd9)!important;border:1px solid rgba(201,162,75,.55)!important;border-radius:18px!important;box-shadow:0 10px 28px rgba(49,92,70,.12)!important;padding:14px!important}.rf-toggle{background:rgba(255,253,244,.9)!important;border:1px solid rgba(201,162,75,.5)!important;border-radius:999px!important;padding:4px!important}.rf-toggle button{border-radius:999px!important}svg[aria-label^="Denah"]{background:#fdf8ec!important;border-radius:14px!important}';document.head.appendChild(s);})();

;(function(){function fix(){var rf=document.getElementById('rf-wishes');if(rf){document.querySelectorAll('article,li,div').forEach(function(a){if(a.closest('#rf-wishes')||a.contains(rf))return;var t=(a.textContent||'').replace(/\s+/g,' ');if(t.length<420&&/(Andi Prasetyo|Sari Wijaya|Budi Santoso)/.test(t)&&/(Desember 2026|Januari 2027|Hadir|Tidak Hadir)/.test(t)&&a.querySelectorAll('article,li').length===0)a.style.setProperty('display','none','important');});}var c=document.getElementById('rf-credit');if(c&&!c.dataset.rfElegan){c.dataset.rfElegan='1';c.innerHTML='<div style="font:600 14px Georgia,serif;letter-spacing:.06em;color:#315c46">Rainyfabs Studio</div><div style="font:italic 10.5px Georgia,serif;color:#8a6d2f;margin:3px 0 8px">Undangan Digital \u00b7 Konten Kreatif \u00b7 Jepara</div><a href="https://www.instagram.com/rainyfabsstore/" target="_blank" rel="noopener" style="display:inline-block;padding:6px 14px;border:1px solid rgba(201,162,75,.7);border-radius:999px;color:#315c46;text-decoration:none;font:600 11px Georgia,serif">Mau seperti ini? @rainyfabsstore</a>';c.style.cssText='text-align:center;padding:16px 16px 76px;background:transparent';}}fix();setInterval(fix,400);})();

;(function(){function e(){try{var ig=document.querySelector('a[href*="instagram.com/rainyfabsstore"]');if(!ig)return;if(document.getElementById('rf-elegan-credit')){document.querySelectorAll('a[href*="instagram.com/rainyfabsstore"]').forEach(function(a){if(!a.closest('#rf-elegan-credit')){var p=a;while(p&&p.textContent.indexOf('Rainyfabs Studio')<0)p=p.parentElement;if(p&&p.textContent.length<300)p.style.setProperty('display','none','important');}});return;}var d=document.createElement('div');d.id='rf-elegan-credit';d.style.cssText='text-align:center;padding:18px 12px 24px';d.innerHTML='<div style="display:flex;align-items:center;gap:10px;justify-content:center;margin:0 auto 8px;max-width:280px"><span style="flex:1;height:1px;background:linear-gradient(90deg,transparent,#c9a227)"></span><span style="color:#c9a227">\u2665</span><span style="flex:1;height:1px;background:linear-gradient(90deg,#c9a227,transparent)"></span></div><div style="font-size:9px;letter-spacing:.32em;color:#8a6d2f">UNDANGAN DIGITAL INI DIBUAT OLEH</div><div style="font-family:Pinyon Script,Great Vibes,cursive;font-size:38px;line-height:1.1;color:#d98aa6">Rainyfabs Studio</div><p style="font-style:italic;font-size:12px;color:#7a6a55;margin:2px 0 12px">Undangan digital \u00b7 konten kreatif \u00b7 Jepara</p><p><a style="display:inline-flex;gap:7px;align-items:center;border:1px solid #c9a227;border-radius:999px;padding:7px 16px;color:#8a6d2f;text-decoration:none;font-size:12px" href="https://www.instagram.com/rainyfabsstore/" target="_blank" rel="noopener">\u25ce Mau seperti ini? @rainyfabsstore</a></p>';ig.parentElement.parentElement.appendChild(d);var s=ig.parentElement;while(s){var pp=s.previousElementSibling;if(s.textContent.indexOf('Rainyfabs')>=0||s.textContent.indexOf('Undangan Digital')>=0||s.textContent.indexOf('Mau seperti')>=0)s.style.setProperty('display','none','important');s=pp;}}catch(x){}}e();setInterval(e,500);})();
