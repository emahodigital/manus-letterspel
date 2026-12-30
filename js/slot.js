/* Manú's Letterspel · LS.Slot: het spel is op slot tot op dit toestel één keer de gezinscode is ingevoerd.

   Hoe het werkt:
   - Alles wat persoonlijk is (de stemmen van papa en mama, de namen van familie en vrienden) zit in één versleuteld
     bestand: geheim.bin (AES-256-GCM). De sleutel wordt uit de gezinscode gemaakt met PBKDF2-SHA256 (het aantal rondes
     en het zout staan vooraan in het bestand). De code zelf staat nergens in het spel. Zie tools/maak-geheim.py.
   - Dit bestand is het enige script dat index.html meteen laadt. Zonder code start er niets: geen spel, geen geluid, geen ouderscherm.
     In de publieke versie (tools/bouw-publiek.py) zit ook de spelcode zelf versleuteld op de site: daar staat geen enkel
     spelscript. In de ontwikkelmap staan de scripts als gewone regels in <template id="spel"> en laadt dit bestand ze
     pas als het pakket open is.
   - De publieke versie heeft 3 pakketten met dezelfde sleutel: geheim.bin (de basis: namen, online bewaren, en `delen`:
     waar de andere staan), stem.bin (de vaste opnames) en code.bin (de spelcode, ingepakt met zlib). Een nieuwe versie
     van het spel vervangt zo alleen code.bin. Tot en met versie 1.4 zat alles in één geheim.bin; die vorm leest dit
     bestand nog steeds (de ontwikkelmap, en een toestel dat nog de cache van de vorige versie heeft).
   - Een nieuwe versie (LS.Slot.bij, onderaan): bij het openen kijkt dit bestand meteen of er een nieuwe versie is. Zo
     ja, dan wacht het met een rustig balkje tot die binnen is, laat haar het overnemen en laadt één keer opnieuw,
     nog vóór het spel begint. Duurt het te lang, dan start het spel gewoon en neemt de nieuwe versie het later over,
     op een rustig moment (js/bewaar.js zegt wanneer; op het slot: als niemand typt).
   - Na de juiste code onthoudt het toestel de sleutel (niet de code) in localStorage en in IndexedDB, en vraagt het
     de browser om die opslag te bewaren. Daarna komt de vraag niet meer terug.
   - Een link met #code=... ontgrendelt ook. De code verdwijnt daarna meteen uit de adresbalk.
   - Verkeerde code: het paneel schudt. Na 5 keer mis is het 30 tellen wachten.
   - "Dit toestel vergrendelen" (ouderscherm) wist de sleutel van dit toestel: LS.Slot.vergrendel().

   Na het ontgrendelen:
     LS.Gezin          { vrienden: [{ naam, zeg, woord? }], familie: [{ naam, zeg }] }
     LS.Slot.open      true
     LS.Slot.opnames() de vaste opnames als [{ id, sr, duur, gemaakt, golf, pcm (ArrayBuffer), vast: true }] voor LS.Opname
     LS.Slot.aantal    hoeveel vaste opnames er in het spel zitten
     LS.Slot.klaar     belofte die vervuld wordt zodra het slot open is
     LS.Slot.bron      'pakket' (spelcode uit het pakket) of 'map' (losse scripts, ontwikkelversie)
     LS.Slot.bij       een nieuwe versie van het spel: { staat: '' | 'haalt' | 'klaar' | 'neemt', deel (0 tot 1), kijk(),
                       neemOver(), volg(reg), rustig (functie van js/bewaar.js: mag het spel nu herladen?) }
     LS.Slot.kluis()   voor js/wolk.js (online bewaren), één keer op te halen: belofte met de gezinssleutel als sleutel die
                       de browser niet meer uitleest, en het deel `wolk` uit het pakket ({ repo, token, tak }). Zit dat deel
                       niet in het pakket, dan komt er null en staat online bewaren uit. Het toegangsbewijs staat alleen
                       versleuteld in het pakket en daarna in het werkgeheugen, nooit in de opslag van het toestel.
                       Op localhost staat online bewaren uit (de tests blijven zo van de echte gegevens af), tenzij met ?wolk=1.

   Voor bouwers: op een lokale testserver (localhost) met ?test=1 gaat het spel open zonder pakket, dus zonder stemmen en
   met een leeg LS.Gezin (LS.Slot.proef = true). Met ?gezin=proef erbij krijgt LS.Gezin zeven verzonnen vrienden.
   Op de echte site bestaat die weg niet. Wil je lokaal met de echte inhoud testen, open dan met #code=<gezinscode>. */
/* Oude Safari (iOS 12, bijvoorbeeld de eerste iPad Air met 12.5.8; toegevoegd op 30 december 2026).
   Die kent geen pointer events en geen `gap` in flexbox. Dit staat hier omdat dit het eerste script is dat draait.
     LS.oud        true op zo'n toestel: het spel gebruikt dan minder geheugen (js/kern.js, js/teken.js, js/geluid.js)
     html.geen-gap css/ouders.css en css/slot.css maken de tussenruimte dan met marges
   Aanraken: elke touch wordt een nagemaakte pointerdown, pointermove, pointerup of pointercancel op hetzelfde element. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {}, D = document;
  LS.oud = !window.PointerEvent;
  if (!window.globalThis) window.globalThis = window;
  if (LS.oud && 'ontouchstart' in window) {
    var stuur = function (soort, t, bron) {
      var e; try { e = new CustomEvent(soort, { bubbles: true, cancelable: true }); } catch (x) { return; }
      e.pointerId = t.identifier + 1; e.pointerType = 'touch'; e.clientX = t.clientX; e.clientY = t.clientY; e.isPrimary = true; e.button = 0; e.buttons = soort === 'pointerup' ? 0 : 1; e.nagemaakt = true;
      (t.target || D).dispatchEvent(e);
      if (e.defaultPrevented && bron.cancelable && t.target && t.target.id === 'doek') bron.preventDefault();
    };
    [['touchstart', 'pointerdown'], ['touchmove', 'pointermove'], ['touchend', 'pointerup'], ['touchcancel', 'pointercancel']].forEach(function (p) {
      window.addEventListener(p[0], function (b) { for (var i = 0; i < b.changedTouches.length; i++) stuur(p[1], b.changedTouches[i], b); }, { capture: true, passive: false });
    });
  }
  function meetGap() {
    var a = D.createElement('div'), i; a.style.cssText = 'display:flex;flex-direction:column;gap:9px;position:absolute;visibility:hidden';
    for (i = 0; i < 2; i++) a.appendChild(D.createElement('i'));
    D.body.appendChild(a); if (a.scrollHeight < 9) D.documentElement.classList.add('geen-gap'); D.body.removeChild(a);
  }
  if (D.body) meetGap(); else D.addEventListener('DOMContentLoaded', meetGap);
})();
(function () {
  'use strict';
  // fouten van vóór het spel geladen is: js/logboek.js neemt ze over zodra het er is
  try { if (!window.LSvroeg) { window.LSvroeg = []; window.addEventListener('error', function (e) { if (window.LSvroeg.length < 20) window.LSvroeg.push({ t: Date.now(), b: String(e.message || ''), f: String(e.filename || '').split('/').pop() + ':' + (e.lineno || 0) }); }); } } catch (e0) { /* stil */ }

  var LS = window.LS = window.LS || {};
  var PAKKET = 'geheim.bin', OPSLAG = 'lsslot', MIS = 'lsslot-mis', DB = 'letterspel-slot', WINKEL = 'sleutel';
  var KOP = 33, VAST_DEEL = 21, MAX_MIS = 5, WACHT_SEC = 30, LETTER = 27;
  var TEKST = {
    uitleg: 'Voer de gezinscode in. Dit hoeft maar één keer op dit toestel.',
    fout: 'Dat is hem nog niet. Kijk de code nog eens na.',
    wacht: function (n) { return 'Even wachten. Over ' + n + (n === 1 ? ' tel' : ' tellen') + ' kun je het weer proberen.'; },
    net: 'Het spel kan nu niet laden. Is er internet?',
    kanNiet: 'Deze browser kan het slot niet openen. Open het spel via de gewone link.'
  };
  var PROEF_VRIENDEN = ['tim', 'noor', 'sem', 'lot', 'bas', 'finn', 'mik'];

  var Slot = LS.Slot = { open: false, proef: false, staat: 'bezig', aantal: 0, gemaakt: '', onthouden: false };
  var meldKlaar; Slot.klaar = new Promise(function (ok) { meldKlaar = ok; });
  var records = [], spelBron = [], pakketBelofte = null;
  var wolkDeel = null, kluisRuw = null, kluisKop = null;       // voor online bewaren (js/wolk.js), zie Slot.kluis

  var vraag = {};
  (location.search || '').replace(/^\?/, '').split('&').forEach(function (kv) {
    if (!kv) return; var p = kv.split('='); try { vraag[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '1'); } catch (e) { /* stil */ }
  });
  var lokaal = /^(localhost$|127\.|\[::1\]$)/.test(location.hostname);
  function sjabloonScripts() { var t = document.getElementById('spel'), bron = t ? (t.content || t) : null; return bron ? bron.querySelectorAll('script[src]') : []; }
  // de proefstand bestaat alleen in de ontwikkelmap, waar de scripts los in de template staan
  var magProef = lokaal && vraag.test === '1' && vraag.slot !== '1' && sjabloonScripts().length > 0;

  /* ---------- kleine hulpjes ---------- */
  // De code zoals hij telt: kleine letters, accenten eraf, alleen a tot z en 0 tot 9. Spaties en streepjes maken dus niet uit.
  function normaliseer(code) {
    var t = String(code == null ? '' : code).toLowerCase();
    try { t = t.normalize('NFD'); } catch (e) { /* oude browser */ }
    return t.replace(/[^a-z0-9]/g, '');
  }
  Slot.normaliseer = normaliseer;
  function naarB64(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s); }
  function vanB64(t) { var s = atob(t), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  function lsLees(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsZet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsWis(k) { try { window.localStorage.removeItem(k); } catch (e) { /* stil */ } }

  /* ---------- de sleutel van dit toestel: localStorage en IndexedDB ---------- */
  function db() {
    return new Promise(function (ok) {
      try {
        var v = window.indexedDB.open(DB, 1);
        v.onupgradeneeded = function () { v.result.createObjectStore(WINKEL, { keyPath: 'id' }); };
        v.onsuccess = function () { ok(v.result); };
        v.onerror = v.onblocked = function () { ok(null); };
      } catch (e) { ok(null); }
    });
  }
  function dbDoe(schrijf, fn) {
    return db().then(function (d) {
      if (!d) return null;
      return new Promise(function (ok) {
        var uit = null;
        try {
          var tx = d.transaction(WINKEL, schrijf ? 'readwrite' : 'readonly'), r = fn(tx.objectStore(WINKEL));
          if (r) r.onsuccess = function () { uit = r.result; };
          tx.oncomplete = function () { d.close(); ok(uit); };
          tx.onerror = tx.onabort = function () { d.close(); ok(null); };
        } catch (e) { try { d.close(); } catch (e2) { /* stil */ } ok(null); }
      });
    });
  }
  function geldig(k) { return !!(k && typeof k.s === 'string' && typeof k.z === 'string' && k.s.length > 20); }
  function leesSleutel() {
    var k = null;
    try { k = JSON.parse(lsLees(OPSLAG) || 'null'); } catch (e) { k = null; }
    if (geldig(k)) return Promise.resolve(k);
    return dbDoe(false, function (w) { return w.get('k'); }).then(function (r) {
      if (!geldig(r)) return null;
      lsZet(OPSLAG, JSON.stringify({ v: 1, z: r.z, s: r.s }));          // localStorage was leeg: weer aanvullen
      return r;
    });
  }
  function bewaarSleutel(ruw, zout) {
    var k = { v: 1, z: naarB64(zout), s: naarB64(ruw) };
    Slot.onthouden = lsZet(OPSLAG, JSON.stringify(k));
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { /* stil */ }); } catch (e) { /* stil */ }
    return dbDoe(true, function (w) { return w.put({ id: 'k', v: 1, z: k.z, s: k.s }); }).then(function (r) { if (r !== null) Slot.onthouden = true; });
  }
  function wisSleutel() {
    lsWis(OPSLAG); Slot.onthouden = false;
    return dbDoe(true, function (w) { return w.delete('k'); });
  }

  /* ---------- het pakket ophalen en openmaken ---------- */
  function haalBestand(pad) {
    return fetch(pad).then(function (r) {
      if (!r || !r.ok) throw new Error('weg');
      return r.arrayBuffer();
    }).then(function (buf) {
      if (buf.byteLength < KOP + 16 || new Uint8Array(buf, 0, 1)[0] !== 1) throw new Error('vorm');
      return buf;
    });
  }
  function haalPakket() {
    if (pakketBelofte) return pakketBelofte;
    var b = haalBestand(PAKKET);
    pakketBelofte = b;
    b.catch(function () { if (pakketBelofte === b) pakketBelofte = null; });      // de volgende keer opnieuw proberen
    return b;
  }
  function kanRekenen() { return !!(window.crypto && window.crypto.subtle && window.TextEncoder && window.fetch); }
  function sleutelUit(code, zout, rondes) {
    var S = window.crypto.subtle;
    return S.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']).then(function (basis) {
      return S.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: zout, iterations: rondes }, basis, 256);
    }).then(function (bits) { return new Uint8Array(bits); });
  }
  function ontsleutel(buf, ruw, soort) {
    var S = window.crypto.subtle, u8 = new Uint8Array(buf);
    return S.importKey('raw', ruw, { name: 'AES-GCM' }, false, ['decrypt']).then(function (sleutel) {
      return S.decrypt({ name: 'AES-GCM', iv: u8.subarray(VAST_DEEL, KOP), additionalData: u8.subarray(0, VAST_DEEL), tagLength: 128 }, sleutel, u8.subarray(KOP));
    }).then(function (inhoud) {
      var n = new DataView(inhoud).getUint32(0), kop = JSON.parse(new TextDecoder('utf-8').decode(new Uint8Array(inhoud, 4, n)));
      if (!kop || kop.soort !== (soort || 'letterspel-geheim')) throw new Error('vorm');
      return { kop: kop, inhoud: inhoud, begin: 4 + n };
    });
  }
  /* zlib uitpakken (de spelcode in code.bin). De browser doet dat zelf als hij het kan (DecompressionStream, iPhone
     vanaf iOS 16.4); anders het kleine uitpakkertje hieronder: gewone inflate, zonder controlesom (de versleuteling
     heeft de inhoud al nagelopen). */
  function blaasOp(src, ruim) {
    var uit = new Uint8Array(ruim), ip = 2, op = 0, buf = 0, cnt = 0, laatste, soort, i, n, sym, len, d, dist, lb, db;
    var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
    var LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
    var DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
    var DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
    var VOLG = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    function bits(k) { while (cnt < k) { buf |= src[ip++] << cnt; cnt += 8; } var v = buf & ((1 << k) - 1); buf >>>= k; cnt -= k; return v; }
    function boom(lengtes, van, aantal) {
      var tel = new Uint16Array(16), symb = new Uint16Array(aantal), plek = new Uint16Array(16), j, s = 0;
      for (j = 0; j < aantal; j++) tel[lengtes[van + j]]++;
      tel[0] = 0;
      for (j = 0; j < 16; j++) { plek[j] = s; s += tel[j]; }
      for (j = 0; j < aantal; j++) if (lengtes[van + j]) symb[plek[lengtes[van + j]]++] = j;
      return { tel: tel, symb: symb };
    }
    function lees(b) {
      var som = 0, cur = 0, l = 0;
      do { cur = 2 * cur + bits(1); l++; if (l > 15) throw new Error('inflate'); som += b.tel[l]; cur -= b.tel[l]; } while (cur >= 0);
      return b.symb[som + cur];
    }
    do {
      laatste = bits(1); soort = bits(2);
      if (soort === 0) {                                             // een stuk zonder inpakken
        buf = 0; cnt = 0; len = src[ip] | (src[ip + 1] << 8); ip += 4;
        uit.set(src.subarray(ip, ip + len), op); op += len; ip += len;
        continue;
      }
      if (soort === 3) throw new Error('inflate');
      var lens = new Uint8Array(320), hlit = 288, hdist = 30;
      if (soort === 1) {                                             // vaste bomen
        for (i = 0; i < 144; i++) lens[i] = 8;
        for (; i < 256; i++) lens[i] = 9;
        for (; i < 280; i++) lens[i] = 7;
        for (; i < 288; i++) lens[i] = 8;
        for (; i < 318; i++) lens[i] = 5;
      } else {                                                       // bomen uit het bestand
        hlit = bits(5) + 257; hdist = bits(5) + 1; n = bits(4) + 4;
        var cl = new Uint8Array(19);
        for (i = 0; i < n; i++) cl[VOLG[i]] = bits(3);
        var cb = boom(cl, 0, 19);
        for (i = 0; i < hlit + hdist;) {
          sym = lees(cb);
          if (sym < 16) lens[i++] = sym;
          else if (sym === 16) { d = lens[i - 1]; for (n = bits(2) + 3; n--;) lens[i++] = d; }
          else i += sym === 17 ? bits(3) + 3 : bits(7) + 11;
        }
      }
      lb = boom(lens, 0, hlit); db = boom(lens, hlit, hdist);
      for (;;) {
        sym = lees(lb);
        if (sym < 256) uit[op++] = sym;
        else if (sym === 256) break;
        else {
          sym -= 257; len = LB[sym] + bits(LE[sym]); d = lees(db); dist = DB[d] + bits(DE[d]);
          for (i = op - dist; len--;) uit[op++] = uit[i++];
        }
      }
    } while (!laatste);
    if (op !== ruim) throw new Error('inflate');
    return uit;
  }
  // voor js/wolk.js op een oude Safari: gzip is dezelfde inflate met een andere kop (10 bytes, soms met naam erbij) en de maat achteraan
  Slot.gunzip = function (u8) {
    var p = 10, f = u8[3], n = u8.length;
    if (u8[0] !== 31 || u8[1] !== 139) throw new Error('geen gzip');
    if (f & 4) p += 2 + (u8[p] | (u8[p + 1] << 8));
    if (f & 8) { while (u8[p++]); }
    if (f & 16) { while (u8[p++]); }
    if (f & 2) p += 2;
    return blaasOp(u8.subarray(p - 2), (u8[n - 4] | (u8[n - 3] << 8) | (u8[n - 2] << 16) | (u8[n - 1] << 24)) >>> 0);
  };
  function pakUit(u8, ruim) {
    var klaar = null;
    try {
      if (window.DecompressionStream && window.Response && window.Blob && Blob.prototype.stream) {
        klaar = new Response(new Blob([u8]).stream().pipeThrough(new window.DecompressionStream('deflate'))).arrayBuffer().then(function (b) {
          if (b.byteLength !== ruim) throw new Error('maat');
          return b;
        });
      }
    } catch (e) { klaar = null; }
    function zelf() { return blaasOp(u8, ruim).buffer; }
    return klaar ? klaar.then(null, zelf) : new Promise(function (ok) { ok(zelf()); });
  }
  // De andere pakketten van de publieke versie: de basis zegt in `delen` waar ze staan. Elk met dezelfde sleutel.
  // → belofte met { stem: pak of null, code: pak of null }; mislukt als er één niet te halen of niet te openen is
  function haalDelen(pak, ruw) {
    var lijst = (Array.isArray(pak.kop.delen) ? pak.kop.delen : []).filter(function (d) { return d && typeof d.naam === 'string' && /^[a-z0-9-]+\.bin$/.test(d.pad || ''); });
    return Promise.all(lijst.map(function (d) {
      return haalBestand(d.pad).then(function (buf) { return ontsleutel(buf, ruw, 'letterspel-deel'); }).then(function (deel) {
        if (deel.kop.deel !== d.naam) throw new Error('vorm');
        if (deel.kop.pers !== 'deflate') return deel;
        return pakUit(new Uint8Array(deel.inhoud, deel.begin), +deel.kop.ruim || 0).then(function (los) { return { kop: deel.kop, inhoud: los, begin: 0 }; });
      });
    })).then(function (rij) {
      var uit = { stem: null, code: null };
      rij.forEach(function (deel) { if (deel.kop.deel === 'stem' || deel.kop.deel === 'code') uit[deel.kop.deel] = deel; });
      return uit;
    });
  }
  // Het pakket openmaken met de sleutel en alles klaarzetten. → 'goed' | 'fout' (de sleutel past niet) | 'net' (de
  // sleutel past, maar een van de andere pakketten is er nu niet: de sleutel blijft, later opnieuw proberen)
  function maakOpen(buf, ruw) {
    return ontsleutel(buf, ruw).then(function (pak) {
      return haalDelen(pak, ruw).then(function (delen) { neemOver(pak, ruw, buf, delen); return 'goed'; }, function () { pakketBelofte = null; return 'net'; });
    }, function () { return 'fout'; });
  }
  function personen(lijst) {
    return (Array.isArray(lijst) ? lijst : []).filter(function (p) { return p && typeof p.naam === 'string' && p.naam; }).map(function (p) {
      var r = { naam: p.naam, zeg: typeof p.zeg === 'string' && p.zeg ? p.zeg : p.naam };
      if (typeof p.woord === 'string' && p.woord) r.woord = p.woord;
      return r;
    });
  }
  function neemOver(pak, ruw, buf, delen) {
    var kop = pak.kop, g = kop.gezin || {}, w = kop.wolk, stem = (delen && delen.stem) || pak, code = (delen && delen.code) || pak;
    // online bewaren: alleen als het pakket een opslagplek en een toegangsbewijs meegeeft
    wolkDeel = null; kluisRuw = null; kluisKop = null;
    if (w && typeof w.repo === 'string' && /^[\w.-]+\/[\w.-]+$/.test(w.repo) && typeof w.token === 'string' && w.token.length >= 20 && ruw && buf) {
      wolkDeel = { repo: w.repo, token: w.token, tak: typeof w.tak === 'string' && w.tak ? w.tak : 'main' };
      if (lokaal && typeof w.api === 'string' && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(w.api)) wolkDeel.api = w.api;      // alleen voor de tests op een eigen computer
      // Op een lokale testserver blijft de echte opslagplek met rust: anders zetten de tests van bouwers proefstanden tussen
      // de voortgang van Manú. Bewust lokaal tegen de echte opslagplek testen kan met ?wolk=1.
      if (lokaal && !wolkDeel.api && vraag.wolk !== '1') wolkDeel = null;
      kluisRuw = new Uint8Array(ruw); kluisKop = new Uint8Array(buf.slice(0, VAST_DEEL));
    }
    records = (Array.isArray(stem.kop.opnames) ? stem.kop.opnames : []).filter(function (r) {
      return r && typeof r.id === 'string' && r.id.indexOf('/') > 0 && r.lengte > 0 && r.lengte % 2 === 0 && stem.begin + r.van + r.lengte <= stem.inhoud.byteLength;
    }).map(function (r) {
      var sr = +r.sr || 24000;
      return { id: r.id, sr: sr, duur: r.lengte / 2 / sr, gemaakt: r.gemaakt || '', golf: Array.isArray(r.golf) ? r.golf : null,
        pcm: stem.inhoud.slice(stem.begin + r.van, stem.begin + r.van + r.lengte), vast: true };
    });
    LS.Gezin = { vrienden: personen(g.vrienden), familie: personen(g.familie) };
    Slot.aantal = records.length; Slot.gemaakt = stem.kop.gemaakt || kop.gemaakt || '';
    // de publieke versie heeft de spelcode in een pakket: de bron van elk script, in de volgorde waarin ze moeten draaien
    var lees = new TextDecoder('utf-8');
    spelBron = (Array.isArray(code.kop.scripts) ? code.kop.scripts : []).filter(function (s) {
      return s && typeof s.naam === 'string' && s.lengte > 0 && code.begin + s.van + s.lengte <= code.inhoud.byteLength;
    }).map(function (s) { return { naam: s.naam, tekst: lees.decode(new Uint8Array(code.inhoud, code.begin + s.van, s.lengte)) }; });
  }
  Slot.opnames = function () { return records; };
  /* Voor js/wolk.js. Geeft één keer { wolk: { repo, token, tak }, sleutel (AES-GCM), merk (HMAC, voor bestandsnamen), kop (versie, rondes, zout) }.
     De sleutels zijn niet uit te lezen (extractable: false). Een tweede aanroep geeft null. */
  Slot.kluis = function () {
    var w = wolkDeel, ruw = kluisRuw, kop = kluisKop;
    wolkDeel = null; kluisRuw = null; kluisKop = null;
    if (!w || !ruw || !kop || !kanRekenen()) return Promise.resolve(null);
    var S = window.crypto.subtle, voor = new TextEncoder().encode('letterspel-merk'), basis = new Uint8Array(voor.length + ruw.length);
    basis.set(voor); basis.set(ruw, voor.length);
    return Promise.all([
      S.importKey('raw', ruw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']),
      S.digest('SHA-256', basis).then(function (d) { return S.importKey('raw', d, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); })
    ]).then(function (k) { return { wolk: w, sleutel: k[0], merk: k[1], kop: kop }; }, function () { return null; });
  };

  // → 'goed' | 'fout' (code klopt niet) | 'net' (pakket niet te halen) | 'kan-niet' (browser zonder WebCrypto) | 'leeg'
  function probeerCode(code) {
    var c = normaliseer(code);
    if (!c) return Promise.resolve('leeg');
    if (!kanRekenen()) return Promise.resolve('kan-niet');
    return haalPakket().then(function (buf) {
      var u8 = new Uint8Array(buf), rondes = new DataView(buf).getUint32(1), zout = u8.slice(5, VAST_DEEL);
      if (rondes < 100000 || rondes > 20000000) return 'net';
      return sleutelUit(c, zout, rondes).then(function (ruw) {
        return maakOpen(buf, ruw).then(function (uit) {
          if (uit === 'fout') return uit;
          // de code klopt: de sleutel bewaren, ook als een van de andere pakketten er nu even niet is
          return bewaarSleutel(ruw, zout).then(function () { return uit; }, function () { return uit; });
        });
      });
    }, function () { return 'net'; });
  }
  function probeerSleutel(k) {
    if (!kanRekenen()) return Promise.resolve('kan-niet');
    return haalPakket().then(function (buf) {
      var ruw; try { ruw = vanB64(k.s); } catch (e) { return 'fout'; }
      return maakOpen(buf, ruw).then(function (uit) { if (uit === 'goed') Slot.onthouden = true; return uit; });
    }, function () { return 'net'; });
  }

  /* ---------- het spel laden, script voor script, in volgorde ----------
     Publieke versie: de bron van de scripts zit in het pakket (tools/bouw-publiek.py) en wordt hier uitgevoerd.
     Ontwikkelversie: de scripts staan als gewone regels in <template id="spel"> en komen van de server.
     Geeft een belofte die vervuld wordt als het laatste script gedraaid heeft (false = er was niets te laden). */
  var laadBelofte = null;
  function laadSpel() {
    if (laadBelofte) return laadBelofte;
    laadBelofte = new Promise(function (ok) {
      var uitPakket = spelBron, i = 0;
      spelBron = [];
      if (uitPakket.length) {
        Slot.bron = 'pakket';
        (function volgende() {
          if (i >= uitPakket.length) { ok(true); return; }
          var s = uitPakket[i]; uitPakket[i++] = null;
          var url = URL.createObjectURL(new Blob([s.tekst, '\n//# sourceURL=' + s.naam + '\n'], { type: 'text/javascript' }));
          var n = document.createElement('script');
          n.onload = n.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) { /* stil */ } volgende(); };
          n.src = url; document.body.appendChild(n);
        })();
        return;
      }
      var lijst = sjabloonScripts(), laatste = null;
      Slot.bron = 'map';
      Array.prototype.forEach.call(lijst, function (s) {
        laatste = document.createElement('script'); laatste.src = s.getAttribute('src'); laatste.async = false; document.body.appendChild(laatste);
      });
      if (!laatste) { Slot.bron = 'niets'; ok(false); return; }
      laatste.onload = laatste.onerror = function () { ok(true); };
    });
    return laadBelofte;
  }
  function gaOpen(proef) {
    if (Slot.open) return;
    if (proef) {
      Slot.proef = true;
      LS.Gezin = { vrienden: vraag.gezin === 'proef' ? PROEF_VRIENDEN.map(function (n) { return { naam: n, zeg: n }; }) : [], familie: [] };
    }
    Slot.open = true; Slot.staat = 'open';
    lsWis(MIS);
    var t0 = Date.now();
    if (wortel) {
      // het hangslot gaat open en de bolletjes blijven springen tot het spel er staat
      wortel.classList.add('open');
      try { veld.value = ''; veld.blur(); } catch (e) { /* stil */ }      // de code blijft niet in beeld staan
    } else if (!wachtTimer2 && !wachtEl) wachtTimer2 = setTimeout(toonWacht, 400);      // duurt het even, dan een rustig wachtbeeld
    laadSpel().then(function () {
      clearTimeout(wachtTimer2);
      setTimeout(function () {
        [wortel, wachtEl].forEach(function (e) {
          if (!e) return;
          e.classList.add('weg');
          setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 520);
        });
        wortel = null; wachtEl = null;
      }, wortel ? Math.max(60, 620 - (Date.now() - t0)) : 60);
    });
    meldKlaar(LS.Gezin);
  }
  // het wachtbeeld: dezelfde donkergroene achtergrond als het laadscherm van het spel, met het hangslot en drie bolletjes
  var wachtEl = null, wachtTimer2 = null;
  function toonWacht() {
    if (wachtEl || wortel || !document.body) return;
    wachtEl = el('div'); wachtEl.id = 'slot-wacht';
    wachtEl.innerHTML = HANGSLOT + '<span class="slot-bolletjes"><i></i><i></i><i></i></span>';
    document.body.appendChild(wachtEl);
  }

  // de sleutel van dit toestel wissen en opnieuw beginnen: daarna vraagt het spel hier weer om de code
  Slot.vergrendel = function () {
    return wisSleutel().then(function () { try { location.reload(); } catch (e) { /* stil */ } return true; });
  };

  /* ---------- het scherm ---------- */
  var wortel = null, paneel, veld, knop, melding, wachtTimer = null, netTimer = null;
  var HANGSLOT = '<svg class="slot-hang" viewBox="0 0 120 130" aria-hidden="true">' +
    '<defs><linearGradient id="slot-goud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE06A"/><stop offset=".55" stop-color="#FFC62B"/><stop offset="1" stop-color="#F29A2E"/></linearGradient>' +
    '<linearGradient id="slot-staal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9C0DA"/><stop offset=".5" stop-color="#F4F0FA"/><stop offset="1" stop-color="#B9AECF"/></linearGradient></defs>' +
    '<g class="slot-beugel"><path d="M36 64V44a24 24 0 0 1 48 0v20" fill="none" stroke="#3A2410" stroke-width="22" stroke-linecap="round"/>' +
    '<path d="M36 64V44a24 24 0 0 1 48 0v20" fill="none" stroke="url(#slot-staal)" stroke-width="11" stroke-linecap="round"/></g>' +
    '<rect x="13" y="54" width="94" height="70" rx="20" fill="url(#slot-goud)" stroke="#3A2410" stroke-width="6"/>' +
    '<path d="M27 68q4-7 14-7h34" fill="none" stroke="#FFF3B8" stroke-width="5" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M60 74a10.500 10.500 0 0 1 6.500 18.700l3 14.300h-19l3-14.300A10.500 10.500 0 0 1 60 74z" fill="#3A2410"/></svg>';
  var PIJL = '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M6 17h20M18 8l9 9-9 9" fill="none" stroke="#3A2410" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<span class="slot-bolletjes"><i></i><i></i><i></i></span>';

  function el(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst) e.textContent = tekst; return e; }
  function zeg(t) { if (melding) melding.textContent = t || ''; }
  // lange code: de letters worden iets kleiner, zodat de hele code in beeld blijft
  var meetDoek = null;
  function pasLetter() {
    if (!veld) return;
    var px = LETTER;
    try {
      meetDoek = meetDoek || document.createElement('canvas').getContext('2d');
      meetDoek.font = '700 ' + LETTER + 'px Andika, system-ui, sans-serif';
      var b = meetDoek.measureText(veld.value).width * 1.03, ruimte = veld.clientWidth - 30;
      if (b > ruimte && ruimte > 0) px = Math.max(15, Math.floor(LETTER * ruimte / b));
    } catch (e) { px = LETTER; }
    veld.style.fontSize = px + 'px';
  }
  function misStand() { var m = null; try { m = JSON.parse(lsLees(MIS) || 'null'); } catch (e) { m = null; } return m && typeof m.n === 'number' ? m : { n: 0, tot: 0 }; }
  function wachtNog() { return Math.max(0, Math.ceil((misStand().tot - Date.now()) / 1000)); }
  function zetBezig(aan) {
    Slot.staat = aan ? 'bezig' : 'slot';
    if (!wortel) return;
    wortel.classList.toggle('bezig', !!aan);
    var dicht = !!aan || wachtNog() > 0;
    // Het veld gaat alleen dicht tijdens het wachten na 5 missers. Tijdens het rekenen blijft het open:
    // op een iPhone verdwijnt anders het toetsenbord en komt het na een verkeerde code niet meer terug.
    veld.disabled = wachtNog() > 0; knop.disabled = dicht;
  }
  function telAf() {
    clearInterval(wachtTimer);
    var n = wachtNog();
    if (!n) { zetBezig(false); return; }
    zetBezig(false); zeg(TEKST.wacht(n));
    wachtTimer = setInterval(function () {
      var m = wachtNog();
      if (m) { zeg(TEKST.wacht(m)); return; }
      clearInterval(wachtTimer); zeg(''); zetBezig(false);
      if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) { try { veld.focus(); veld.select(); } catch (e) { /* stil */ } }
    }, 250);
  }
  // Na een verkeerde code: de tekst staat geselecteerd, zodat opnieuw typen hem vervangt. Op een telefoon nooit zelf
  // de focus zetten (iOS toont dan geen toetsenbord en een tik op het veld doet daarna niets meer): staat het veld
  // nog aan, dan blijft het toetsenbord staan; is het toetsenbord weg, dan haalt de eerstvolgende tik het terug.
  var tikHerstel = false;
  function naMis() {
    var fijn = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);
    try {
      if (fijn) { veld.focus(); veld.select(); }
      else if (document.activeElement === veld) { veld.setSelectionRange(0, veld.value.length); tikHerstel = true; }
    } catch (e) { /* stil */ }
  }
  function schud() {
    paneel.classList.remove('schud'); void paneel.offsetWidth; paneel.classList.add('schud');
    setTimeout(function () { if (paneel) paneel.classList.remove('schud'); }, 600);
  }
  function verstuur() {
    if (!wortel || Slot.open || Slot.staat === 'bezig' || wachtNog() > 0) return;
    var code = veld.value;
    if (!normaliseer(code)) { schud(); return; }
    clearTimeout(netTimer); zeg(''); zetBezig(true);
    // één tel adem, zodat het hangslot al wiegt voordat het rekenwerk begint
    setTimeout(function () {
      probeerCode(code).then(function (uit) {
        if (uit === 'goed') { gaOpen(false); return; }
        zetBezig(false);
        if (uit === 'fout') {
          var m = misStand(); m.n++;
          if (m.n % MAX_MIS === 0) m.tot = Date.now() + WACHT_SEC * 1000;
          lsZet(MIS, JSON.stringify(m));
          schud();
          if (wachtNog() > 0) telAf(); else { zeg(TEKST.fout); naMis(); }
        } else {
          zeg(uit === 'kan-niet' ? TEKST.kanNiet : TEKST.net);
          // de code kan goed zijn terwijl een pakket er even niet is: dan staat de sleutel al op het toestel en probeert het slot het zelf opnieuw
          if (uit === 'net') { clearTimeout(netTimer); netTimer = setTimeout(function () { if (!Slot.open && Slot.staat === 'slot') leesSleutel().then(function (k) { if (k) metSleutel(k); }); }, 4000); }
        }
      }, function () { zetBezig(false); zeg(TEKST.net); });
    }, 60);
  }
  /* ---------- een nieuwe versie van het spel (service worker, sw.js): LS.Slot.bij ----------
     Een webapp op de iPhone kan niets doen terwijl hij dicht is. Dus: zodra hij opent meteen kijken, en als er een
     nieuwe versie is daar kort op wachten, nog vóór het spel begint (wachtOpNieuw). Dit bestand komt altijd als eerste
     binnen, dus dit werkt ook als de rest van het spel nog oud is.
       Bij.staat   ''       niets nieuws (of nog niet bekend)
                   'haalt'  een nieuwe versie is aan het installeren (Bij.deel loopt van 0 naar 1, sw.js meldt hoe ver)
                   'klaar'  de nieuwe versie staat klaar; ze neemt het over zodra het mag (Bij.neemOver)
                   'neemt'  het overnemen is gevraagd; daarna laadt de pagina één keer opnieuw
     Herladen gebeurt alleen op een rustig moment: op het slot als niemand typt, in het spel als js/bewaar.js zegt dat
     het kan (Bij.rustig: het laden, het startscherm, de wereld zonder vinger; nooit in een spel). */
  var SW = null; try { SW = ('serviceWorker' in navigator) && location.protocol !== 'file:' ? navigator.serviceWorker : null; } catch (e) { SW = null; }
  var Bij = Slot.bij = { staat: '', deel: 0, bytes: 0, totaal: 0, versie: '', reg: null, rustig: null, gekeken: false, kijkFout: false, mislukt: 0, herhaald: 0, laatst: 0,
    KIJK: 1500,        // zo lang wacht het openen hooguit op het antwoord "is er iets nieuws?"
    GRENS: 20000,      // zo lang wacht het openen hooguit op het binnenhalen; daarna start het spel en volgt de nieuwe versie later
    STIL: 8000 };      // komt er zo lang geen byte binnen, dan wacht het openen niet langer
  var t0Pagina = Date.now(), laatstGetypt = 0, hadBaas = !!(SW && SW.controller), herlaadt = false, gevolgd = null, haaltSinds = 0, neemtSinds = 0, beweging = 0;
  function magHerladen() { return !Slot.open && !!wortel && Slot.staat === 'slot' && (!veld || !veld.value || Date.now() - laatstGetypt > 3000); }
  function rustigNu() {
    if (!Slot.open) return !wortel || magHerladen();                // vóór het spel: altijd, behalve als iemand de code typt
    try { return Bij.rustig ? !!Bij.rustig() : true; } catch (e) { return true; }
  }
  // herladen na een overname, hooguit 3 keer per minuut vanzelf (een versie die blijft haperen mag het spel niet vasthouden)
  function lussen() { var l = []; try { l = JSON.parse(window.sessionStorage.getItem('lsbij') || '[]'); } catch (e) { l = []; } return (Array.isArray(l) ? l : []).filter(function (x) { return Date.now() - x < 60000; }); }
  function herlaad() {
    if (herlaadt) return; herlaadt = true;
    var kijk = setInterval(function () {
      if (!rustigNu()) return;
      clearInterval(kijk);
      try { var l = lussen(); l.push(Date.now()); window.sessionStorage.setItem('lsbij', JSON.stringify(l)); } catch (e) { /* stil */ }
      try { location.reload(); } catch (e) { /* stil */ }
    }, 250);
  }
  function zetStaat(s) {
    if (s === 'haalt' && Bij.staat !== 'haalt') { haaltSinds = beweging = Date.now(); Bij.deel = 0; Bij.bytes = 0; Bij.totaal = 0; }
    if (s === 'neemt' && Bij.staat !== 'neemt') neemtSinds = Date.now();
    Bij.staat = s;
  }
  Bij.volg = function (reg) {
    if (!reg || !SW) return;
    Bij.reg = reg;
    function volgWerker(n) {
      if (!n || n === gevolgd) return; gevolgd = n;
      if (SW.controller) zetStaat('haalt');
      n.addEventListener('statechange', function () {
        if (n !== gevolgd) return;
        if (n.state === 'installed') { if (SW.controller) { Bij.deel = 1; zetStaat('klaar'); } }
        else if (n.state === 'redundant') { if (Bij.staat === 'haalt') { Bij.mislukt++; zetStaat(''); } gevolgd = null; }      // de installatie kwam niet af: later opnieuw
        else if (n.state === 'activated') { if (Bij.staat !== 'neemt') zetStaat(''); }
      });
    }
    if (reg.waiting && SW.controller) { Bij.deel = 1; zetStaat('klaar'); }
    volgWerker(reg.installing);
    if (!reg.lsVolgt) { reg.lsVolgt = true; reg.addEventListener('updatefound', function () { volgWerker(reg.installing); }); }
  };
  // Vraag de browser om nu te kijken of er een nieuwe versie is. → belofte: true als er een binnenkomt of klaarstaat
  Bij.kijk = function () {
    var reg = Bij.reg;
    if (!reg || !SW) return Promise.resolve(false);
    Bij.laatst = Date.now();
    var v; try { v = reg.update(); } catch (e) { v = Promise.reject(e); }
    return Promise.resolve(v).then(function () {
      Bij.volg(reg); Bij.gekeken = true; Bij.kijkFout = false;
      return !!(SW.controller && (reg.installing || reg.waiting));
    }, function () { Bij.gekeken = true; Bij.kijkFout = true; return false; });           // geen internet: prima
  };
  // Is het nog redelijk om het openen (het laadscherm) te laten wachten op de nieuwe versie?
  Bij.geduld = function () {
    var nu = Date.now();
    if (herlaadt || Bij.staat === 'klaar') return true;
    if (Bij.staat === 'neemt') return nu - neemtSinds < 6000;
    if (Bij.staat === 'haalt') return nu - haaltSinds < Bij.GRENS && nu - beweging < Bij.STIL;
    return false;
  };
  // De nieuwe versie die klaarstaat laten overnemen. Daarna wisselt de baas (controllerchange) en laadt de pagina opnieuw.
  Bij.neemOver = function () {
    var reg = Bij.reg;
    if (!reg || !reg.waiting) return false;
    try { reg.waiting.postMessage('neem-over'); } catch (e) { return false; }
    if (Bij.staat !== 'neemt') {
      zetStaat('neemt');
      // Komt het bericht niet aan (de wachtende service worker werd net gestopt of gestart), dan elke 2 tellen opnieuw.
      // Is er na een halve minuut nog niets gebeurd, dan staat de versie weer gewoon klaar voor het volgende rustige moment.
      var keer = 0, klok = setInterval(function () {
        if (herlaadt || Bij.staat !== 'neemt') { clearInterval(klok); return; }
        if (!reg.waiting) { clearInterval(klok); if (!herlaadt) zetStaat(''); return; }
        if (++keer > 15) { clearInterval(klok); zetStaat('klaar'); return; }
        Bij.herhaald++;
        try { reg.waiting.postMessage('neem-over'); } catch (e) { /* stil */ }
      }, 2000);
    }
    return true;
  };
  if (SW) {
    try {
      SW.addEventListener('controllerchange', function () {
        if (!hadBaas) { hadBaas = true; return; }                     // de allereerste keer: niets herladen
        herlaad();
      });
      SW.addEventListener('message', function (e) {
        var d = e.data;
        if (!d || d.soort !== 'ls-voortgang') return;
        if (d.fase === 'kern' && Bij.staat === 'haalt' && d.totaal > 0) {
          var deel = Math.max(0, Math.min(1, d.bytes / d.totaal));
          if (deel > Bij.deel) beweging = Date.now();
          Bij.deel = deel; Bij.bytes = d.bytes; Bij.totaal = d.totaal; Bij.versie = d.versie || '';
        }
      });
      SW.getRegistration().then(function (reg) {
        if (!reg) { Bij.gekeken = true; return; }
        Bij.volg(reg);
        if (vraag.sw !== '0') Bij.kijk();
      }).catch(function () { Bij.gekeken = true; });
    } catch (e) { Bij.gekeken = true; }
  } else Bij.gekeken = true;

  // Het rustige balkje onder het hangslot, zonder tekst: zo ver is de nieuwe versie binnen.
  var balkEl = null;
  function toonBalk(deel) {
    toonWacht();
    if (!wachtEl) return;
    if (!balkEl) {
      var baan = el('span'); balkEl = el('i');
      baan.id = 'slot-balk'; baan.setAttribute('role', 'progressbar');
      baan.style.cssText = 'display:block;width:132px;height:8px;margin:22px auto 0;border-radius:4px;background:rgba(255,247,230,.16);overflow:hidden';
      balkEl.style.cssText = 'display:block;height:100%;width:0;border-radius:4px;background:#FFC62B;transition:width .5s ease-out';
      baan.appendChild(balkEl); wachtEl.appendChild(baan);
    }
    balkEl.style.width = Math.round(Math.max(0.04, Math.min(1, deel)) * 100) + '%';
  }
  /* Bij het openen: is er een nieuwe versie, dan daar even op wachten vóór het spel begint. Eén keer openen is dan genoeg.
     - is er al een service worker de baas, dan is er bij het laden al om de nieuwste versie gevraagd (hierboven);
     - het antwoord daarop mag hooguit Bij.KIJK duren, geteld vanaf het begin van de pagina (zonder internet: niet wachten);
     - komt er een nieuwe versie binnen, dan loopt het balkje mee en neemt ze het over zodra ze er is: de pagina laadt
       dan één keer opnieuw, nog voordat er iets van het spel gestart is;
     - na Bij.GRENS, of als er Bij.STIL lang niets binnenkomt, start het spel gewoon op de versie die er is. */
  function wachtOpNieuw() {
    if (!SW || !SW.controller || vraag.sw === '0' || lussen().length >= 3) return Promise.resolve();
    return new Promise(function (ok) {
      var klaar = false, kijk;
      function door() { if (klaar) return; klaar = true; clearInterval(kijk); ok(); }
      function stap() {
        var nu = Date.now();
        if (herlaadt) return;                                         // de pagina laadt zo opnieuw
        if (Bij.staat === 'klaar') { toonBalk(1); if (!Bij.neemOver()) door(); return; }
        if (Bij.staat) { toonBalk(Bij.deel); if (!Bij.geduld()) door(); return; }
        if (Bij.gekeken || nu - t0Pagina > Bij.KIJK || navigator.onLine === false) door();
      }
      kijk = setInterval(stap, 100); stap();
    });
  }
  // Op het slot (nog niet ontgrendeld): de nieuwe versie neemt het over zodra niemand typt, en het slot kijkt elke
  // minuut en bij terugkomen op de voorgrond opnieuw. Na het ontgrendelen regelt js/bewaar.js de momenten.
  var kijktOpSlot = false;
  function haalNieuweVersie() {
    if (kijktOpSlot || !SW) return;
    kijktOpSlot = true;
    var elke = setInterval(function () {
      if (Slot.open) { clearInterval(elke); return; }
      if (Bij.staat === 'klaar' && magHerladen()) Bij.neemOver();
      else if (!Bij.staat && Date.now() - Bij.laatst > 60000 && document.visibilityState !== 'hidden') Bij.kijk();
    }, 300);
    document.addEventListener('visibilitychange', function () { if (!Slot.open && document.visibilityState === 'visible' && Date.now() - Bij.laatst > 5000) Bij.kijk(); });
  }

  function toonSlot(eersteMelding) {
    Slot.staat = 'slot';
    haalNieuweVersie();
    clearTimeout(wachtTimer2); wachtTimer2 = null;
    if (wachtEl) { if (wachtEl.parentNode) wachtEl.parentNode.removeChild(wachtEl); wachtEl = null; }
    if (wortel) { zeg(eersteMelding || ''); return; }
    wortel = el('div'); wortel.id = 'slot';
    var kolom = el('div', 'slot-kolom');
    paneel = el('form', 'slot-paneel'); paneel.setAttribute('autocomplete', 'off'); paneel.noValidate = true;
    paneel.innerHTML = HANGSLOT;
    veld = el('input', 'slot-veld'); veld.type = 'text'; veld.id = 'slot-code'; veld.name = 'gezinscode-' + Date.now();
    veld.setAttribute('aria-label', 'Gezinscode'); veld.setAttribute('autocapitalize', 'none'); veld.setAttribute('autocorrect', 'off');
    veld.setAttribute('autocomplete', 'off'); veld.setAttribute('spellcheck', 'false'); veld.setAttribute('inputmode', 'text');
    veld.setAttribute('enterkeyhint', 'go'); veld.maxLength = 80;
    knop = el('button', 'slot-knop'); knop.type = 'submit'; knop.setAttribute('aria-label', 'Open het spel'); knop.innerHTML = PIJL;
    knop.addEventListener('mousedown', function (e) { e.preventDefault(); });      // een tik op de knop haalt het toetsenbord niet weg
    melding = el('p', 'slot-melding'); melding.setAttribute('aria-live', 'polite');
    var nunu = el('img', 'slot-nunu'); nunu.alt = ''; nunu.src = 'art/figuur/nunu_sleep.png'; nunu.onerror = function () { nunu.style.display = 'none'; };
    paneel.appendChild(veld); paneel.appendChild(knop); paneel.appendChild(el('p', 'slot-tekst', TEKST.uitleg)); paneel.appendChild(melding);
    kolom.appendChild(paneel); kolom.appendChild(nunu);
    wortel.appendChild(el('div', 'slot-bos')); wortel.appendChild(kolom);
    paneel.addEventListener('submit', function (e) { e.preventDefault(); verstuur(); });
    veld.addEventListener('input', function () { laatstGetypt = Date.now(); pasLetter(); if (Slot.staat === 'slot' && !wachtNog()) zeg(''); });
    var grof = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    // vangnet voor de iPhone: staat het veld nog 'aan' zonder toetsenbord, dan zet een tik het in dezelfde aanraking uit en weer aan
    veld.addEventListener('touchend', function () {
      if (!tikHerstel || veld.disabled) return;
      tikHerstel = false;
      if (document.activeElement === veld) { try { veld.blur(); veld.focus(); } catch (e) { /* stil */ } }
    });
    veld.addEventListener('focus', function () { if (grof && wortel) wortel.classList.add('typt'); });
    veld.addEventListener('blur', function () { if (wortel) wortel.classList.remove('typt'); });
    // het spel eronder krijgt niets mee van wat hier gebeurt
    ['touchstart', 'touchmove', 'touchend', 'pointerdown', 'keydown', 'keyup', 'contextmenu'].forEach(function (n) {
      wortel.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true });
    });
    (document.body || document.documentElement).appendChild(wortel);
    zeg(eersteMelding || '');
    if (wachtNog() > 0) telAf(); else zetBezig(false);
    if (!grof && !wachtNog()) { try { veld.focus(); } catch (e) { /* stil */ } }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pasLetter, function () { });
  }

  /* ---------- opstarten ---------- */
  // een link met #code=...: de code meteen uit de adresbalk halen
  var uitLink = null;
  (function () {
    var m = /(?:^#|[#&])code=([^&]*)/.exec(location.hash || '');
    if (!m) return;
    try { uitLink = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { uitLink = m[1]; }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { try { location.hash = ''; } catch (e2) { /* stil */ } }
  })();

  // Eerst kijken of dit toestel de sleutel al heeft (localStorage, anders IndexedDB): dat duurt een paar tellen van een seconde.
  // Zo komt het slot niet even in beeld op een toestel dat al ontgrendeld is. Blijft IndexedDB hangen, dan komt het slot toch.
  var snel = null; try { snel = JSON.parse(lsLees(OPSLAG) || 'null'); } catch (e) { snel = null; }
  if (!geldig(snel) && !uitLink && !magProef) setTimeout(function () { if (!Slot.open && !wortel && Slot.staat === 'bezig' && !gevonden) toonSlot(); }, 1200);
  var gevonden = false;
  // Heeft dit toestel de sleutel al (of komt de code uit een link), dan is er geen slot in beeld. Duurt het ophalen en
  // openmaken van het pakket langer dan een halve tel, dan komt er een rustig wachtbeeld tot het spel er staat.
  if (geldig(snel) || uitLink) wachtTimer2 = setTimeout(toonWacht, 400);
  if (kanRekenen()) haalPakket().catch(function () { /* komt bij het proberen wel terug */ });

  function metSleutel(k) {
    return probeerSleutel(k).then(function (uit) {
      if (uit === 'goed') { wachtOpNieuw().then(function () { gaOpen(false); }); return true; }
      if (uit === 'fout') return wisSleutel().then(function () { return false; });      // het pakket heeft een nieuwe code gekregen
      if (uit === 'net') {
        // de sleutel is er, het pakket even niet: blijven proberen zonder de sleutel weg te gooien
        if (magProef) return false;
        toonSlot(TEKST.net);
        clearTimeout(netTimer); netTimer = setTimeout(function () { if (!Slot.open && Slot.staat === 'slot') metSleutel(k); }, 4000);
        return true;
      }
      return false;
    });
  }
  leesSleutel().then(function (k) {
    gevonden = !!k;
    return (k ? metSleutel(k) : Promise.resolve(false)).then(function (klaar) {
      if (klaar || Slot.open) return;
      if (!uitLink) { if (magProef) gaOpen(true); else toonSlot(); return; }
      return probeerCode(uitLink).then(function (uit) {
        if (uit === 'goed') { gaOpen(false); return; }
        if (magProef) { gaOpen(true); return; }
        toonSlot(uit === 'net' ? TEKST.net : uit === 'kan-niet' ? TEKST.kanNiet : TEKST.fout);
      });
    });
  }).catch(function () { if (magProef) gaOpen(true); else toonSlot(); });
  window.addEventListener('online', function () { if (!Slot.open && wortel && melding && melding.textContent === TEKST.net) zeg(''); });
})();
