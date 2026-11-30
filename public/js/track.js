/* Suivi des clics importants (Umami). Ne fait rien si Umami n'est pas chargé. */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a,button');
  if (!a || !window.umami || !window.umami.track) return;
  var h = a.getAttribute('href') || '', id = a.id || '', n = null;
  if (/wa\.me|whatsapp/i.test(h)) n = 'whatsapp';
  else if (/booking\.html/.test(h)) n = 'reserver';
  else if (/configurateur\.html/.test(h)) n = 'devis-3d';
  else if (/contact\.html/.test(h)) n = 'contact';
  else if (/^mailto:/.test(h)) n = 'email';
  else if (/^tel:/.test(h)) n = 'appel';
  else if (/stelearn/i.test(h)) n = 'academy-stelearn';
  else if (id === 'quote') n = 'devis-voir';
  else if (id === 'quotewa' || id === 'qwa') n = 'devis-whatsapp';
  else if (id === 'qlink') n = 'devis-lien-copie';
  else if (id === 'pvgo') n = 'devis-pdf';
  if (!n) return;
  try { window.umami.track(n, { page: location.pathname, label: (a.textContent || '').trim().slice(0, 40) }); } catch (err) {}
}, true);

/* Cloudflare Web Analytics : mesure de vitesse, seulement chez 1 visiteur sur 5, après l'affichage, sur le vrai site. */
(function () {
  if (!/^(www\.)?pyramidrecord\.com$/.test(location.hostname)) return;
  var on = false;
  try {
    var v = localStorage.getItem('pr-cf');
    if (v === null) { v = Math.random() < 0.2 ? '1' : '0'; localStorage.setItem('pr-cf', v); }
    on = v === '1';
  } catch (e) { on = Math.random() < 0.2; }
  if (!on) return;
  function load() {
    var s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', '{"token": "4a803e46369d446eb230cb262056e049"}');
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') setTimeout(load, 1500);
  else window.addEventListener('load', function () { setTimeout(load, 1500); });
})();
