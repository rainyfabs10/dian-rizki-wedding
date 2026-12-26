/* Guest wishes via Google Apps Script (fetch first, JSONP fallback, token/isOwn) */
(function(){
'use strict';
var EP='https://script.google.com/macros/s/AKfycbxKB8fGZyUF4FCEUz8uIKJu07OP5lY8zfp7vIvDM8UaZU0M989_0ZK4QY42v0eHadE_/exec';
var q=new URLSearchParams(location.search);
var guest=q.get('to')||'';
var token=guest||'';
try{
  if(!token){token=localStorage.getItem('rf_wish_token')||'';}
  if(!token){token='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);localStorage.setItem('rf_wish_token',token);}
}catch(e){if(!token)token='tamu';}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmtDate(v){var d=new Date(v);if(isNaN(d))return '';
  try{return d.toLocaleString('id-ID',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(/\./g,':')+' WIB';}catch(e){return d.toLocaleString();}}
function init(){
  if(document.getElementById('rf-wishes'))return true;
  var h=null;
  document.querySelectorAll('h1,h2,h3').forEach(function(x){if(x.textContent.trim()==='Ucapan dari Tamu')h=x;});
  if(!h)return false;
  var sec=h.closest('section')||h.parentElement;
  var box=document.createElement('div');box.id='rf-wishes';
  box.style.cssText='margin:18px auto;max-width:560px;text-align:left;padding:0 6px';
  h.parentNode.insertBefore(box,h.nextSibling);
  function hideOriginal(){
    sec.querySelectorAll('p,div,span,button').forEach(function(el){
      if(box.contains(el))return;
      var t=(el.textContent||'').trim();
      if(t.indexOf('Daftar ucapan belum dapat dimuat')===0||t==='Memuat ucapan tamu\u2026'||t==='Memuat ucapan tamu...'||t==='MUAT ULANG UCAPAN'){
        el.style.setProperty('display','none','important');
      }
    });
  }
  function render(rows){
    hideOriginal();
    var html='<p style="text-align:center;font-size:13px;opacity:.75;margin:6px 0 14px">'+rows.length+' ucapan terkirim</p>';
    rows.slice().reverse().forEach(function(r){
      html+='<article style="background:rgba(255,255,255,.65);border:1px solid rgba(49,92,70,.16);border-radius:16px;padding:14px 16px;margin:0 0 12px;box-shadow:0 4px 16px rgba(49,92,70,.07)">'
      +'<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap">'
      +'<strong style="color:#315c46">'+esc(r.nama)+'</strong>'
      +(r.kehadiran?'<span style="font-size:11px;border:1px solid rgba(49,92,70,.35);color:#315c46;border-radius:999px;padding:2px 9px">'+esc(r.kehadiran)+'</span>':'')
      +'</div><p style="margin:7px 0 5px;line-height:1.65;font-size:14.5px">'+esc(r.ucapan)+'</p>'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">'
      +'<small style="opacity:.6">'+esc(fmtDate(r.waktu))+'</small>'
      +(r.isOwn?'<button type="button" data-rf-del="'+esc(r.id)+'" style="border:1px solid rgba(179,84,63,.5);background:transparent;color:#b3543f;border-radius:999px;padding:4px 13px;font-size:12px;cursor:pointer">Hapus</button>':'')
      +'</div></article>';
    });
    box.innerHTML=html;
  }
  function fail(){
    hideOriginal();
    box.innerHTML='<p style="text-align:center;opacity:.75">Daftar ucapan belum dapat dimuat.</p>'
    +'<p style="text-align:center"><button type="button" id="rf-wish-retry" style="border:1px solid #315c46;background:#315c46;color:#fff;border-radius:999px;padding:9px 20px;cursor:pointer">MUAT ULANG UCAPAN</button></p>';
    var b=document.getElementById('rf-wish-retry');if(b)b.addEventListener('click',load);
  }
  function loadJsonp(){
    var cb='rfWishCb'+Date.now()+Math.floor(Math.random()*9999);var done=false;
    var s=document.createElement('script');
    window[cb]=function(data){done=true;try{delete window[cb];}catch(e){}s.remove();render((data&&data.rows)||[]);};
    s.onerror=function(){if(!done){done=true;fail();}};
    s.src=EP+'?callback='+cb+'&token='+encodeURIComponent(token);
    document.head.appendChild(s);
    setTimeout(function(){if(!done){done=true;fail();}},20000);
  }
  function load(){
    box.innerHTML='<p style="text-align:center;opacity:.7">Memuat ucapan tamu\u2026</p>';
    fetch(EP+'?token='+encodeURIComponent(token),{method:'GET',credentials:'omit',redirect:'follow'})
    .then(function(r){return r.text();})
    .then(function(t){
      var data=null;
      try{data=JSON.parse(t);}catch(e){
        var m=t.match(/\{[\s\S]*\}/);if(m){try{data=JSON.parse(m[0]);}catch(e2){}}
      }
      if(data&&data.rows)render(data.rows);else loadJsonp();
    })
    .catch(function(){loadJsonp();});
  }
  function post(payload,after){
    fetch(EP,{method:'POST',mode:'no-cors',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)})
    .then(function(){setTimeout(after,1400);}).catch(function(){setTimeout(after,1400);});
  }
  box.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('[data-rf-del]'):null;if(!b)return;
    if(!confirm('Hapus ucapan ini?'))return;
    b.disabled=true;b.textContent='Menghapus\u2026';
    post({aksi:'hapus',id:b.getAttribute('data-rf-del'),token:token},load);
  });
  sec.querySelectorAll('button').forEach(function(btn){
    if((btn.textContent||'').toUpperCase().indexOf('KIRIM UCAPAN')===-1)return;
    btn.addEventListener('click',function(e){
      e.preventDefault();e.stopPropagation();
      var namaEl=sec.querySelector('input[type="text"],input:not([type])');
      var pesanEl=sec.querySelector('textarea');
      var nama=namaEl?namaEl.value.trim():'';var pesan=pesanEl?pesanEl.value.trim():'';
      if(!nama||!pesan){alert('Mohon isi nama dan ucapan terlebih dahulu.');return;}
      var kehadiran='Hadir';var radio=sec.querySelector('input[type="radio"]:checked');
      if(radio){var lab=radio.closest('label');kehadiran=(lab?lab.textContent:radio.value||'Hadir').trim()||'Hadir';}
      var jumlah=1;var sel=sec.querySelector('select');if(sel)jumlah=parseInt(sel.value,10)||1;
      btn.disabled=true;var old=btn.textContent;btn.textContent='MENGIRIM\u2026';
      post({nama:nama,kehadiran:kehadiran,jumlah:jumlah,ucapan:pesan,token:token,id:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)},function(){
        btn.disabled=false;btn.textContent=old;if(pesanEl)pesanEl.value='';load();
      });
    },true);
  });
  load();setInterval(hideOriginal,2000);
  return true;
}
function boot(){if(!init())setTimeout(boot,700);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
