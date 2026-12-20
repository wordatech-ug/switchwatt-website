/* SwitchWatt Website-Chat: kleiner KI-Assistent für allgemeine Fragen. Ohne externe Bibliotheken. */
(function () {
  if (window.__swChat) return; window.__swChat = true;
  var API = 'https://fyseraoxefnwsayvqzps.supabase.co/functions/v1/chat';
  var MAIL = 'angebote@switchwatt.de';
  var KEY = 'sw-chat-verlauf';
  var verlauf = [];
  try { verlauf = JSON.parse(sessionStorage.getItem(KEY) || '[]') || []; } catch (e) { verlauf = []; }
  function speichern() { try { sessionStorage.setItem(KEY, JSON.stringify(verlauf.slice(-20))); } catch (e) {} }

  var WATTI = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="%W%" height="%W%" aria-hidden="true"><circle cx="45" cy="19" r="11" fill="#FFC53D"/><g stroke="#FFC53D" stroke-width="3" stroke-linecap="round"><path d="M45 3v3M58 8l-2 2M62 19h-3M32 8l2 2"/></g><path d="M17 52h31a11 11 0 0 0 1-22 15 15 0 0 0-28.5-3.5A12.5 12.5 0 0 0 17 52z" fill="#F4F7FF" stroke="#C9D4FF" stroke-width="1.5"/><circle cx="27" cy="38" r="2.6" fill="#22304F"/><circle cx="38" cy="38" r="2.6" fill="#22304F"/><circle cx="27.8" cy="37.2" r=".8" fill="#fff"/><circle cx="38.8" cy="37.2" r=".8" fill="#fff"/><path d="M28 44q4.5 4 9 0" fill="none" stroke="#22304F" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="22.5" cy="43" rx="2.6" ry="1.6" fill="#FFB4B4" opacity=".8"/><ellipse cx="42.5" cy="43" rx="2.6" ry="1.6" fill="#FFB4B4" opacity=".8"/></svg>';
  function watti(w) { return WATTI.replace(/%W%/g, w); }
  var css = document.createElement('style');
  css.textContent = [
    '.swc-btn{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:10px;min-height:52px;padding:0 20px 0 16px;border-radius:999px;border:1px solid rgba(143,166,255,.5);background:#2F54EB;color:#fff;font:600 16px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.3)}',
    '.swc-btn:hover{background:#3D62F5}.swc-btn svg{flex:0 0 auto}.swc-btn{padding-left:8px}',
    '.swc-wer{display:flex;align-items:center;gap:10px}.swc-wer svg{flex:0 0 auto;background:rgba(255,255,255,.08);border-radius:12px;padding:2px}',
    '.swc-box{position:fixed;right:20px;bottom:84px;z-index:61;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#3B4761;border:1px solid rgba(255,255,255,.18);box-shadow:0 20px 60px rgba(0,0,0,.45);color:#fff;font:15px/1.5 Inter,system-ui,sans-serif}',
    '.swc-box[hidden]{display:none!important}',
    '.swc-kopf{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:14px 16px;background:#2D3750;border-bottom:1px solid rgba(255,255,255,.14)}',
    '.swc-kopf strong{display:block;font-size:16px}.swc-kopf small{display:block;color:#C4C4CC;font-size:12.5px;line-height:1.4;margin-top:2px}',
    '.swc-zu{flex:0 0 auto;width:40px;height:40px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.12);color:#fff;font-size:24px;line-height:1;cursor:pointer}.swc-zu:hover{background:rgba(255,255,255,.22)}',
    '.swc-liste{flex:1 1 auto;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}',
    '.swc-m{max-width:88%;padding:10px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}',
    '.swc-m.u{align-self:flex-end;background:#2F54EB;border-bottom-right-radius:4px}',
    '.swc-m.a{align-self:flex-start;background:#4A5776;border:1px solid rgba(255,255,255,.12);border-bottom-left-radius:4px}',
    '.swc-m a{color:#C9D4FF}',
    '.swc-tipps{display:flex;flex-wrap:wrap;gap:8px}.swc-tipps button{border:1px solid rgba(143,166,255,.45);background:rgba(47,84,235,.18);color:#E4E8FF;border-radius:999px;padding:7px 12px;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer;text-align:left}',
    '.swc-fuss{padding:0 12px 9px;background:#2D3750;color:#9AA3B8;font-size:11.5px;text-align:center}.swc-fuss a{color:#9AA3B8}',
    '.swc-liste{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}.swc-liste::-webkit-scrollbar{width:8px}.swc-liste::-webkit-scrollbar-track{background:transparent}.swc-liste::-webkit-scrollbar-thumb{background:rgba(255,255,255,.25);border-radius:8px}',
    '.swc-form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.14);background:#2D3750}',
    '.swc-form textarea{flex:1 1 auto;resize:none;min-height:44px;max-height:120px;padding:11px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#465372;color:#fff;font:15px/1.4 Inter,system-ui,sans-serif}',
    '.swc-form textarea::placeholder{color:#B8B8C2}',
    '.swc-form button{flex:0 0 auto;min-width:44px;border:0;border-radius:12px;background:#2F54EB;color:#fff;font:600 15px Inter,system-ui,sans-serif;padding:0 14px;cursor:pointer}',
    '.swc-form button:disabled{opacity:.5;cursor:default}',
    '.swc-punkte span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#C4C4CC;animation:swcP 1s infinite}.swc-punkte span:nth-child(2){animation-delay:.15s}.swc-punkte span:nth-child(3){animation-delay:.3s}',
    '@keyframes swcP{0%,80%,100%{opacity:.3}40%{opacity:1}}',
    '@media (max-width:520px){.swc-box{right:10px;left:10px;width:auto;top:calc(10px + env(safe-area-inset-top));bottom:calc(74px + env(safe-area-inset-bottom));height:auto;max-height:none}.swc-btn{right:12px;bottom:calc(12px + env(safe-area-inset-bottom))}.swc-btn .t{display:none}.swc-btn{padding:0 15px}.swc-form textarea{font-size:16px}.swc-m{max-width:92%}}'
  ].join('\n');
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'swc-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'swc-box');
  var ICON_AUF = watti(38) + '<span class="t">Fragen?</span>';
  var ICON_ZU = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg><span class="t">Schließen</span>';
  btn.innerHTML = ICON_AUF;
  btn.setAttribute('aria-label', 'Chat mit Watti öffnen');

  var box = document.createElement('section');
  box.id = 'swc-box'; box.className = 'swc-box'; box.hidden = true; box.setAttribute('aria-label', 'Watti, der KI-Assistent von SwitchWatt');
  box.innerHTML = '<div class="swc-kopf"><div class="swc-wer">' + watti(40) + '<div><strong>Watti</strong><small>Fragen zu SwitchWatt und Direktvermarktung</small></div></div><button type="button" class="swc-zu" aria-label="Chat schließen">×</button></div>' +
    '<div class="swc-liste" aria-live="polite"></div>' +
    '<form class="swc-form"><label for="swc-in" style="position:absolute;left:-9999px">Ihre Frage</label><textarea id="swc-in" rows="1" maxlength="1000" placeholder="Ihre Frage …"></textarea><button type="submit" aria-label="Senden">Senden</button></form>' +
    '<div class="swc-fuss">Watti ist eine KI, Antworten ohne Gewähr. <a href="datenschutz.html">Datenschutz</a></div>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var liste = box.querySelector('.swc-liste'), form = box.querySelector('form'), feld = box.querySelector('textarea'), senden = form.querySelector('button');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function format(t) {
    var h = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g, '<a href="mailto:$1">$1</a>');
    h = h.replace(/(^|[\s(])((?:https?:\/\/)?www\.switchwatt\.de[^\s)<]*)/g, function (m, a, u) { return a + '<a href="' + (/^http/.test(u) ? u : 'https://' + u) + '">' + u + '</a>'; });
    return h;
  }
  function zeige(rolle, text) {
    var d = document.createElement('div'); d.className = 'swc-m ' + (rolle === 'user' ? 'u' : 'a');
    if (rolle === 'user') d.textContent = text; else d.innerHTML = format(text);
    liste.appendChild(d); liste.scrollTop = liste.scrollHeight; return d;
  }
  var TIPPS = ['Wie läuft ein Wechsel ab?', 'Wie funktioniert der Abrechnungs-Check?', 'Was ist die Marktprämie?', 'Was passiert bei negativen Strompreisen?'];
  function start() {
    liste.innerHTML = '';
    zeige('assistant', 'Hallo, ich bin Watti! Ich beantworte allgemeine Fragen zu SwitchWatt und zur Direktvermarktung. Ihren konkreten Vertrag oder Ihre Abrechnung sieht sich gern unser Team an.');
    if (!verlauf.length) {
      var t = document.createElement('div'); t.className = 'swc-tipps';
      TIPPS.forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { t.remove(); frage(q); }; t.appendChild(b); });
      liste.appendChild(t);
    }
    verlauf.forEach(function (m) { zeige(m.role, m.content); });
  }
  var laeuft = false;
  function frage(text) {
    text = String(text || '').trim(); if (!text || laeuft) return;
    var tp = liste.querySelector('.swc-tipps'); if (tp) tp.remove();
    verlauf.push({ role: 'user', content: text.slice(0, 1000) }); speichern(); zeige('user', text);
    var warte = zeige('assistant', ''); warte.innerHTML = '<span class="swc-punkte" aria-label="Antwort wird geschrieben"><span></span><span></span><span></span></span>';
    laeuft = true; senden.disabled = true;
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: verlauf.slice(-12) }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var a = (d && d.antwort) || 'Das hat gerade nicht geklappt. Schreiben Sie uns gern an ' + MAIL + '.';
        warte.innerHTML = format(a);
        if (d && d.ok && !d.pause) { verlauf.push({ role: 'assistant', content: a, sig: d.sig || '' }); speichern(); } else { verlauf.pop(); speichern(); }
      })
      .catch(function () { warte.innerHTML = format('Das hat gerade nicht geklappt. Schreiben Sie uns gern an ' + MAIL + '.'); verlauf.pop(); speichern(); })
      .then(function () { laeuft = false; senden.disabled = false; liste.scrollTop = liste.scrollHeight; feld.focus(); });
  }
  function auf(offen) {
    box.hidden = !offen; btn.setAttribute('aria-expanded', offen ? 'true' : 'false');
    // Handy: Seite dahinter nicht mitscrollen lassen
    try { document.documentElement.style.overflow = offen && window.innerWidth <= 520 ? 'hidden' : ''; } catch (e) {}
    btn.innerHTML = offen ? ICON_ZU : ICON_AUF; btn.setAttribute('aria-label', offen ? 'Chat schließen' : 'Chat mit Watti öffnen');
    if (offen) { if (!liste.childNodes.length) start(); setTimeout(function () { feld.focus(); }, 50); }
  }
  btn.onclick = function () { auf(box.hidden); };
  box.querySelector('.swc-zu').onclick = function () { auf(false); btn.focus(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) { auf(false); btn.focus(); } });
  // Klick neben das Fenster schließt es (nicht auf dem Handy, dort füllt es fast den Bildschirm)
  document.addEventListener('mousedown', function (e) { if (box.hidden || window.innerWidth <= 520) return; if (!box.contains(e.target) && !btn.contains(e.target)) auf(false); });
  form.onsubmit = function (e) { e.preventDefault(); var t = feld.value; feld.value = ''; feld.style.height = ''; frage(t); };
  feld.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.onsubmit(e); } });
  feld.addEventListener('input', function () { feld.style.height = 'auto'; feld.style.height = Math.min(120, feld.scrollHeight) + 'px'; });
})();
