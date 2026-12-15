/* Contador de visitas de TIME: anónimo, sin cookies, sin IP y sin datos personales.
   Solo manda a qué página entraron, si es la primera vez hoy en este aparato y de dónde llegaron. */
(function () {
  try {
    var sc = document.currentScript, page = sc && sc.getAttribute('data-page');
    if (!page || /^(localhost|127\.|0\.0\.0\.0|\[)/.test(location.hostname)) return;
    if (localStorage.getItem('time-nostats') === '1') return;                 // tus propias visitas (panel de administración) no cuentan
    var d = new Date(), today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), key = 'time-st-' + page, first = false;
    try { if (localStorage.getItem(key) !== today) { localStorage.setItem(key, today); first = true; } } catch (e) {}
    var src = 'directo', q = location.search;
    if (/[?&]ref=/.test(q)) src = 'afiliada';
    else {
      var u = (/[?&]utm_source=([^&]+)/.exec(q) || [])[1] || '', h = '';
      try { h = u ? decodeURIComponent(u).toLowerCase() : (document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''); } catch (e) {}
      if (h && h.indexOf(location.hostname) < 0) {
        src = /facebook|fb\.|^fb$|meta/.test(h) ? 'facebook' : /instagram|^ig$/.test(h) ? 'instagram' : /tiktok/.test(h) ? 'tiktok' : /google/.test(h) ? 'google' : /youtu/.test(h) ? 'youtube' : /pinterest|pin\.it/.test(h) ? 'pinterest' : /whatsapp|wa\.me/.test(h) ? 'whatsapp' : 'otros';
      }
    }
    var inst = !!((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone);
    var body = JSON.stringify({ p: page, u: first ? 1 : 0, s: src, i: inst ? 1 : 0 });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/stats', new Blob([body], { type: 'application/json' }));
    else fetch('/api/stats', { method: 'POST', body: body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(function () {});
  } catch (e) {}
})();
