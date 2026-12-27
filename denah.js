/* ============================================================
   DENAH ELEGAN — dibuat ulang dari awal (standar 20.57, 26 Des)
   Peta asli dari tile OpenStreetMap, diberi gaya warna hangat.
   Bukan foto/screenshot tempel. Satu titik kuning bergerak.
   ============================================================ */
(function () {
  'use strict';

  var WARNA = { marun: '#7a1f2b', emas: '#c9a24b', mauve: '#a86a7d', panel: '#eef4e6' };

  /* ---- tile peta asli, diposisikan persis (crop zoom-in) ---- */
  function tiles(z, x, y, cols, rows, ox, oy, tw) {
    var s = '', th = tw * 2.34;
    for (var r = 0; r < rows; r++)
      for (var c = 0; c < cols; c++)
        s += '<img class="dn-tile" alt="" loading="lazy" src="https://tile.openstreetmap.org/'
           + z + '/' + (x + c) + '/' + (y + r) + '.png" style="left:' + (ox + c * tw)
           + '%;top:' + (oy + r * th) + '%;width:' + tw + '%">';
    return s;
  }

  /* ---- label teks polos ber-halo putih, tidak pernah terpotong ---- */
  function lab(t, x, y, fs) {
    return '<span class="dn-lab" style="left:' + x + '%;top:' + y + '%;font-size:' + (fs || 9) + 'px">' + t + '</span>';
  }

  function pin(x, y) {
    return '<span class="dn-pin" style="left:' + x + '%;top:' + y + '%">'
      + '<svg viewBox="0 0 30 36" width="30" height="36"><path d="M15 35C15 35 3 22 3 12a12 12 0 1 1 24 0c0 10-12 23-12 23z" fill="' + WARNA.mauve + '" stroke="#fff" stroke-width="1.6"/><circle cx="15" cy="12" r="5" fill="#fff"/></svg></span>'
      + '<span class="dn-riak" style="left:' + x + '%;top:' + y + '%"></span>';
  }

  function gapura(x, y) {
    return '<span class="dn-gapura" style="left:' + x + '%;top:' + y + '%">'
      + '<svg viewBox="0 0 28 22" width="28" height="22" fill="none" stroke="#b8912f" stroke-width="2.2" stroke-linecap="round"><path d="M2 4h24M5 8h18M7 8v12M21 8v12M7 14h14"/></svg></span>';
  }

  function bundaran(x, y) {
    return '<span class="dn-bundaran" style="left:' + x + '%;top:' + y + '%"><span></span></span>';
  }

  /* ---- rute titik marun-putih rapat + SATU titik kuning bergerak ---- */
  function route(d) {
    return '<svg class="dn-route" viewBox="0 0 234 100" preserveAspectRatio="none">'
      + '<path d="' + d + '" stroke="#fff" stroke-width="5" stroke-dasharray="0.1 6.5"/>'
      + '<path d="' + d + '" stroke="' + WARNA.marun + '" stroke-width="3.4" stroke-dasharray="0.1 6.5" stroke-dashoffset="3.25"/>'
      + '<circle r="3" fill="#f2c94c" stroke="#fff" stroke-width="1.2">'
      + '<animateMotion dur="6s" repeatCount="indefinite" path="' + d + '"/></circle></svg>';
  }

  var attr = '<span class="dn-attr">\u00a9 OpenStreetMap contributors</span>';

  /* ---- PANE A: Dari Bundaran Ngabul ---- */
  var mapA = '<div class="dn-map">'
    + tiles(14, 13227, 8494, 4, 2, -20, -48, 36)
    + route('M196 68 C176 63 152 55 128 49 C104 43 84 41 70 42 C62 43 58 50 54 57 C51 62 49 65 47 68')
    + bundaran(84, 68) + gapura(28, 44) + pin(20, 69)
    + lab('Gapura Balai Desa Sukodono', 29, 30)
    + lab('Lokasi Acara', 11, 80)
    + lab('Dari Bundaran Ngabul', 82, 87)
    + attr + '</div>'
    + '<p class="dn-cap">Dari Bundaran Ngabul ikuti titik marun menuju<br>Gapura Balai Desa Sukodono, lalu ke Lokasi Acara.</p>';

  /* ---- PANE B: Detail Sukodono (senada, semua label utuh) ---- */
  var mapB = '<div class="dn-map">'
    + tiles(15, 26455, 16989, 3, 2, -20, -42, 38)
    + route('M56 30 C74 40 92 50 108 60 C116 65 120 69 122 73')
    + gapura(24, 32) + pin(52, 74)
    + lab('Gapura Balai Desa Sukodono', 25, 15, 8.5)
    + lab('SDN 1 Sukodono', 54, 15, 8.5)
    + lab('Masjid Nurul Huda', 80, 15, 8.5)
    + lab('SDN 3 Sukodono', 85, 40, 8.5)
    + lab('Sindikat Kartu', 66, 47, 8.5)
    + lab('Balai Desa Sukodono', 33, 52, 8.5)
    + lab('SDN 2 Sukodono', 17, 76, 8.5)
    + lab('Lokasi Acara', 52, 88, 8.5)
    + attr + '</div>'
    + '<p class="dn-cap">Patokan Sindikat Kartu, Masjid Nurul Huda &amp; SDN 2 Sukodono</p>';

  var css = document.createElement('style');
  css.textContent =
    '.dn-panel{background:' + WARNA.panel + ';border:1px solid #c9a86a;border-radius:17px;'
    + 'box-shadow:inset 0 0 0 3px ' + WARNA.panel + ',inset 0 0 0 4px rgba(201,168,106,.65),0 4px 14px rgba(90,70,30,.10);padding:12px 12px 10px;margin:14px 0}'
    + '.dn-title{display:flex;align-items:center;gap:10px;justify-content:center;margin:2px 0 8px}'
    + '.dn-title i{flex:1;height:1px;background:linear-gradient(90deg,transparent,' + WARNA.emas + ')}'
    + '.dn-title i:last-child{background:linear-gradient(90deg,' + WARNA.emas + ',transparent)}'
    + '.dn-title b{font-family:"Great Vibes","Pinyon Script",cursive;font-weight:400;font-size:27px;line-height:1;color:' + WARNA.marun + '}'
    + '.dn-toggle{display:flex;flex-wrap:nowrap;gap:2px;background:#f7f1e3;border:1px solid rgba(201,162,75,.55);border-radius:999px;padding:3px;margin:0 auto 10px;max-width:272px;height:30px;box-sizing:border-box}'
    + '.dn-toggle button{flex:1 1 0;min-width:0;padding:3px 6px!important;font-size:10px!important;line-height:1.2;height:22px;white-space:nowrap;border-radius:999px}'
    + '.dn-map{position:relative;aspect-ratio:2.34;border-radius:13px;overflow:hidden;border:1px solid rgba(201,162,75,.65);background:#eef2df}'
    + '.dn-tile{position:absolute;aspect-ratio:1;max-width:none;filter:sepia(.38) saturate(1.65) hue-rotate(-10deg) contrast(1.06) brightness(1.03)}'
    + '.dn-route{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none}'
    + '.dn-route path{fill:none;stroke-linecap:round}'
    + '.dn-lab{position:absolute;z-index:7;transform:translate(-50%,-50%);white-space:nowrap;font-family:Georgia,serif;font-weight:700;color:#4a2c2a;line-height:1.15;text-shadow:0 0 3px #fffdf4,0 0 3px #fffdf4,1px 1px 2px #fffdf4,-1px -1px 2px #fffdf4}'
    + '.dn-pin{position:absolute;z-index:6;transform:translate(-50%,-100%);width:30px;height:36px;filter:drop-shadow(0 3px 4px rgba(90,40,50,.35))}'
    + '.dn-riak{position:absolute;z-index:5;transform:translate(-50%,-50%);width:22px;height:7px;border:1.5px solid rgba(168,106,125,.55);border-radius:50%}'
    + '.dn-gapura{position:absolute;z-index:6;transform:translate(-50%,-90%);width:28px;height:22px;filter:drop-shadow(0 1px 2px rgba(120,90,20,.5))}'
    + '.dn-bundaran{position:absolute;z-index:6;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid ' + WARNA.marun + ';box-shadow:0 0 0 2px #fff,0 2px 5px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}'
    + '.dn-bundaran span{width:9px;height:9px;border-radius:50%;background:' + WARNA.emas + ';border:2px solid ' + WARNA.marun + '}'
    + '.dn-attr{position:absolute;right:4px;bottom:3px;z-index:7;font:7.5px Georgia,serif;color:#666;background:rgba(255,255,255,.75);padding:1px 5px;border-radius:6px}'
    + '.dn-cap{margin:9px 4px 2px;text-align:center;color:#5a6b5e;font-style:italic;font-size:11px;line-height:1.55}';
  document.head.appendChild(css);

  function build() {
    document.querySelectorAll('.rf-toggle').forEach(function (bar) {
      var wrap = bar.parentElement;
      if (!wrap || wrap.dataset.dnElegan) return;
      var paneA = bar.nextElementSibling;
      var paneB = paneA && paneA.nextElementSibling;
      if (!paneA || !paneB) return;
      wrap.dataset.dnElegan = '1';
      wrap.classList.add('dn-panel');
      bar.classList.add('dn-toggle');
      if (!wrap.querySelector('.dn-title')) {
        var t = document.createElement('div');
        t.className = 'dn-title';
        t.innerHTML = '<i></i><b>Denah Lokasi</b><i></i>';
        wrap.insertBefore(t, bar);
      }
      paneA.innerHTML = mapA;
      paneB.innerHTML = mapB;
      var card = wrap.closest('article') || wrap.parentElement;
      if (card) card.querySelectorAll('a,button').forEach(function (a) {
        if (/Lihat Lokasi/i.test(a.textContent)) {
          a.style.setProperty('background', WARNA.mauve, 'important');
          a.style.setProperty('padding', '8px 20px', 'important');
          a.style.setProperty('font-size', '11px', 'important');
          a.style.setProperty('letter-spacing', '1.6px', 'important');
          a.style.setProperty('border-radius', '999px', 'important');
        }
      });
    });
  }

  build();
  setInterval(build, 600);
})();
