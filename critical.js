(function(){
function set(el,p,v){el.style.setProperty(p,v,'important');}
function fix(){
  document.documentElement.style.setProperty('margin-bottom','0','important');document.documentElement.style.setProperty('text-size-adjust','100%','important');document.body.style.setProperty('-webkit-text-size-adjust','100%','important');
  document.documentElement.style.setProperty('padding-bottom','0','important');
  document.body.style.setProperty('margin','0','important');
  document.body.style.setProperty('margin-bottom','0','important');
  document.body.style.setProperty('padding-bottom','0','important');document.documentElement.style.setProperty('height','100svh','important');document.documentElement.style.setProperty('overflow','hidden','important');document.body.style.setProperty('height','100svh','important');document.body.style.setProperty('overflow','hidden','important');document.body.style.setProperty('position','relative','important');var mn=document.querySelector('main');if(mn){mn.style.setProperty('height','100svh','important');mn.style.setProperty('overflow-y','auto','important');mn.style.setProperty('padding-bottom','76px','important');mn.style.setProperty('-webkit-overflow-scrolling','touch','important');}
  document.body.style.setProperty('background','#f7f1e3','important');
  var nav=document.querySelector('nav[aria-label="Navigasi undangan"]');
  if(nav){set(nav,'position','fixed');set(nav,'bottom','0');set(nav,'left','0');set(nav,'right','0');set(nav,'margin','0 auto');set(nav,'width','100vw');set(nav,'max-width','100vw');set(nav,'border-radius','0');set(nav,'transform','none');set(nav,'transition','none');set(nav,'z-index','9999');}
  var rf=document.getElementById('rf-wishes');
  if(rf){document.querySelectorAll('article,li,div').forEach(function(a){if(a.closest('#rf-wishes')||a.contains(rf))return;var t=(a.textContent||'').replace(/\s+/g,' ');if(t.length<420&&/(Andi Prasetyo|Sari Wijaya|Budi Santoso)/.test(t)&&/(Desember 2026|Hadir)/.test(t)&&a.querySelectorAll('article,li').length===0)a.remove();});}
  document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').replace(/\s+/g,' ').trim().toUpperCase()==='MUAT ULANG UCAPAN')b.remove();});
  var ig=document.querySelector('a[href*="instagram.com/rainyfabsstore"]');var dup=document.getElementById('rf-credit');if(dup)dup.remove();var c=ig?ig.parentElement.parentElement:null;
  if(c&&(c.textContent||'').indexOf('UNDANGAN DIGITAL INI')<0){c.innerHTML='<div style="width:56px;height:1px;background:linear-gradient(90deg,transparent,#c9a24b,transparent);margin:0 auto 4px"></div><div style="color:#c9a24b;font-size:11px;margin-bottom:8px">\u2665</div><div style="font:600 9px Georgia,serif;letter-spacing:.32em;color:#8a6d2f">UNDANGAN DIGITAL INI DIBUAT OLEH</div><div style="font-family:'Pinyon Script','Great Vibes',cursive;font-size:34px;line-height:1.15;color:#d98aa6">Rainyfabs Studio</div><div style="font:italic 10.5px Georgia,serif;color:#8a6d2f;margin:3px 0 8px">Undangan digital \u00b7 konten kreatif \u00b7 Jepara</div><a href="https://www.instagram.com/rainyfabsstore/" target="_blank" rel="noopener" style="display:inline-block;padding:6px 14px;border:1px solid rgba(201,162,75,.7);border-radius:999px;color:#315c46;text-decoration:none;font:600 11px Georgia,serif">Mau seperti ini? @rainyfabsstore</a>';c.style.cssText='text-align:center;padding:16px 16px 76px;background:transparent';}
  document.querySelectorAll('.rf-denah,.rf-map').forEach(function(p){p.style.cssText+=';background:#eef3e4!important;border:1px solid rgba(201,162,75,.55)!important;border-radius:18px!important;padding:14px!important';});
  document.querySelectorAll('.rf-toggle button').forEach(function(b){set(b,'white-space','nowrap');set(b,'font-size','10.5px');set(b,'line-height','1.3');});
}
var st=document.createElement('style');st.textContent='main{scrollbar-width:none!important}main::-webkit-scrollbar{display:none!important;width:0!important}';document.head.appendChild(st);fix();setInterval(fix,300);if(window.visualViewport){visualViewport.addEventListener('resize',fix);visualViewport.addEventListener('scroll',fix);}
})();
