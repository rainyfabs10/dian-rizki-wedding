/* Tanda Kasih: transfer bank utama, hadiah fisik, QRIS alternatif terakhir */
(function(){
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function findText(root,needle){var all=root.querySelectorAll('*');for(var i=0;i<all.length;i++){var t=txt(all[i]);if(t.toUpperCase().indexOf(needle)>-1&&all[i].children.length===0)return all[i];}return null;}
function common(a,b,c){var seen=[];var n=a;while(n){seen.push(n);n=n.parentElement;}n=b;while(n&&seen.indexOf(n)===-1)n=n.parentElement;var ab=n;while(ab&&!ab.contains(c))ab=ab.parentElement;return ab;}
function apply(){
var sec=document.getElementById('kado')||document.body;
var qHead=findText(sec,'SATU QRIS UNTUK SEMUA')||findText(sec,'QRIS \u00b7 ALTERNATIF');
var bank=findText(sec,'SEABANK');
var fisik=findText(sec,'KIRIM HADIAH FISIK');
if(!qHead||!bank||!fisik)return;
if(txt(qHead).toUpperCase().indexOf('SATU QRIS')>-1)qHead.textContent='QRIS \u00b7 ALTERNATIF';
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

(function(){
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function findSmall(needle,maxLen){var best=null;document.body.querySelectorAll('*').forEach(function(el){var t=txt(el);if(t.toUpperCase().indexOf(needle)>-1&&t.length<=maxLen&&el.children.length<=4){if(!best||t.length<txt(best).length)best=el;}});return best;}
function common(a,b,c){var seen=[];var n=a;while(n){seen.push(n);n=n.parentElement;}n=b;while(n&&seen.indexOf(n)===-1)n=n.parentElement;var ab=n;while(ab&&!ab.contains(c))ab=ab.parentElement;return ab;}
function apply(){
var qHead=findSmall('SATU QRIS UNTUK SEMUA',60)||findSmall('QRIS \u00b7 ALTERNATIF',40);
var bank=findSmall('SEABANK',30);
var fisik=findSmall('KIRIM HADIAH FISIK',40);
if(!qHead||!bank||!fisik)return;
if(txt(qHead).toUpperCase().indexOf('SATU QRIS')>-1)qHead.textContent='QRIS \u00b7 ALTERNATIF';
var best=null;document.body.querySelectorAll('*').forEach(function(el){var t=txt(el);if(t.indexOf('Silakan scan salah satu QRIS di atas dengan')>-1&&t.length<420&&el.children.length<=3){if(!best||t.length<txt(best).length)best=el;}});
if(best)best.textContent='Sebagai alternatif, silakan scan salah satu QRIS di atas.';
var box=common(qHead,bank,fisik);if(!box||box===document.body)return;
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
document.body.querySelectorAll('img').forEach(function(img){if((img.alt||'').toUpperCase().indexOf('QRIS')>-1&&img.parentElement){img.parentElement.style.backgroundColor='#fff';img.style.backgroundColor='#fff';}});
}
apply();[400,1200,2500,5000].forEach(function(ms){setTimeout(apply,ms);});setInterval(apply,1500);
})();

(function(){
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function findSmall(needle,maxLen){var best=null;document.body.querySelectorAll('*').forEach(function(el){var t=txt(el);if(t.toUpperCase().indexOf(needle)>-1&&t.length<=maxLen&&el.children.length<=4){if(!best||t.length<txt(best).length)best=el;}});return best;}
function climb(el,marker,stop){var n=el;while(n&&n.parentElement){var t=txt(n).toUpperCase();if(t.indexOf(marker)>-1&&(!stop||t.indexOf(stop)===-1))return n;if(stop&&t.indexOf(stop)>-1)return null;n=n.parentElement;}return null;}
function apply(){
var qHead=findSmall('SATU QRIS UNTUK SEMUA',60)||findSmall('QRIS \u00b7 ALTERNATIF',40);
var bank=findSmall('SEABANK',30);
var fisik=findSmall('KIRIM HADIAH FISIK',40);
if(!qHead||!bank||!fisik)return;
if(txt(qHead).toUpperCase().indexOf('SATU QRIS')>-1)qHead.textContent='QRIS \u00b7 ALTERNATIF';
var scan=null;document.body.querySelectorAll('*').forEach(function(el){var t=txt(el);if(t.indexOf('Silakan scan salah satu QRIS di atas dengan')>-1&&t.length<420&&el.children.length<=3){if(!scan||t.length<txt(scan).length)scan=el;}});
if(scan)scan.textContent='Sebagai alternatif, silakan scan salah satu QRIS di atas.';
var qCard=climb(qHead,'UNDUH','SEABANK');
var bankCard=climb(bank,'SALIN NOMOR','KIRIM HADIAH FISIK');
var fisikCard=climb(fisik,'SALIN ALAMAT','SEABANK');
if(!qCard||!bankCard||!fisikCard)return;
if(!document.getElementById('rf-kado-note')){
var note=document.createElement('div');note.id='rf-kado-note';
note.style.cssText='width:100%;max-width:560px;margin:0 auto 16px;box-sizing:border-box;text-align:center;padding:14px 20px;border:1px solid rgba(84,130,105,.35);border-radius:16px;background:rgba(127,160,140,.12);';
note.innerHTML='<div style="font-size:11px;font-weight:700;letter-spacing:.18em;margin-bottom:6px;">TRANSFER BANK \u00b7 PILIHAN UTAMA</div><div style="font-size:13.5px;line-height:1.65;">Untuk riwayat yang lebih jelas, kami menyarankan transfer bank. Mohon konfirmasi kepada kami setelah transfer. Terima kasih.</div>';
bankCard.parentElement.insertBefore(note,bankCard);
}
var pos=qCard.compareDocumentPosition(fisikCard);
if(pos&Node.DOCUMENT_POSITION_FOLLOWING){fisikCard.parentElement.insertBefore(qCard,fisikCard.nextSibling);}
document.body.querySelectorAll('img').forEach(function(img){if((img.alt||'').toUpperCase().indexOf('QRIS')>-1&&img.parentElement){img.parentElement.style.backgroundColor='#fff';img.style.backgroundColor='#fff';}});
}
apply();[400,1200,2500,5000].forEach(function(ms){setTimeout(apply,ms);});setInterval(apply,1500);
})();
