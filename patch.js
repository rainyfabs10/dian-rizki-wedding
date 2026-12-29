/* Rainyfabs patch: cover stamp removal, map toggle, guest toggles DEFAULT OFF v68 (Watermark/Kunci Salin/Blur/Sembunyikan Kado hanya dari parameter link tamu), calendar, credit */
(function(){
'use strict';
var q=new URLSearchParams(location.search);
var wm=false,kunci=false,blurOn=false,hideGift=false;
var FEATURE_API='https://script.google.com/macros/s/AKfycbxKB8fGZyUF4FCEUz8uIKJu07OP5lY8zfp7vIvDM8UaZU0M989_0ZK4QY42v0eHadE_/exec';
var bunga=false;function petals(){var el=document.getElementById('petals');if(el)el.style.display=bunga?'':'none';}petals();
function applyFeatures(){
  gift();watermark();copyLock();blurGuard();petals();
}
function loadFeatures(){
  if(!guest)return;
  var heads=document.querySelectorAll('h1,h2,h3'),giftSection=null;
  heads.forEach(function(h){if(h.textContent.trim()==='Tanda Kasih')giftSection=h.closest('section')||h.parentElement;});
  if(giftSection)giftSection.style.visibility='hidden';
  var done=false;
  function finish(f){
    if(done)return;done=true;
    if(giftSection)giftSection.style.visibility='';
    if(f){wm=!!f.watermark;kunci=!!f.kunciSalin;blurOn=!!f.blur;hideGift=!!f.sembunyikanKado;bunga=!!f.bungaJatuh;}
    applyFeatures();
  }
  var timer=setTimeout(function(){finish(null);},2500);
  fetch(FEATURE_API+'?action=featureGet&to='+encodeURIComponent(guest))
    .then(function(r){return r.json();})
    .then(function(d){clearTimeout(timer);finish(d&&d.ok?d.features:null);})
    .catch(function(){clearTimeout(timer);finish(null);});
}
var guest=q.get('to')||'';
var css=document.createElement('style');
css.textContent=''
+'.rf-toggle{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 10px}'
+'.rf-toggle button{border:1px solid #315c46;background:#fff;color:#315c46;border-radius:999px;padding:9px 16px;font:600 13px/1.2 inherit;cursor:pointer;transition:all .25s}'
+'.rf-toggle button[aria-pressed="true"]{background:#315c46;color:#fff;box-shadow:0 4px 14px rgba(49,92,70,.35)}'
+'.rf-cap{text-align:center;font-size:13px;line-height:1.6;opacity:.85;margin:10px 6px 4px}'
+'.rf-route{stroke-dasharray:10 8;animation:rfdash 1.6s linear infinite}'
+'@keyframes rfdash{to{stroke-dashoffset:-36}}'
+'#rf-credit{text-align:center;padding:34px 20px 44px;border-top:1px solid rgba(49,92,70,.18);margin-top:10px}'
+'#rf-credit .rf-small{letter-spacing:.28em;font-size:10px;opacity:.65;text-transform:uppercase}'
+'#rf-credit .rf-brand{font-size:22px;font-weight:700;color:#315c46;margin:8px 0 4px}'
+'#rf-credit p{font-size:12.5px;opacity:.8;margin:2px 0}'
+'#rf-credit a{color:#315c46;font-weight:600;text-decoration:none}';
document.head.appendChild(css);
function hideStamp(){
  var els=document.querySelectorAll('body *');
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.children.length>3)continue;
    var t=(el.textContent||'').trim();
    if(t.length>42)continue;
    if(t==='D&R'||/^D\s*&\s*R$/.test(t)||(/D&R/.test(t)&&/DIAN/.test(t)&&/RIZKI/.test(t))){
      var node=el,hops=0;
      while(node.parentElement&&hops<5){
        var p=node.parentElement,r=p.getBoundingClientRect(),pt=(p.textContent||'').trim();
        if(r.width>320||r.height>320||pt.length>70)break;
        node=p;hops++;
      }
      node.style.setProperty('display','none','important');
    }
  }
}
var svgMap='<svg viewBox="0 0 640 430" role="img" aria-label="Denah rute dari Bundaran Ngabul ke lokasi acara" style="width:100%;height:auto;display:block;border-radius:14px;background:#f4efe2">'
+'<rect width="640" height="430" fill="#f4efe2"/>'
+'<path d="M0 430 C160 350 110 250 250 175 S520 55 640 85 L640 430 Z" fill="#e6ecd8" opacity=".75"/>'
+'<path d="M520 92 H150 V340" fill="none" stroke="#d8c9a3" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path d="M520 92 H150 V340" fill="none" stroke="#fffdf6" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path class="rf-route" d="M520 92 H150 V340" fill="none" stroke="#315c46" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
+'<circle cx="520" cy="92" r="34" fill="#fffdf6" stroke="#d8c9a3" stroke-width="12"/>'
+'<circle cx="520" cy="92" r="13" fill="#9db98a"/>'
+'<circle r="7" fill="#b3543f"><animateMotion dur="5s" repeatCount="indefinite" path="M520 92 H150 V340"/></circle>'
+'<g font-family="inherit" fill="#33413a">'
+'<text x="520" y="42" text-anchor="middle" font-size="19" font-weight="700">Bundaran Ngabul</text>'
+'<text x="335" y="72" text-anchor="middle" font-size="16" font-style="italic">Jl. Sultan Hadlirin \u2190 ke barat</text>'
+'<rect x="118" y="168" width="64" height="16" rx="4" fill="#315c46"/>'
+'<text x="176" y="176" font-size="16" font-weight="700">Gapura Balai Desa</text>'
+'<text x="176" y="198" font-size="16" font-weight="700">Sukodono</text>'
+'<text x="176" y="252" font-size="15" font-style="italic">ke selatan \u2193</text>'
+'<text x="176" y="330" font-size="15">SD Negeri 2 Sukodono</text>'
+'<text x="176" y="366" font-size="18" font-weight="700" fill="#b3543f">\uD83D\uDCCD Lokasi Acara</text>'
+'<text x="176" y="390" font-size="14">di belakang SD Negeri 2 Sukodono</text>'
+'</g></svg>';
function mapToggle(){
  var imgs=document.querySelectorAll('img,svg,[role="img"]');
  imgs.forEach(function(img){
    if(img.dataset.rfMap)return;
    var alt=(img.getAttribute('alt')||'')+' '+(img.getAttribute('aria-label')||'')+' '+(img.getAttribute('title')||'');
    if(alt.indexOf('Peta rute')===-1&&alt.indexOf('Gapura Sukodono')===-1)return;
    img.dataset.rfMap='1';
    var wrap=document.createElement('div');
    img.parentNode.insertBefore(wrap,img);
    var bar=document.createElement('div');bar.className='rf-toggle';
    bar.setAttribute('role','group');bar.setAttribute('aria-label','Pilihan denah lokasi');
    var b1=document.createElement('button');b1.type='button';b1.textContent='Dari Bundaran Ngabul';
    var b2=document.createElement('button');b2.type='button';b2.textContent='Detail Sukodono';
    var paneA=document.createElement('div');paneA.innerHTML=svgMap;
    var capA=document.createElement('p');capA.className='rf-cap';
    capA.textContent='Dari Bundaran Ngabul ke barat menyusuri Jl. Sultan Hadlirin, masuk Gapura Balai Desa Sukodono, lalu ke selatan \u2014 lokasi di belakang SD Negeri 2 Sukodono.';
    paneA.appendChild(capA);
    var paneB=document.createElement('div');
    var capB=document.createElement('p');capB.className='rf-cap';
    capB.textContent='Detail dari Gapura Balai Desa Sukodono menuju lokasi acara di belakang SD Negeri 2 Sukodono.';
    paneB.appendChild(img);paneB.appendChild(capB);
    function show(which){
      paneA.style.display=which==='a'?'':'none';
      paneB.style.display=which==='b'?'':'none';
      b1.setAttribute('aria-pressed',which==='a'?'true':'false');
      b2.setAttribute('aria-pressed',which==='b'?'true':'false');
    }
    b1.addEventListener('click',function(){show('a');});
    b2.addEventListener('click',function(){show('b');});
    bar.appendChild(b1);bar.appendChild(b2);
    wrap.appendChild(bar);wrap.appendChild(paneA);wrap.appendChild(paneB);
    show('a');
  });
}
function credit(){
  var old=document.getElementById('rf-credit');if(old&&old.textContent.indexOf('UNDANGAN DIGITAL INI')<0)old.remove();else if(old)return;
  var d=document.createElement('div');d.id='rf-credit';
  d.innerHTML='<div style="display:flex;align-items:center;gap:10px;justify-content:center;margin:0 auto 10px;max-width:280px"><span style="flex:1;height:1px;background:linear-gradient(90deg,transparent,#c9a227)"></span><span style="color:#c9a227">♥</span><span style="flex:1;height:1px;background:linear-gradient(90deg,#c9a227,transparent)"></span></div><div style="font-size:9px;letter-spacing:.32em;color:#8a6d2f">UNDANGAN DIGITAL INI DIBUAT OLEH</div>'
  +'<div style="font-family:Pinyon Script,Great Vibes,cursive;font-size:38px;line-height:1.1;color:#d98aa6">Rainyfabs Studio</div>'
  +'<p style="font-style:italic;font-size:12px;color:#7a6a55;margin:2px 0 12px">Undangan digital \u00B7 konten kreatif \u00B7 Jepara</p>'
  +'<p><a style="display:inline-flex;gap:7px;align-items:center;border:1px solid #c9a227;border-radius:999px;padding:7px 16px;color:#8a6d2f;text-decoration:none;font-size:12px" href="https://www.instagram.com/rainyfabsstore/" target="_blank" rel="noopener">◎ Mau seperti ini? @rainyfabsstore</a></p>';
  var main=document.querySelector('main')||document.body;
  main.appendChild(d);
}
function gift(){
  if(!hideGift)return;
  document.querySelectorAll('h1,h2,h3').forEach(function(h){
    if(h.textContent.trim()==='Tanda Kasih'){
      var s=h.closest('section')||h.parentElement;
      if(s)s.style.setProperty('display','none','important');
    }
  });
}
function watermark(){
  if(!wm||document.getElementById('rf-wm'))return;
  var o=document.createElement('div');o.id='rf-wm';o.setAttribute('aria-hidden','true');
  o.style.cssText='position:fixed;inset:-20%;z-index:9998;pointer-events:none;display:flex;flex-wrap:wrap;align-content:space-around;justify-content:space-around;transform:rotate(-24deg);opacity:.08;font-size:19px;font-weight:700;color:#315c46;overflow:hidden';
  var label=(guest?guest+' \u00B7 ':'')+'Dian & Rizki';
  for(var i=0;i<48;i++){var s=document.createElement('span');s.textContent=label;s.style.cssText='margin:26px 18px;white-space:nowrap';o.appendChild(s);}
  document.body.appendChild(o);
}
function copyLock(){
  if(!kunci)return;
  var st=document.createElement('style');
  st.textContent='body{-webkit-user-select:none;user-select:none}input,textarea{-webkit-user-select:text;user-select:text}';
  document.head.appendChild(st);
  ['copy','cut','contextmenu'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var t=e.target;
      if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
      e.preventDefault();
    },true);
  });
}
function blurGuard(){
  if(!blurOn||document.getElementById('rf-blur'))return;
  var o=document.createElement('div');o.id='rf-blur';o.setAttribute('aria-hidden','true');
  o.style.cssText='position:fixed;inset:0;z-index:9999;display:none;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);background:rgba(247,242,233,.45)';
  document.body.appendChild(o);
  function show(){o.style.display='block';}
  function hide(){o.style.display='none';}
  document.addEventListener('visibilitychange',function(){document.hidden?show():hide();});
  window.addEventListener('blur',show);
  window.addEventListener('focus',hide);
}
function calendar(){
  var title='Pernikahan Dian & Rizki';
  var loc='Sukodono RT 05 RW 02, Tahunan, Jepara (di belakang SD Negeri 2 Sukodono)';
  var desc='Akad nikah 10.00 WIB, resepsi 12.00 WIB s.d. selesai. Undangan: https://dian-rizki-wedding.vercel.app/';
  var begin=Date.UTC(2027,0,20,3,0,0),end=Date.UTC(2027,0,20,7,0,0);
  function ics(){
    var body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rainyfabs Studio//Undangan//ID','BEGIN:VEVENT',
    'UID:dian-rizki-20270120@rainyfabs','DTSTAMP:20261226T150000Z','DTSTART:20270120T030000Z','DTEND:20270120T070000Z',
    'SUMMARY:'+title,'LOCATION:'+loc,'DESCRIPTION:'+desc,
    'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Besok: '+title,'END:VALARM','END:VEVENT','END:VCALENDAR'].join(String.fromCharCode(13,10));
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));
    a.download='Pernikahan-Dian-Rizki.ics';document.body.appendChild(a);a.click();a.remove();
  }
  document.querySelectorAll('button,a').forEach(function(el){
    if(el.dataset.rfCal)return;
    if((el.textContent||'').toUpperCase().indexOf('SIMPAN KE KALENDER')===-1)return;
    el.dataset.rfCal='1';
    el.addEventListener('click',function(e){
      e.preventDefault();e.stopPropagation();
      var ua=navigator.userAgent||'';
      if(/Android/i.test(ua)){
        var intent='intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.item/event'
        +';S.title='+encodeURIComponent(title)
        +';l.beginTime='+begin+';l.endTime='+end
        +';S.eventLocation='+encodeURIComponent(loc)
        +';S.description='+encodeURIComponent(desc)+';end';
        var left=false;
        var onVis=function(){if(document.hidden)left=true;};
        document.addEventListener('visibilitychange',onVis);
        location.href=intent;
        setTimeout(function(){
          document.removeEventListener('visibilitychange',onVis);
          if(!left&&!document.hidden)ics();
        },1800);
      }else if(/iPhone|iPad|iPod/i.test(ua)){
        ics();
      }else{
        window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)
        +'&dates=20270120T030000Z/20270120T070000Z&details='+encodeURIComponent(desc)
        +'&location='+encodeURIComponent(loc),'_blank');
      }
    },true);
  });
}
function run(){mapToggle();credit();loadFeatures();}
/* TEMP diagnostic rfdebug: capture wishes API calls in this session only */
if(false){ /* diagnostic disabled */
  var NL=String.fromCharCode(10);
  var log=[];window.__rflog=log;
  var of=window.fetch;
  window.fetch=function(u,o){o=o||{};var rec={m:o.method||'GET',u:String((u&&u.url)||u),b:typeof o.body==='string'?o.body.slice(0,600):''};log.push(rec);
    return of.apply(this,arguments).then(function(r){try{r.clone().text().then(function(t){rec.r=t.slice(0,2500);});}catch(e){}return r;});};
  var xo=XMLHttpRequest.prototype.open,xs=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__rf={m:m,u:String(u)};return xo.apply(this,arguments);};
  XMLHttpRequest.prototype.send=function(b){var rec=this.__rf||{};rec.b=typeof b==='string'?b.slice(0,600):'';log.push(rec);
    var self=this;this.addEventListener('load',function(){try{rec.r=String(self.responseText||'').slice(0,2500);}catch(e){}});return xs.apply(this,arguments);};
  setInterval(function(){var pre=document.getElementById('rf-debug');
    if(!pre){pre=document.createElement('pre');pre.id='rf-debug';pre.style.cssText='position:relative;z-index:10000;background:#111;color:#0f0;font-size:11px;white-space:pre-wrap;word-break:break-all;padding:12px';document.body.appendChild(pre);}
    var res='';try{res=performance.getEntriesByType('resource').map(function(e){return e.initiatorType+' '+e.name.split('?')[0];}).join(NL);}catch(e){}
    pre.textContent='RFDEBUG'+NL+JSON.stringify(log,null,1)+NL+'RESOURCES'+NL+res;},1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[400,1200,2500,5000].forEach(function(ms){setTimeout(function(){mapToggle();credit();},ms);});
})();

/* Tanda Kasih: transfer bank utama, hadiah fisik, QRIS alternatif terakhir */
(function(){
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function findText(root,needle){var all=root.querySelectorAll('*');for(var i=0;i<all.length;i++){var t=txt(all[i]);if(t.indexOf(needle)>-1&&all[i].children.length===0)return all[i];}return null;}
function common(a,b,c){var seen=[];var n=a;while(n){seen.push(n);n=n.parentElement;}n=b;while(n&&seen.indexOf(n)===-1)n=n.parentElement;var ab=n;while(ab&&!ab.contains(c))ab=ab.parentElement;return ab;}
function apply(){
var sec=document.getElementById('kado')||document.body;
var qHead=findText(sec,'SATU QRIS UNTUK SEMUA')||findText(sec,'QRIS \u00b7 ALTERNATIF');
var bank=findText(sec,'SEABANK');
var fisik=findText(sec,'KIRIM HADIAH FISIK');
if(!qHead||!bank||!fisik)return;
if(txt(qHead).indexOf('SATU QRIS')>-1)qHead.textContent='QRIS \u00b7 ALTERNATIF';
var scan=findText(sec,'Silakan scan salah satu QRIS di bawah ini');
if(scan)scan.textContent='Sebagai alternatif, silakan scan salah satu QRIS di atas.';
var box=common(qHead,bank,fisik);if(!box)return;
var cs=getComputedStyle(box);
if(cs.display!=='flex'){box.style.display='flex';box.style.flexDirection='column';if(cs.rowGap&&cs.rowGap!=='normal')box.style.rowGap=cs.rowGap;}
Array.prototype.forEach.call(box.children,function(ch){
var t=txt(ch).toUpperCase();
if(ch.id==='rf-kado-note')ch.style.order='1';
else if(t.indexOf('QRIS')>-1&&t.indexOf('SEABANK')===-1&&t.indexOf('KIRIM HADIAH FISIK')===-1)ch.style.order='4';
else if(t.indexOf('KIRIM HADIAH FISIK')>-1&&t.indexOf('QRIS')===-1)ch.style.order='3';
else if(t.indexOf('SEABANK')>-1||t.indexOf('BANK BRI')>-1||t.indexOf('E-WALLET')>-1)ch.style.order='2';
else if(!ch.style.order)ch.style.order='0';
});
if(!document.getElementById('rf-kado-note')){
var note=document.createElement('div');note.id='rf-kado-note';
note.style.cssText='order:1;align-self:stretch;width:100%;max-width:560px;margin:0 auto;box-sizing:border-box;text-align:center;padding:14px 20px;border:1px solid rgba(84,130,105,.35);border-radius:16px;background:rgba(127,160,140,.12);';
note.innerHTML='<div style="font-size:11px;font-weight:700;letter-spacing:.18em;margin-bottom:6px;">TRANSFER BANK \u00b7 PILIHAN UTAMA</div><div style="font-size:13.5px;line-height:1.65;">Untuk riwayat yang lebih jelas, kami menyarankan transfer bank. Mohon konfirmasi kepada kami setelah transfer. Terima kasih.</div>';
box.appendChild(note);
}
sec.querySelectorAll('img').forEach(function(img){if((img.alt||'').toUpperCase().indexOf('QRIS')>-1&&img.parentElement){img.parentElement.style.backgroundColor='#fff';img.style.backgroundColor='#fff';}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
[400,1200,2500,5000].forEach(function(ms){setTimeout(apply,ms);});
setInterval(apply,1500);
})();

(function(){
function fix(){
var sec=document.getElementById('kado')||document.body;
var best=null;sec.querySelectorAll('*').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ').trim();if(t.indexOf('Silakan scan salah satu QRIS di atas dengan')>-1&&t.length<420&&el.children.length<=3){if(!best||t.length<best.textContent.length)best=el;}});
if(best)best.textContent='Sebagai alternatif, silakan scan salah satu QRIS di atas.';
var note=document.getElementById('rf-kado-note');
if(note&&note.parentElement){Array.prototype.forEach.call(note.parentElement.children,function(ch){var t=(ch.textContent||'').toUpperCase();if(ch.id!=='rf-kado-note'&&t.indexOf('QRIS')===-1&&t.indexOf('KIRIM HADIAH FISIK')===-1&&(t.indexOf('SEABANK')>-1||t.indexOf('E-WALLET')>-1||t.indexOf('BRI')>-1||t.indexOf('DANA')>-1))ch.style.order='2';});}
}
fix();[400,1200,2500,5000].forEach(function(ms){setTimeout(fix,ms);});setInterval(fix,1200);
})();
