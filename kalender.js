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
