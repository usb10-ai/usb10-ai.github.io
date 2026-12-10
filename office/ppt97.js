/* ===================== Legacy PowerPoint 97–2003 (.ppt) reader =====================
 * Reads slides from a binary .ppt (OLE compound file, "PowerPoint Document"
 * record stream): each shape's position, its text (placeholder or text box)
 * and pictures (PNG / JPEG / bitmap), with text sizes, bold / italic /
 * underline, colours, alignment and bullet levels. The result is rebuilt as
 * a .pptx deck (from blank.pptx) that the PowerPoint editor opens.
 * Backgrounds, master designs, charts, WMF/EMF drawings and animations are
 * not converted.
 */
'use strict';

const RT = {
  Document: 0x03e8, DocumentAtom: 0x03e9, Slide: 0x03ee, SlideAtom: 0x03ef, SlidePersistAtom: 0x03f3, MainMaster: 0x03f8,
  PPDrawingGroup: 0x040b, PPDrawing: 0x040c, OEPlaceholderAtom: 0x0bc3, OutlineTextRefAtom: 0x0f9e, TextHeaderAtom: 0x0f9f,
  TextCharsAtom: 0x0fa0, TextBytesAtom: 0x0fa8, SlideListWithText: 0x0ff0, UserEditAtom: 0x0ff5, CurrentUserAtom: 0x0ff6,
  PersistDirectoryAtom: 0x1772,
  DggContainer: 0xf000, BStoreContainer: 0xf001, DgContainer: 0xf002, SpgrContainer: 0xf003, SpContainer: 0xf004,
  FBSE: 0xf007, FSPGR: 0xf009, FSP: 0xf00a, FOPT: 0xf00b, ClientTextbox: 0xf00d, ChildAnchor: 0xf00f, ClientAnchor: 0xf010, ClientData: 0xf011,
};

/* iterate records in [start, end) */
function* pptRecords(dv, start, end) {
  let p = start;
  while (p + 8 <= end) {
    const verInst = dv.getUint16(p, true), type = dv.getUint16(p + 2, true), len = dv.getUint32(p + 4, true);
    const rec = { ver: verInst & 0xf, inst: verInst >> 4, type, len, start: p, body: p + 8, end: Math.min(p + 8 + len, end) };
    yield rec;
    p = rec.end;
    if (len === 0 && rec.ver !== 0xf && p === rec.body) continue;
  }
}
function pptFind(dv, rec, type) { for (const r of pptRecords(dv, rec.body, rec.end)) if (r.type === type) return r; return null; }

function readPpt97(buf) {
  const cfb = readCfb(buf);
  const doc = cfb.stream('PowerPoint Document');
  if (!doc) throw new Error('This file is not a PowerPoint presentation');
  const dv = new DataView(doc.buffer, doc.byteOffset, doc.byteLength);
  const cu = cfb.stream('Current User');
  const pics = cfb.stream('Pictures');
  const recAt = (off) => {
    const verInst = dv.getUint16(off, true);
    const len = dv.getUint32(off + 4, true);
    return { ver: verInst & 0xf, inst: verInst >> 4, type: dv.getUint16(off + 2, true), len, start: off, body: off + 8, end: Math.min(off + 8 + len, doc.length) };
  };

  /* ---- persist directory: object id → stream offset ---- */
  let editOff = null;
  if (cu && cu.length >= 20) editOff = new DataView(cu.buffer, cu.byteOffset, cu.byteLength).getUint32(16, true);
  if (editOff == null || editOff + 8 > doc.length || recAt(editOff).type !== RT.UserEditAtom) {
    // fall back to the last UserEditAtom in the stream
    editOff = null;
    for (const r of pptRecords(dv, 0, doc.length)) if (r.type === RT.UserEditAtom) editOff = r.start;
  }
  if (editOff == null) throw new Error('This PowerPoint file is damaged or from a version before PowerPoint 97');
  const edits = [];
  for (let off = editOff, g = 0; off && g < 1000; g++) {
    const r = recAt(off);
    if (r.type !== RT.UserEditAtom) break;
    edits.push({ docRef: dv.getUint32(r.body + 16, true), dirOff: dv.getUint32(r.body + 12, true) });
    const last = dv.getUint32(r.body + 8, true);
    if (last >= off) break;
    off = last;
  }
  const persist = {};
  for (const e of edits.reverse()) {
    const d = recAt(e.dirOff);
    if (d.type !== RT.PersistDirectoryAtom) continue;
    let p = d.body;
    while (p + 4 <= d.end) {
      const v = dv.getUint32(p, true); p += 4;
      const id = v & 0xfffff, n = v >>> 20;
      for (let i = 0; i < n && p + 4 <= d.end; i++, p += 4) persist[id + i] = dv.getUint32(p, true);
    }
  }
  const docRef = edits.length ? edits[edits.length - 1].docRef : 1;
  const docRec = recAt(persist[docRef] ?? 0);
  if (docRec.type !== RT.Document) throw new Error('Could not find the slides in this PowerPoint file');

  /* ---- slide size ---- */
  const da = pptFind(dv, docRec, RT.DocumentAtom);
  const size = da ? { w: dv.getInt32(da.body, true), h: dv.getInt32(da.body + 4, true) } : { w: 5760, h: 4320 };

  /* ---- pictures (BLIP store) ---- */
  const blips = [];
  const dg = pptFind(dv, docRec, RT.PPDrawingGroup);
  const dgg = dg && pptFind(dv, dg, RT.DggContainer);
  const bstore = dgg && pptFind(dv, dgg, RT.BStoreContainer);
  if (bstore) for (const r of pptRecords(dv, bstore.body, bstore.end)) {
    if (r.type !== RT.FBSE) { blips.push(null); continue; }
    const size2 = dv.getUint32(r.body + 20, true), fo = dv.getUint32(r.body + 28, true);
    let blip = null;
    if (pics && fo < pics.length) blip = parseBlip(pics, fo);
    else if (r.len > 36 && size2) blip = parseBlip(doc, r.body + 36);
    blips.push(blip);
  }

  /* ---- placeholder text from the outline (SlideListWithText) ---- */
  const slideText = {}; // persistId → [{type, text}]
  const order = [];
  for (const r of pptRecords(dv, docRec.body, docRec.end)) {
    if (r.type !== RT.SlideListWithText || r.inst !== 0) continue;
    let cur = null, hdr = null;
    for (const a of pptRecords(dv, r.body, r.end)) {
      if (a.type === RT.SlidePersistAtom) { cur = dv.getUint32(a.body, true); order.push(cur); slideText[cur] = []; }
      else if (a.type === RT.TextHeaderAtom) hdr = dv.getUint32(a.body, true);
      else if (cur != null && (a.type === RT.TextCharsAtom || a.type === RT.TextBytesAtom)) slideText[cur].push({ type: hdr, text: pptText(doc, a), style: nextStyle(dv, r, a) });
    }
  }

  /* ---- slides ---- */
  const slides = [];
  for (const pid of order) {
    const off = persist[pid];
    if (off == null) continue;
    const sr = recAt(off);
    if (sr.type !== RT.Slide) continue;
    const shapes = [];
    const drawing = pptFind(dv, sr, RT.PPDrawing);
    const dgc = drawing && pptFind(dv, drawing, RT.DgContainer);
    const root = dgc && pptFind(dv, dgc, RT.SpgrContainer);
    if (root) collectShapes(dv, doc, root, null, shapes, slideText[pid] || [], blips);
    // outline text with no shape on the slide (placeholders that inherit their position)
    const used = new Set(shapes.filter((s) => s.outlineIdx != null).map((s) => s.outlineIdx));
    (slideText[pid] || []).forEach((t, i) => { if (!used.has(i)) shapes.push({ text: t.text, textType: t.type, style: t.style }); });
    slides.push({ shapes });
  }
  if (!slides.length) throw new Error('No slides were found in this PowerPoint file');
  return { size, slides };
}

/* StyleTextPropAtom: paragraph runs (bullets, alignment, level) + character runs (size, bold, colour…) */
function pptStyles(dv, rec, textLen) {
  let p = rec.body;
  const end = rec.end;
  const u16 = () => { const v = dv.getUint16(p, true); p += 2; return v; };
  const u32 = () => { const v = dv.getUint32(p, true); p += 4; return v; };
  const paras = [], chars = [];
  try {
    for (let covered = 0; covered < textLen && p < end;) {
      const count = u32(), level = u16(), m = u32();
      const pf = { count, level };
      if (m & 0xf) { const f = u16(); pf.bullet = !!(f & 1); }
      if (m & 0x80) u16();
      if (m & 0x10) u16();
      if (m & 0x40) u16();
      if (m & 0x20) u32();
      if (m & 0x800) pf.align = u16();
      if (m & 0x1000) u16();
      if (m & 0x2000) u16();
      if (m & 0x4000) u16();
      if (m & 0x100) u16();
      if (m & 0x400) u16();
      if (m & 0x8000) u16();
      if (m & 0x100000) { const n = u16(); p += n * 4; }
      if (m & 0x10000) u16();
      if (m & 0xe0000) u16();
      if (m & 0x200000) u16();
      paras.push(pf); covered += count;
    }
    for (let covered = 0; covered < textLen && p < end;) {
      const count = u32(), m = u32();
      const cf = { count };
      if (m & 0xffff) { const st = u16(); cf.b = !!(st & 1); cf.i = !!(st & 2); cf.u = !!(st & 4); }
      if (m & 0x10000) u16();
      if (m & 0x200000) u16();
      if (m & 0x400000) u16();
      if (m & 0x800000) u16();
      if (m & 0x20000) cf.size = u16();
      if (m & 0x40000) { const r = dv.getUint8(p), g = dv.getUint8(p + 1), b = dv.getUint8(p + 2), idx = dv.getUint8(p + 3); p += 4; if (idx === 0xfe) cf.color = [r, g, b]; }
      if (m & 0x80000) u16();
      if (m & 0x100000) u32();
      if (m & 0x1000000) u16();
      if (m & 0x2000000) u16();
      if (m & 0x4000000) u32();
      chars.push(cf); covered += count;
    }
  } catch { /* truncated or unusual style data: keep what was read */ }
  return { paras, chars };
}
function nextStyle(dv, container, textRec) {
  // the StyleTextPropAtom (0x0FA1) follows its text atom
  let seen = false;
  for (const r of pptRecords(dv, container.body, container.end)) {
    if (r.start === textRec.start) { seen = true; continue; }
    if (!seen) continue;
    if (r.type === 0x0fa1) return pptStyles(dv, r, (textRec.type === RT.TextCharsAtom ? textRec.len / 2 : textRec.len) + 1);
    if (r.type === RT.TextHeaderAtom || r.type === RT.TextCharsAtom || r.type === RT.TextBytesAtom || r.type === RT.SlidePersistAtom) return null;
  }
  return null;
}

function pptText(u8, rec) {
  const bytes = u8.subarray(rec.body, rec.end);
  const s = rec.type === RT.TextCharsAtom ? new TextDecoder('utf-16le').decode(bytes) : new TextDecoder('windows-1252').decode(bytes);
  return s.replace(/\x0b/g, '\n').replace(/[\x00-\x08\x0e-\x1f]/g, '');
}

function parseBlip(u8, off) {
  if (off + 8 > u8.length) return null;
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const inst = dv.getUint16(off, true) >> 4, type = dv.getUint16(off + 2, true), len = dv.getUint32(off + 4, true);
  const twoUids = { 0x46b: 1, 0x6e3: 1, 0x6e1: 1, 0x7a9: 1, 0x6e5: 1 }[inst] ? 16 : 0;
  const start = off + 8 + 16 + twoUids + 1, end = Math.min(off + 8 + len, u8.length);
  if (start >= end) return null;
  const data = u8.slice(start, end);
  if (type === 0xf01e) return { mime: 'image/png', ext: 'png', data };
  if (type === 0xf01d || type === 0xf02a) return { mime: 'image/jpeg', ext: 'jpg', data };
  if (type === 0xf01f) { // DIB → BMP file
    const bmp = new Uint8Array(14 + data.length);
    const v = new DataView(bmp.buffer);
    bmp[0] = 0x42; bmp[1] = 0x4d; v.setUint32(2, bmp.length, true);
    const hdrSize = new DataView(data.buffer).getUint32(0, true), bits = new DataView(data.buffer).getUint16(14, true), clrUsed = new DataView(data.buffer).getUint32(32, true);
    const palette = bits <= 8 ? (clrUsed || 1 << bits) * 4 : 0;
    v.setUint32(10, 14 + hdrSize + palette, true);
    bmp.set(data, 14);
    return { mime: 'image/bmp', ext: 'bmp', data: bmp };
  }
  return null; // EMF / WMF / PICT can't be shown in a browser
}

function collectShapes(dv, u8, group, xform, out, outline, blips) {
  let first = true;
  for (const r of pptRecords(dv, group.body, group.end)) {
    if (r.type === RT.SpgrContainer) {
      // nested group: its first SpContainer holds the group's own anchor and child coordinate space
      const head = pptFind(dv, r, RT.SpContainer);
      const fspgr = head && pptFind(dv, head, RT.FSPGR);
      const anc = head && (anchorOf(dv, head, RT.ClientAnchor) || anchorOf(dv, head, RT.ChildAnchor));
      let child = xform;
      if (fspgr && anc) {
        const g = { x: dv.getInt32(fspgr.body, true), y: dv.getInt32(fspgr.body + 4, true) };
        g.w = dv.getInt32(fspgr.body + 8, true) - g.x; g.h = dv.getInt32(fspgr.body + 12, true) - g.y;
        const a = xform ? xform(anc) : anc;
        child = (c) => ({ x: a.x + (c.x - g.x) * (a.w / (g.w || 1)), y: a.y + (c.y - g.y) * (a.h / (g.h || 1)), w: c.w * (a.w / (g.w || 1)), h: c.h * (a.h / (g.h || 1)) });
      }
      collectShapes(dv, u8, r, child, out, outline, blips);
      continue;
    }
    if (r.type !== RT.SpContainer) continue;
    const fsp = pptFind(dv, r, RT.FSP);
    if (first) { first = false; if (fsp && dv.getUint32(fsp.body + 4, true) & 0x5) continue; } // group / patriarch header shape
    if (!fsp) continue;
    const flags = dv.getUint32(fsp.body + 4, true);
    if (flags & 0x8) continue; // deleted
    const shape = { kind: fsp.inst };
    let anc = anchorOf(dv, r, RT.ClientAnchor) || anchorOf(dv, r, RT.ChildAnchor);
    if (anc && xform) anc = xform(anc);
    shape.rect = anc;
    // properties: picture, fill
    const opt = pptFind(dv, r, RT.FOPT);
    if (opt) {
      const n = opt.inst;
      let filled = null;
      for (let i = 0; i < n; i++) {
        const p = opt.body + i * 6;
        if (p + 6 > opt.end) break;
        const id = dv.getUint16(p, true) & 0x3fff, val = dv.getUint32(p + 2, true);
        if (id === 0x0104 && val > 0) shape.pic = blips[val - 1] || null;
        else if (id === 0x0181) shape.fill = val & 0x18000000 ? null : [val & 0xff, (val >> 8) & 0xff, (val >> 16) & 0xff];
        else if (id === 0x01bf) { if (val & 0x00100000) filled = !!(val & 0x10); }
      }
      if (filled === false) shape.fill = null;
      if (filled !== true && shape.kind === 202) shape.fill = null; // text boxes have no fill unless asked
    }
    // placeholder?
    const cd = pptFind(dv, r, RT.ClientData);
    const ph = cd && pptFind(dv, cd, RT.OEPlaceholderAtom);
    if (ph) shape.placeholder = u8[ph.body + 4];
    // text
    const tb = pptFind(dv, r, RT.ClientTextbox);
    if (tb) {
      let type = null;
      for (const a of pptRecords(dv, tb.body, tb.end)) {
        if (a.type === RT.TextHeaderAtom) type = dv.getUint32(a.body, true);
        else if (a.type === RT.TextCharsAtom || a.type === RT.TextBytesAtom) { shape.text = pptText(u8, a); shape.textType = type; shape.style = nextStyle(dv, tb, a); }
        else if (a.type === RT.OutlineTextRefAtom) {
          const idx = dv.getInt32(a.body, true);
          if (outline[idx]) { shape.text = outline[idx].text; shape.textType = outline[idx].type; shape.outlineIdx = idx; shape.style = outline[idx].style; }
        }
      }
    }
    if (shape.pic || shape.text != null || (shape.fill && shape.rect)) out.push(shape);
  }
}
function anchorOf(dv, sp, type) {
  const a = pptFind(dv, sp, type);
  if (!a) return null;
  if (a.len === 8) { // SmallRectStruct: top, left, right, bottom (int16)
    const t = dv.getInt16(a.body, true), l = dv.getInt16(a.body + 2, true), rr = dv.getInt16(a.body + 4, true), b = dv.getInt16(a.body + 6, true);
    return { x: l, y: t, w: rr - l, h: b - t };
  }
  if (a.len >= 16) {
    if (type === RT.ChildAnchor) { const l = dv.getInt32(a.body, true), t = dv.getInt32(a.body + 4, true); return { x: l, y: t, w: dv.getInt32(a.body + 8, true) - l, h: dv.getInt32(a.body + 12, true) - t }; }
    const t = dv.getInt32(a.body, true), l = dv.getInt32(a.body + 4, true);
    return { x: l, y: t, w: dv.getInt32(a.body + 8, true) - l, h: dv.getInt32(a.body + 12, true) - t };
  }
  return null;
}

/* ---- build a .pptx from the parsed slides ---- */
async function ppt97ToPptx(buf) {
  const src = readPpt97(buf);
  const base = await (await fetch('blank.pptx')).arrayBuffer();
  const px = new PptxDoc();
  await px.load(base);
  const EMU = 914400 / 576; // master units are 1/576 inch
  const W = Math.round(src.size.w * EMU), H = Math.round(src.size.h * EMU);
  const sz = px.pres.getElementsByTagNameNS(P_NS, 'sldSz')[0];
  sz.setAttribute('cx', W); sz.setAttribute('cy', H); sz.removeAttribute('type');
  px.cx = W; px.cy = H; px.touch('ppt/presentation.xml');
  const blank = px.layouts.find((l) => /^blank$/i.test(l.name)) || px.layouts[px.layouts.length - 1];
  const first = px.slides.length;
  const isTitle = (t) => t === 0 || t === 6;
  const isBody = (t) => t === 1 || t === 5 || t === 7 || t === 8;
  for (const s of src.slides) {
    const slide = await px.addSlideFromLayout(blank.path, px.slides.length);
    const doc = slide.doc;
    const tree = X.path(doc.documentElement, 'cSld', 'spTree');
    let id = 2;
    const hasTitle = s.shapes.some((sh) => sh.text && isTitle(sh.textType));
    for (const sh of s.shapes) {
      let r = sh.rect && sh.rect.w > 0 && sh.rect.h > 0 ? { x: sh.rect.x * EMU, y: sh.rect.y * EMU, w: sh.rect.w * EMU, h: sh.rect.h * EMU } : null;
      if (!r) { // inherited placeholder position: use standard title / body areas
        r = isTitle(sh.textType) ? { x: W * 0.06, y: H * 0.05, w: W * 0.88, h: H * 0.17 }
          : { x: W * 0.06, y: hasTitle ? H * 0.25 : H * 0.08, w: W * 0.88, h: H * 0.66 };
      }
      const xf = `<a:xfrm><a:off x="${Math.round(r.x)}" y="${Math.round(r.y)}"/><a:ext cx="${Math.max(1, Math.round(r.w))}" cy="${Math.max(1, Math.round(r.h))}"/></a:xfrm>`;
      if (sh.pic) {
        const media = px.freeName('ppt/media', 'image', sh.pic.ext);
        px.zip.file(media, sh.pic.data);
        px.ensureDefaultCT(sh.pic.ext, sh.pic.mime);
        const rid = px.addRel(slide.rels, REL.image, media);
        tree.appendChild(X.frag(doc, `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Picture ${id}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xf}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`)[0]);
        id++;
        continue;
      }
      const text = (sh.text || '').replace(/\r$/, '');
      // placeholder kind wins over the text type (0x0D title, 0x0F centre title, 0x0E body, 0x10 subtitle, 0x13 object)
      const phType = { 0x0d: 0, 0x0f: 6, 0x0e: 1, 0x10: 5, 0x13: 1 }[sh.placeholder];
      if (phType !== undefined) sh.textType = phType;
      const title = isTitle(sh.textType), body = isBody(sh.textType);
      const defSz = title ? (sh.textType === 6 ? 40 : 36) : body ? 28 : 18;
      const fill = sh.fill ? `<a:solidFill><a:srgbClr val="${sh.fill.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}"/></a:solidFill>` : '<a:noFill/>';
      const geom = sh.kind === 3 ? 'ellipse' : sh.kind === 2 ? 'roundRect' : 'rect';
      const st = sh.style || { paras: [], chars: [] };
      // walk the text with the paragraph / character runs (counts include the paragraph marks)
      let pi = 0, pLeft = st.paras[0] ? st.paras[0].count : Infinity;
      let ci = 0, cLeft = st.chars[0] ? st.chars[0].count : Infinity;
      const paras = [];
      let cur = { pf: st.paras[0] || {}, runs: [] };
      const pushChar = (ch) => {
        const cf = st.chars[ci] || {};
        const last = cur.runs[cur.runs.length - 1];
        if (last && last.cf === cf && ch !== '\n') last.text += ch; else cur.runs.push({ cf, text: ch });
        if (--cLeft <= 0 && ci < st.chars.length - 1) { ci++; cLeft = st.chars[ci].count; }
      };
      for (const ch of text + '\r') {
        if (ch === '\r') {
          paras.push(cur);
          if (--cLeft <= 0 && ci < st.chars.length - 1) { ci++; cLeft = st.chars[ci].count; }
          // advance paragraph runs by this paragraph's length (+1 for the mark)
          let len = cur.runs.reduce((n, r) => n + r.text.length, 0) + 1;
          while (len > 0) { const take = Math.min(len, pLeft); len -= take; pLeft -= take; if (pLeft <= 0 && pi < st.paras.length - 1) { pi++; pLeft = st.paras[pi].count; } else if (pLeft <= 0) break; }
          cur = { pf: st.paras[pi] || {}, runs: [] };
          continue;
        }
        pushChar(ch);
      }
      if (paras.length > 1 && !paras[paras.length - 1].runs.length && text.endsWith('\r')) paras.pop();
      const parasXml = paras.map((pg) => {
        const pf = pg.pf;
        const bulleted = pf.bullet !== undefined ? pf.bullet : body && sh.textType !== 5;
        const lvl = Math.min(pf.level || 0, 4);
        const algn = pf.align === 1 ? 'ctr' : pf.align === 2 ? 'r' : pf.align === 3 ? 'just' : (title || sh.textType === 5 || sh.textType === 6) && pf.align === undefined ? 'ctr' : null;
        const pPr = bulleted && pg.runs.length
          ? `<a:pPr marL="${342900 + lvl * 457200}" indent="-342900"${lvl ? ` lvl="${lvl}"` : ''}${algn ? ` algn="${algn}"` : ''}><a:buFont typeface="Arial"/><a:buChar char="${lvl % 2 ? '–' : '•'}"/></a:pPr>`
          : `<a:pPr${lvl ? ` lvl="${lvl}"` : ''}${algn ? ` algn="${algn}"` : ''}><a:buNone/></a:pPr>`;
        const runXml = pg.runs.map((r) => {
          const cf = r.cf;
          const szPt = cf.size || (body && lvl ? Math.max(defSz - lvl * 4, 14) : defSz);
          const attrs = ` lang="en-US" sz="${Math.round(szPt * 100)}"${cf.b ? ' b="1"' : ''}${cf.i ? ' i="1"' : ''}${cf.u ? ' u="sng"' : ''} dirty="0"`;
          const color = cf.color ? `<a:solidFill><a:srgbClr val="${cf.color.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}"/></a:solidFill>` : '';
          return r.text.split('\n').map((part, i) => (i ? `<a:br><a:rPr${attrs}/></a:br>` : '') + (part ? `<a:r><a:rPr${attrs}>${color}</a:rPr><a:t>${escXml(part)}</a:t></a:r>` : '')).join('');
        }).join('');
        const endSz = Math.round(((st.chars[0] && st.chars[0].size) || defSz) * 100);
        return `<a:p>${pPr}${runXml}<a:endParaRPr lang="en-US" sz="${endSz}" dirty="0"/></a:p>`;
      }).join('');
      tree.appendChild(X.frag(doc, `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${title ? 'Title' : 'TextBox'} ${id}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>${xf}<a:prstGeom prst="${geom}"><a:avLst/></a:prstGeom>${fill}</p:spPr><p:txBody><a:bodyPr wrap="square" rtlCol="0" anchor="${title ? 'ctr' : 't'}"><a:normAutofit/></a:bodyPr><a:lstStyle/>${parasXml}</p:txBody></p:sp>`)[0]);
      id++;
    }
    px.touch(slide.path);
  }
  for (let i = first - 1; i >= 0; i--) px.deleteSlide(i); // the template's own sample slide
  return { blob: await px.save(), count: src.slides.length };
}
