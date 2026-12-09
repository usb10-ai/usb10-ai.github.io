/* Dhun helpers: deterministic cover art for stations and files without artwork (drawn on a canvas). */
(function (global) {
  'use strict';

  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function rint(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  /* ---------- cover art ---------- */
  var coverCache = {};
  var PALETTES = {
    lofi: [['#f2a65a', '#6b4e71'], ['#e98a6b', '#3c3b5c'], ['#f7c59f', '#2a324b']],
    synthwave: [['#ff3cac', '#2b0f54'], ['#ff7b54', '#3a0ca3'], ['#f72585', '#10002b']],
    ambient: [['#a8dadc', '#457b9d'], ['#cdb4db', '#5e6472'], ['#b8e0d2', '#6d597a']],
    house: [['#ffd23f', '#ee4266'], ['#3bceac', '#0e1428'], ['#ff6b35', '#1a1a2e']],
    raga: [['#f4a261', '#7b2d26'], ['#e9c46a', '#8c1c13'], ['#ffb703', '#5a189a']],
    chip: [['#06d6a0', '#118ab2'], ['#ffd166', '#ef476f'], ['#8ac926', '#1982c4']],
    piano: [['#f1ede4', '#3d3d3d'], ['#e8e1d4', '#22333b'], ['#efe6dd', '#5c4d4d']],
    jazz: [['#e0a458', '#0b2545'], ['#c9a227', '#13315c'], ['#d4a373', '#1d3557']],
    radio: [['#e5383b', '#6a040f'], ['#ff7b00', '#9d0208'], ['#3a86ff', '#3a0ca3'], ['#06d6a0', '#073b4c'], ['#f72585', '#480ca8'], ['#ffb703', '#d62828']],
    upload: [['#7f5af0', '#2cb67d'], ['#ff8906', '#e53170'], ['#3da9fc', '#094067'], ['#f25f4c', '#0f0e17']],
    mix: [['#ff5f6d', '#ffc371']]
  };
  function cover(key, style, size) {
    size = size || 320;
    var ck = style + '|' + key + '|' + size;
    if (coverCache[ck]) return coverCache[ck];
    var r = mulberry(hashStr(key) ^ 0x51ed);
    var cv = document.createElement('canvas'); cv.width = cv.height = size;
    var c = cv.getContext('2d'), S = size;
    var pal = pick(r, PALETTES[style] || PALETTES.upload), A = pal[0], B = pal[1];
    var gr = c.createLinearGradient(0, 0, S * (0.3 + r() * 0.7), S);
    gr.addColorStop(0, A); gr.addColorStop(1, B); c.fillStyle = gr; c.fillRect(0, 0, S, S);
    c.save();
    switch (style) {
      case 'synthwave': {
        var sy = S * (0.42 + r() * 0.1), sr = S * 0.24;
        var sg = c.createLinearGradient(0, sy - sr, 0, sy + sr); sg.addColorStop(0, '#ffe66d'); sg.addColorStop(1, '#ff3c8e');
        c.fillStyle = sg; c.beginPath(); c.arc(S / 2, sy, sr, 0, Math.PI * 2); c.fill();
        c.fillStyle = B; for (var k = 0; k < 6; k++) c.fillRect(0, sy + k * sr * 0.17, S, sr * 0.035 * (k + 1));
        c.fillStyle = B; c.fillRect(0, S * 0.66, S, S); c.strokeStyle = 'rgba(255,60,172,.8)'; c.lineWidth = S / 180;
        for (k = 0; k < 9; k++) { var yy = S * 0.66 + Math.pow(k / 8, 2) * S * 0.34; c.beginPath(); c.moveTo(0, yy); c.lineTo(S, yy); c.stroke(); }
        for (k = -8; k <= 8; k++) { c.beginPath(); c.moveTo(S / 2 + k * S * 0.03, S * 0.66); c.lineTo(S / 2 + k * S * 0.16, S); c.stroke(); }
        break;
      }
      case 'lofi': {
        c.fillStyle = 'rgba(255,240,210,.85)'; c.beginPath(); c.arc(S * (0.25 + r() * 0.5), S * (0.22 + r() * 0.15), S * 0.09, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(20,18,30,.55)';
        for (var bx = 0; bx < S;) { var bw = S * (0.08 + r() * 0.12), bh = S * (0.2 + r() * 0.35); c.fillRect(bx, S - bh, bw, bh); bx += bw; }
        c.fillStyle = 'rgba(255,214,140,.8)';
        for (k = 0; k < 26; k++) c.fillRect(r() * S, S * (0.55 + r() * 0.4), S * 0.012, S * 0.018);
        c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = S / 300;
        for (k = 0; k < 60; k++) { var rx = r() * S, ry = r() * S; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - S * 0.02, ry + S * 0.06); c.stroke(); }
        break;
      }
      case 'ambient': {
        for (k = 0; k < 6; k++) {
          var cx = r() * S, cy = r() * S, rr = S * (0.2 + r() * 0.4), rg = c.createRadialGradient(cx, cy, 0, cx, cy, rr);
          rg.addColorStop(0, k % 2 ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.25)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
          c.fillStyle = rg; c.fillRect(0, 0, S, S);
        }
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = S / 160;
        for (k = 0; k < 5; k++) { c.beginPath(); var y0 = S * (0.55 + k * 0.08); c.moveTo(0, y0); for (var x = 0; x <= S; x += S / 40) c.lineTo(x, y0 + Math.sin(x / S * 6 + k) * S * 0.02); c.stroke(); }
        break;
      }
      case 'house': {
        var cx2 = S * (0.3 + r() * 0.4), cy2 = S * (0.3 + r() * 0.4);
        for (k = 12; k > 0; k--) { c.fillStyle = k % 2 ? B : A; c.beginPath(); c.arc(cx2, cy2, k * S * 0.07, 0, Math.PI * 2); c.fill(); }
        c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(0, S * 0.8, S, S * 0.02);
        break;
      }
      case 'raga': {
        c.translate(S / 2, S / 2);
        var petals = 8 + rint(r, 0, 2) * 4;
        for (var ring = 4; ring >= 1; ring--) {
          c.fillStyle = ring % 2 ? 'rgba(255,220,150,.55)' : 'rgba(120,20,20,.45)';
          for (k = 0; k < petals; k++) { c.save(); c.rotate(k * Math.PI * 2 / petals + ring * 0.2); c.beginPath(); c.ellipse(0, -ring * S * 0.085, S * 0.03 * ring * 0.6, S * 0.07 * ring * 0.5, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
        }
        c.fillStyle = '#ffe8a3'; c.beginPath(); c.arc(0, 0, S * 0.06, 0, Math.PI * 2); c.fill();
        break;
      }
      case 'chip': {
        var cell = S / 16;
        for (var gy = 0; gy < 16; gy++) for (var gx = 0; gx < 16; gx++) if (r() < 0.22) { c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.18)'; c.fillRect(gx * cell, gy * cell, cell, cell); }
        c.fillStyle = '#ffd166'; var px = [[6, 5], [7, 5], [8, 5], [9, 5], [5, 6], [10, 6], [5, 7], [10, 7], [5, 8], [10, 8], [6, 9], [7, 9], [8, 9], [9, 9], [7, 4], [8, 3]];
        c.fillStyle = 'rgba(255,255,255,.9)'; px.forEach(function (q) { c.fillRect(q[0] * cell + cell * 0.5, q[1] * cell + cell * 3, cell, cell); });
        break;
      }
      case 'piano': {
        c.fillStyle = B;
        var keys = 7 + rint(r, 0, 5), kw = S / keys;
        for (k = 0; k < keys; k++) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(k * kw, S * 0.62, 1.5, S); if ([0, 1, 3, 4, 5].indexOf(k % 7) >= 0) { c.fillStyle = B; c.fillRect(k * kw + kw * 0.68, S * 0.62, kw * 0.62, S * 0.22); } }
        c.strokeStyle = B; c.globalAlpha = 0.5; c.lineWidth = S / 220;
        c.beginPath(); c.moveTo(S * 0.12, S * 0.3); for (k = 0; k < 8; k++) c.quadraticCurveTo(S * (0.12 + k * 0.1 + 0.05), S * (0.2 + r() * 0.2), S * (0.12 + (k + 1) * 0.1), S * 0.3); c.stroke();
        c.globalAlpha = 1;
        break;
      }
      case 'jazz': {
        c.strokeStyle = 'rgba(255,215,140,.35)'; c.lineWidth = S / 70;
        for (k = -4; k < 10; k++) { c.beginPath(); c.moveTo(k * S * 0.15, 0); c.lineTo(k * S * 0.15 + S * 0.6, S); c.stroke(); }
        for (k = 0; k < 3; k++) { c.fillStyle = 'rgba(230,180,90,' + (0.5 + k * 0.15) + ')'; c.beginPath(); c.arc(S * (0.25 + r() * 0.5), S * (0.25 + r() * 0.5), S * (0.07 + r() * 0.12), 0, Math.PI * 2); c.fill(); }
        break;
      }
      case 'radio': {
        c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = S / 40;
        for (var w = 1; w <= 5; w++) { c.beginPath(); c.arc(S * 0.5, S * 0.5, S * 0.12 * w, -Math.PI * 0.8, -Math.PI * 0.2); c.stroke(); c.beginPath(); c.arc(S * 0.5, S * 0.5, S * 0.12 * w, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
        var words = String(key).replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/).filter(Boolean);
        var ini = (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || 'FM').slice(0, 2)).toUpperCase();
        c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = '800 ' + Math.round(S * 0.3) + 'px Figtree, system-ui, sans-serif';
        c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = S / 30; c.fillText(ini, S / 2, S / 2); c.shadowBlur = 0;
        break;
      }
      default: { // upload / generic
        c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = S / 50;
        for (k = 0; k < 7; k++) { c.beginPath(); c.arc(S / 2, S / 2, S * (0.08 + k * 0.08), r() * 6, r() * 6 + 3); c.stroke(); }
        c.fillStyle = 'rgba(255,255,255,.92)';
        c.beginPath(); c.ellipse(S * 0.43, S * 0.62, S * 0.075, S * 0.06, -0.4, 0, Math.PI * 2); c.fill();
        c.fillRect(S * 0.49, S * 0.3, S * 0.035, S * 0.32); c.fillRect(S * 0.49, S * 0.3, S * 0.13, S * 0.05);
      }
    }
    c.restore();
    // subtle grain
    c.fillStyle = 'rgba(255,255,255,.04)'; for (var gI = 0; gI < 400; gI++) c.fillRect(r() * S, r() * S, 1, 1);
    var url = cv.toDataURL('image/jpeg', 0.86);
    coverCache[ck] = url; return url;
  }

  global.DhunEngine = { cover: cover, hash: hashStr, rng: mulberry };
})(window);
