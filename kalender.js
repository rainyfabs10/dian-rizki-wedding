/* Simpan Tanggal: Android native calendar intent first (Chrome/Firefox/Xiaomi), iOS .ics, desktop Google Calendar */
(function(){
'use strict';(function(){function add(short,handle){if(document.querySelector('a[data-ig="'+handle+'"]'))return;var h=[].slice.call(document.querySelectorAll('h3')).filter(function(e){return e.textContent.trim()===short})[0];if(!h)return;var a=document.createElement('a');a.href='https://www.instagram.com/'+handle+'/';a.target='_blank';a.rel='noopener';a.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none"/></svg><span>@'+handle+'</span>';a.setAttribute('data-ig',handle);a.style.cssText='display:flex;align-items:center;justify-content:center;gap:6px;margin-top:4px;font-size:13px;letter-spacing:.08em;color:#7c4a3a;text-decoration:none;text-align:center';var t=h.nextElementSibling;(t||h).insertAdjacentElement('afterend',a)}function run(){add('Dian','dianovita582');add('Rizki','rainyfabs')}run();setInterval(run,800)})();
var title='Pernikahan Dian & Rizki';
var loc='Sukodono RT 05 RW 02, Tahunan, Jepara (di belakang SD Negeri 2 Sukodono)';
var desc='Akad nikah 10.00 WIB, resepsi 12.00 WIB s.d. selesai. Undangan: https://dian-rizki-wedding.vercel.app/';
var begin=Date.UTC(2027,0,20,3,0,0); /* 10.00 WIB */
var end=Date.UTC(2027,0,20,8,0,0);   /* 15.00 WIB */
function googleUrl(){
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)
  +'&dates=20270120T030000Z/20270120T080000Z&details='+encodeURIComponent(desc)
  +'&location='+encodeURIComponent(loc);
}
function ics(){
  var body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rainyfabs Studio//Undangan//ID','BEGIN:VEVENT',
  'UID:dian-rizki-20270120@rainyfabs','DTSTAMP:20261226T150000Z','DTSTART:20270120T030000Z','DTEND:20270120T080000Z',
  'SUMMARY:'+title,'LOCATION:'+loc,'DESCRIPTION:'+desc,
  'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Besok: '+title,'END:VALARM','END:VEVENT','END:VCALENDAR'].join(String.fromCharCode(13,10));
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));
  a.download='Pernikahan-Dian-Rizki.ics';document.body.appendChild(a);a.click();a.remove();
}
function androidIntent(){
  var extras=';S.title='+encodeURIComponent(title)
  +';l.beginTime='+begin+';l.endTime='+end
  +';S.eventLocation='+encodeURIComponent(loc)
  +';S.description='+encodeURIComponent(desc)
  +';S.eventTimezone=Asia%2FJakarta';
  /* content-scheme intent URI: handled by Chrome and Firefox Android, opens native calendar (incl. MIUI/HyperOS) */
  return 'intent://com.android.calendar/events#Intent;scheme=content;action=android.intent.action.INSERT;type=vnd.android.cursor.item/event'+extras+';end';
}
document.addEventListener('click',function(e){
  var el=e.target&&e.target.closest?e.target.closest('button,a'):null;
  if(!el)return;
  var t=(el.textContent||'').toUpperCase();
  if(t.indexOf('SIMPAN KE KALENDER')===-1&&t.indexOf('SIMPAN TANGGAL')===-1)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  var ua=navigator.userAgent||'';
  if(/Android/i.test(ua)){
    var left=false;
    var onVis=function(){if(document.hidden)left=true;};
    document.addEventListener('visibilitychange',onVis);
    window.addEventListener('pagehide',function(){left=true;},{once:true});
    location.href=androidIntent();
    setTimeout(function(){
      document.removeEventListener('visibilitychange',onVis);
      if(!left&&!document.hidden){
        /* intent truly failed: Google Calendar web, never an .ics download on Android */
        location.href=googleUrl();
      }
    },2600);
  }else if(/iPhone|iPad|iPod|Macintosh/i.test(ua)){
    ics();
  }else{
    window.open(googleUrl(),'_blank');
  }
},true);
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
var best=null;sec.querySelectorAll('*').forEach(function(el){var t=txt(el);if(t.indexOf('Silakan scan salah satu QRIS di atas dengan')>-1&&t.length<420&&el.children.length<=3){if(!best||t.length<txt(best).length)best=el;}});
if(best)best.textContent='Sebagai alternatif, silakan scan salah satu QRIS di atas.';
var box=common(qHead,bank,fisik);if(!box)return;
var cs=getComputedStyle(box);
if(cs.display!=='flex'){box.style.display='flex';box.style.flexDirection='column';if(cs.rowGap&&cs.rowGap!=='normal')box.style.rowGap=cs.rowGap;}
Array.prototype.forEach.call(box.children,function(ch){
var t=txt(ch).toUpperCase();
if(ch.id==='rf-kado-note')ch.style.order='1';
else if(t.indexOf('QRIS')>-1&&t.indexOf('SEABANK')===-1&&t.indexOf('KIRIM HADIAH FISIK')===-1)ch.style.order='4';
else if(t.indexOf('KIRIM HADIAH FISIK')>-1&&t.indexOf('QRIS')===-1)ch.style.order='3';
else if(t.indexOf('QRIS')===-1&&(t.indexOf('SEABANK')>-1||t.indexOf('E-WALLET')>-1||t.indexOf('BRI')>-1||t.indexOf('DANA')>-1))ch.style.order='2';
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
