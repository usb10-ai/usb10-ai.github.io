/* ===================== Legacy Word 97–2003 (.doc) reader =====================
 * Reads the text of a binary .doc (OLE compound file + Word piece table) and
 * turns it into simple HTML for the Word editor: paragraphs, line / page
 * breaks and tables. Character formatting is not read; the document is saved
 * as .docx afterwards.
 */
'use strict';

/* ---- OLE / Compound File Binary reader ---- */
function readCfb(buf) {
  const dv = new DataView(buf);
  const u8 = new Uint8Array(buf);
  const sig = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
  if (!sig.every((b, i) => u8[i] === b)) throw new Error('not an OLE file');
  const secSize = 1 << dv.getUint16(30, true);
  const miniSize = 1 << dv.getUint16(32, true);
  const nFat = dv.getUint32(44, true);
  const dirStart = dv.getUint32(48, true);
  const miniCutoff = dv.getUint32(56, true);
  const miniFatStart = dv.getUint32(60, true);
  let difatStart = dv.getUint32(68, true);
  const secOff = (s) => (s + 1) * secSize;
  // FAT sector list from the DIFAT
  const fatSecs = [];
  for (let i = 0; i < 109 && fatSecs.length < nFat; i++) fatSecs.push(dv.getUint32(76 + i * 4, true));
  let guard = 0;
  while (difatStart < 0xfffffffa && fatSecs.length < nFat && guard++ < 10000) {
    const o = secOff(difatStart);
    for (let i = 0; i < secSize / 4 - 1 && fatSecs.length < nFat; i++) fatSecs.push(dv.getUint32(o + i * 4, true));
    difatStart = dv.getUint32(o + secSize - 4, true);
  }
  const fat = [];
  for (const s of fatSecs) { const o = secOff(s); for (let i = 0; i < secSize / 4; i++) fat.push(o + i * 4 + 4 <= buf.byteLength ? dv.getUint32(o + i * 4, true) : 0xfffffffe); }
  const chain = (start, table) => {
    const out = [];
    let s = start, g = 0;
    while (s < 0xfffffffa && g++ < 1e7) { out.push(s); s = table[s]; }
    return out;
  };
  const readBig = (start, size) => {
    const out = new Uint8Array(size);
    let pos = 0;
    for (const s of chain(start, fat)) {
      const o = secOff(s), n = Math.min(secSize, size - pos);
      if (n <= 0) break;
      out.set(u8.subarray(o, o + n), pos); pos += n;
    }
    return out;
  };
  // directory
  const dirBytes = (() => { const secs = chain(dirStart, fat); const b = new Uint8Array(secs.length * secSize); secs.forEach((s, i) => b.set(u8.subarray(secOff(s), secOff(s) + secSize), i * secSize)); return b; })();
  const ddv = new DataView(dirBytes.buffer);
  const entries = [];
  for (let o = 0; o + 128 <= dirBytes.length; o += 128) {
    const nameLen = ddv.getUint16(o + 64, true);
    let name = '';
    for (let i = 0; i < Math.max(0, nameLen / 2 - 1); i++) name += String.fromCharCode(ddv.getUint16(o + i * 2, true));
    entries.push({ name, type: dirBytes[o + 66], start: ddv.getUint32(o + 116, true), size: ddv.getUint32(o + 120, true) });
  }
  const root = entries[0];
  let miniStream = null, miniFat = null;
  const stream = (name) => {
    const e = entries.find((x) => x.type === 2 && x.name === name);
    if (!e) return null;
    if (e.size >= miniCutoff) return readBig(e.start, e.size);
    if (!miniStream) {
      miniStream = readBig(root.start, root.size);
      const mf = readBig(miniFatStart, chain(miniFatStart, fat).length * secSize);
      const mdv = new DataView(mf.buffer);
      miniFat = []; for (let i = 0; i < mf.length / 4; i++) miniFat.push(mdv.getUint32(i * 4, true));
    }
    const out = new Uint8Array(e.size);
    let pos = 0;
    for (const s of chain(e.start, miniFat)) {
      const n = Math.min(miniSize, e.size - pos);
      if (n <= 0) break;
      out.set(miniStream.subarray(s * miniSize, s * miniSize + n), pos); pos += n;
    }
    return out;
  };
  return { stream, names: entries.map((e) => e.name) };
}

/* ---- Word 97 piece table → plain text of the main document ---- */
function doc97Text(buf) {
  const cfb = readCfb(buf);
  const wd = cfb.stream('WordDocument');
  if (!wd) throw new Error('This file is not a Word document');
  const w = new DataView(wd.buffer, wd.byteOffset, wd.byteLength);
  if (w.getUint16(0, true) !== 0xa5ec) throw new Error('This Word file format is not recognised');
  const flags = w.getUint16(0x0a, true);
  if (flags & 0x0100) throw new Error('This document is password-protected');
  const nFib = w.getUint16(2, true);
  if (nFib < 0xc1) throw new Error('Documents from Word 95 or earlier are not supported — open it in Word and save as .docx');
  const table = cfb.stream(flags & 0x0200 ? '1Table' : '0Table');
  if (!table) throw new Error('This Word document is damaged (table stream missing)');
  const t = new DataView(table.buffer, table.byteOffset, table.byteLength);
  const ccpText = w.getInt32(0x4c, true);
  const fcClx = w.getUint32(0x1a2, true), lcbClx = w.getUint32(0x1a6, true);
  // find the piece table (Pcdt) inside the CLX
  let p = fcClx, end = fcClx + lcbClx, pcdt = -1, lcb = 0;
  while (p < end) {
    const kind = table[p];
    if (kind === 1) { p += 3 + t.getUint16(p + 1, true); continue; }
    if (kind === 2) { lcb = t.getUint32(p + 1, true); pcdt = p + 5; break; }
    break;
  }
  if (pcdt < 0) throw new Error('Could not find the text of this document');
  const n = (lcb - 4) / 12;
  const cp = (i) => t.getUint32(pcdt + i * 4, true);
  const dec1252 = new TextDecoder('windows-1252');
  const dec16 = new TextDecoder('utf-16le');
  let text = '';
  for (let i = 0; i < n && text.length < ccpText; i++) {
    const cpStart = cp(i), cpEnd = cp(i + 1);
    const pcd = pcdt + (n + 1) * 4 + i * 8;
    const fcRaw = t.getUint32(pcd + 2, true);
    const compressed = (fcRaw & 0x40000000) !== 0;
    const fc = fcRaw & 0x3fffffff;
    const len = Math.min(cpEnd, ccpText) - cpStart;
    if (len <= 0) continue;
    if (compressed) text += dec1252.decode(wd.subarray(fc / 2, fc / 2 + len));
    else text += dec16.decode(wd.subarray(fc, fc + len * 2));
  }
  return text.slice(0, ccpText);
}

/* ---- text → HTML (paragraphs, tables, breaks, fields) ---- */
function doc97ToHtml(buf) {
  const raw = doc97Text(buf);
  // fields: \x13 code \x14 result \x15 → keep the result
  let s = '', depth = [];
  for (const ch of raw) {
    if (ch === '\x13') { depth.push('code'); continue; }
    if (ch === '\x14') { if (depth.length) depth[depth.length - 1] = 'result'; continue; }
    if (ch === '\x15') { depth.pop(); continue; }
    if (depth.includes('code')) continue;
    s += ch;
  }
  const esc = (x) => escXml(x)
    .replace(/[\x01\x02\x05\x08\x1f]/g, '')
    .replace(/\x1e/g, '‑').replace(/\xa0/g, '&nbsp;').replace(/\t/g, '<span class="tab" style="white-space:pre">\t</span>')
    .replace(/\x0b/g, '<br>');
  // split into units ending in a paragraph mark (\r), page break (\x0c) or cell/row mark (\x07)
  const units = [];
  let cur = '';
  for (const ch of s) {
    if (ch === '\r' || ch === '\x0c' || ch === '\x07') { units.push({ text: cur, end: ch }); cur = ''; }
    else cur += ch;
  }
  if (cur) units.push({ text: cur, end: '' });
  let html = '', rows = [], row = [], pending = [], lastCellEnd = false;
  let cols = 0; // cells per row, learnt from the first row of each table
  const para = (t) => (t.trim() || t ? `<p>${esc(t)}</p>` : '<p><br></p>');
  const closeTable = () => {
    if (row.length) { rows.push(row); row = []; }
    cols = 0;
    if (!rows.length) return;
    const width = Math.max(...rows.map((r) => r.length));
    html += '<table><tbody>' + rows.map((r) => '<tr>' + r.map((c) => `<td>${c.map((x) => `<p>${esc(x) || '<br>'}</p>`).join('')}</td>`).join('') +
      '<td><br></td>'.repeat(width - r.length) + '</tr>').join('') + '</tbody></table>';
    rows = [];
  };
  for (const u of units) {
    if (u.end === '\x07') {
      const rowEnd = cols ? row.length === cols && !u.text && !pending.length : !u.text && !pending.length && lastCellEnd;
      if (rowEnd) { if (!cols) cols = row.length; rows.push(row); row = []; lastCellEnd = false; continue; }
      row.push([...pending.map((p) => p.text), u.text]);
      pending = [];
      lastCellEnd = true;
      continue;
    }
    lastCellEnd = false;
    if (row.length) { pending.push(u); continue; } // more paragraphs inside the current cell
    closeTable(); // a paragraph outside a row ends any table
    html += para(u.text);
    if (u.end === '\x0c') html += '<hr class="pagebreak">';
  }
  if (pending.length) row.push(pending.map((p) => p.text));
  closeTable();
  return html.replace(/(<p><br><\/p>)+$/, '') || '<p><br></p>';
}

/* ---- RTF (often saved with a .doc name) → HTML: text, paragraphs, tables ---- */
function rtfToHtml(text) {
  let i = 0, html = '', para = '', row = [], rows = [], inTable = false, uc = 1;
  const skipDest = /^(fonttbl|colortbl|stylesheet|info|pict|object|header|footer|headerl|headerr|footerl|footerr|footnote|listtable|listoverridetable|rsidtbl|xmlnstbl|generator|themedata|colorschememapping|latentstyles|datastore|mmathPr|fldinst|bkmkstart|bkmkend|pgdsctbl|shp|shpinst|nonshppict|sp)$/;
  const stack = [{ skip: false }];
  const out = (s) => { if (!stack[stack.length - 1].skip) para += s; };
  const endPara = () => {
    if (inTable) { row.push(para); }
    else { if (rows.length) flushTable(); html += para.trim() ? `<p>${escXml(para).replace(/\n/g, '<br>')}</p>` : '<p><br></p>'; }
    para = '';
  };
  const flushTable = () => {
    if (!rows.length) return;
    html += '<table><tbody>' + rows.map((r) => '<tr>' + r.map((c) => `<td>${escXml(c) || '<br>'}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    rows = [];
  };
  while (i < text.length) {
    const ch = text[i];
    if (ch === '{') { stack.push({ skip: stack[stack.length - 1].skip, uc }); i++; if (text.startsWith('\\*', i)) { stack[stack.length - 1].skip = true; } continue; }
    if (ch === '}') { const f = stack.pop(); if (f && f.uc) uc = f.uc; if (!stack.length) stack.push({ skip: false }); i++; continue; }
    if (ch === '\\') {
      const m = /^\\([a-zA-Z]+)(-?\d+)? ?|^\\'([0-9a-fA-F]{2})|^\\(.)/.exec(text.slice(i, i + 40));
      if (!m) { i++; continue; }
      i += m[0].length;
      if (m[3]) { out(new TextDecoder('windows-1252').decode(new Uint8Array([parseInt(m[3], 16)]))); continue; }
      if (m[4]) { if (m[4] === '~') out(' '); else if (m[4] === '-' || m[4] === '*') { if (m[4] === '*') stack[stack.length - 1].skip = true; } else if (/[\\{}]/.test(m[4])) out(m[4]); else if (m[4] === '\n' || m[4] === '\r') endPara(); continue; }
      const word = m[1], arg = m[2] !== undefined ? +m[2] : null;
      if (skipDest.test(word)) { stack[stack.length - 1].skip = true; continue; }
      switch (word) {
        case 'par': endPara(); break;
        case 'line': out('\n'); break;
        case 'tab': out('\t'); break;
        case 'page': endPara(); html += '<hr class="pagebreak">'; break;
        case 'intbl': inTable = true; break;
        case 'cell': row.push(para); para = ''; break;
        case 'row': rows.push(row); row = []; inTable = false; break;
        case 'pard': if (!stack[stack.length - 1].skip) inTable = false; break;
        case 'u':
          out(String.fromCharCode(arg < 0 ? arg + 65536 : arg));
          for (let k = 0; k < uc; k++) i += text.startsWith("\\'", i) ? 4 : 1; // skip the ANSI fallback
          break;
        case 'uc': uc = arg; break;
        case 'emdash': out('—'); break;
        case 'endash': out('–'); break;
        case 'bullet': out('•'); break;
        case 'lquote': out('‘'); break;
        case 'rquote': out('’'); break;
        case 'ldblquote': out('“'); break;
        case 'rdblquote': out('”'); break;
        default: break;
      }
      continue;
    }
    if (ch !== '\r' && ch !== '\n') out(ch);
    i++;
  }
  if (para.trim()) endPara();
  flushTable();
  return html || '<p><br></p>';
}

/* ---- HTML / MHT "Word" files (web exports often use a .doc name) → clean HTML ---- */
function htmlDocToHtml(text) {
  let src = text;
  if (/^MIME-Version:/im.test(text.slice(0, 500))) { // single-file web page (.mht)
    const m = /Content-Type:\s*text\/html[\s\S]*?\r?\n\r?\n([\s\S]*?)(?:\r?\n--|$)/i.exec(text);
    src = m ? m[1] : text;
    if (/Content-Transfer-Encoding:\s*quoted-printable/i.test(text)) src = src.replace(/=\r?\n/g, '').replace(/=([0-9A-F]{2})/gi, (x, h) => String.fromCharCode(parseInt(h, 16)));
  }
  const doc = new DOMParser().parseFromString(src, 'text/html');
  for (const el of doc.querySelectorAll('script,style,link,meta,iframe,object,embed,form,input,button,xml,o\\:p')) el.remove();
  for (const el of doc.body.querySelectorAll('*')) {
    for (const a of Array.from(el.attributes)) {
      if (/^on/i.test(a.name) || (/^(href|src)$/i.test(a.name) && /^\s*javascript:/i.test(a.value))) el.removeAttribute(a.name);
      else if (a.name === 'class' || a.name === 'lang' || a.name.includes(':')) el.removeAttribute(a.name);
    }
    if (el.tagName === 'IMG' && !/^data:/.test(el.getAttribute('src') || '')) el.remove(); // linked pictures can't be loaded
  }
  return doc.body.innerHTML.trim() || '<p><br></p>';
}

/** Detects what a ".doc" really is and returns { html } or { docx: true } */
function legacyDocToHtml(buf) {
  const u8 = new Uint8Array(buf);
  if (u8[0] === 0x50 && u8[1] === 0x4b) return { docx: true }; // really a .docx
  if (u8[0] === 0xd0 && u8[1] === 0xcf && u8[2] === 0x11 && u8[3] === 0xe0) return { html: doc97ToHtml(buf), kind: 'Word 97–2003' };
  const head = new TextDecoder('latin1').decode(u8.subarray(0, 2000));
  if (/^\s*\{\\rtf/.test(head)) return { html: rtfToHtml(new TextDecoder('latin1').decode(u8)), kind: 'RTF' };
  if (/<html|<!doctype html|<body|MIME-Version:/i.test(head)) {
    const cs = /charset=["']?([\w-]+)/i.exec(head);
    let txt;
    try { txt = new TextDecoder(cs ? cs[1] : 'utf-8').decode(u8); } catch { txt = new TextDecoder('utf-8').decode(u8); }
    return { html: htmlDocToHtml(txt), kind: 'web page' };
  }
  throw new Error('This .doc file is in a format that can\'t be read. Open it in Word or LibreOffice and save it as .docx.');
}
