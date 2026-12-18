"""Extract GATE CE questions from the official PDFs as typed HTML.

Each question table row: label column (Q.n, (A)..(D)) + content column.
Text is taken from the PDF text layer (exact wording); sub/superscripts are
detected from span size and baseline; diagrams are cropped as figures;
simple ruled data tables are rebuilt as HTML tables.
Output: <out>/<paper>.json  {qno: {"q": html, "opts": [html]*4 | None, "figs": [...], "flags": [...]}}
"""
import pymupdf, re, sys, json, os, unicodedata, html, collections

PAPERS = {  # paper id -> (pdf, page range or None)
    "2022_CE1": ("2022.pdf", "CE-1"), "2022_CE2": ("2022.pdf", "CE-2"),
    "2023_CE1": ("2023_CE1.pdf", None), "2023_CE2": ("2023_CE2.pdf", None),
    "2024_CE1": ("2024_CE1.pdf", None), "2024_CE2": ("2024_CE2.pdf", None),
    "2025_CE1": ("2025_CE1.pdf", None), "2025_CE2": ("2025_CE2.pdf", None),
    "2026_CE1": ("2026_CE1.pdf", None), "2026_CE2": ("2026_CE2.pdf", None),
}
LABEL_RE = re.compile(r"^Q\.?\s*(\d+)\.?$")
OPT_RE = re.compile(r"^\(([A-D])\)$")
HEAD_RE = re.compile(r"(Q\.\s*\d+\s*[–-]\s*Q\.\s*\d+|Carry (ONE|TWO) marks?|^General Aptitude|^Civil Engineering|END OF THE QUESTION PAPER)", re.I)
ZOOM = 3


def fixchar(c):
    o = ord(c)
    if 0x0B00 <= o <= 0x0BFF:            # 2022 papers: sub/superscript glyphs mapped into the Oriya block
        return chr(o - 0xB04)
    if 0x1D400 <= o <= 0x1D7FF:           # mathematical alphanumerics -> plain letter
        return unicodedata.normalize("NFKC", c)
    return {"\uf0b4": "×", "\uf02d": "−", "\uf0b0": "°", "\uf0a3": "≤", "\uf0b3": "≥", "\uf06d": "μ", "\uf071": "θ", "\uf061": "α",
            "\uf062": "β", "\uf067": "γ", "\uf073": "σ", "\uf074": "τ", "\uf066": "φ", "\uf072": "ρ", "\uf070": "π", "\uf044": "Δ",
            "\uf065": "ε", "\uf06c": "λ", "\uf077": "ω", "\uf0ae": "→", "\uf0bb": "≈", "\uf0b1": "±", "\uf0d6": "√", "\uf0a5": "∞",
            "\uf0b9": "≠", "\uf0e5": "∑", "\uf0f2": "∫", "\uf0b6": "∂", "\uf0d7": "·", "\uf0bc": "…", "\u2212": "−", "\uf0b7": "•", "\uf0a7": "▪", "\uf0d8": "➢", "\uf0e0": "→", "˂": "<", "ʹ": "′", "ˊ": "′", "˚": "°", "\u030a": "°", "₋": "−", "⦁": "·", "ℎ": "h"}.get(c) or symbol_font(c)


_SYM = dict(zip("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", "αβχδεφγηιϕκλμνοπθρστυϖωξψζΑΒΧΔΕΦΓΗΙϑΚΛΜΝΟΠΘΡΣΤΥςΩΞΨΖ"))
_SYM.update({"\xa2": "′", "\xb2": "″", "\xa3": "≤", "\xb3": "≥", "\xb4": "×", "\xb8": "÷", "\xa5": "∞", "\xb1": "±", "\xb0": "°",
             "\xae": "→", "\xac": "←", "\xad": "↑", "\xaf": "↓", "\xb6": "∂", "\xd6": "√", "\xb9": "≠", "\xba": "≡", "\xbb": "≈", "\xce": "∈",
             "\xc6": "∅", "\x2d": "−", "\x2a": "∗", "\xd7": "·", "\xe5": "∑", "\xf2": "∫", "\xd0": "∠", "\xbc": "…", "\xc5": "⊕", "\xc7": "∩", "\xc8": "∪", "\xcc": "⊂", "\xc9": "⊃", "\xcd": "⊆", "\xca": "⊇", "\xcb": "⊄", "\xcf": "∉", "\xc4": "⊗", "\xd1": "∇", "\xd9": "∧", "\xda": "∨", "\xa7": "▪", "\xb7": "•"})


def symbol_font(c):
    o = ord(c)
    if 0xF020 <= o <= 0xF0FF:
        b = chr(o - 0xF000)
        return _SYM.get(b, b if b.isascii() else c)
    return c


def is_math_italic(c):
    o = ord(c)
    return c == "ℎ" or 0x1D400 <= o <= 0x1D7FF and "ITALIC" in unicodedata.name(c, "")


def hrules(page):
    """y positions of full-width table rules (union coverage of x 75..520)."""
    segs = collections.defaultdict(list)
    for dr in page.get_drawings():
        for it in dr["items"]:
            if it[0] == "l":
                a, b = it[1], it[2]
                if abs(a.y - b.y) < 1.2: segs[round((a.y + b.y) / 2)].append((min(a.x, b.x), max(a.x, b.x)))
            elif it[0] == "re":
                r = it[1]
                if r.height < 2.5: segs[round((r.y0 + r.y1) / 2)].append((r.x0, r.x1))
    ys, ys2 = [], []
    for y, ss in segs.items():
        ss.sort(); merged = []
        for x0, x1 in ss:
            if merged and x0 <= merged[-1][1] + 3: merged[-1][1] = max(merged[-1][1], x1)
            else: merged.append([x0, x1])
        # a question-table rule starts at the left edge of the label column and runs to the right edge
        if any(a <= 78 and b >= 515 for a, b in merged): ys.append(y)
        elif any(a <= 118 and b >= 510 and b - a > 390 for a, b in merged): ys2.append(y)
    if not ys and len(ys2) >= 4: ys = ys2   # rules drawn over the content column only
    ys.sort(); out = []
    for y in ys:
        if not out or y - out[-1] > 2: out.append(y)
    return out


_REP = {}
def repeated_dims(doc):
    if id(doc) not in _REP:
        c = collections.Counter()
        for pg in doc:
            c.update(set((im[2], im[3]) for im in pg.get_images(full=True)))
        _REP[id(doc)] = {k for k, v in c.items() if v >= max(3, doc.page_count // 2)}
    return _REP[id(doc)]


def watermark_names(doc, page):
    names = []; rep = repeated_dims(doc)
    for img in page.get_images(full=True):
        xref, name = img[0], img[7]
        try: rects = page.get_image_rects(xref)
        except Exception: rects = []
        for r in rects:
            if (r.width * r.height > 0.15 * page.rect.width * page.rect.height and (img[2], img[3]) in rep) or (r.y1 < 85) or (r.y0 > 770):
                names.append(name)
    return set(names)


def strip_watermark(doc, page):
    names = watermark_names(doc, page)
    if not names: return
    for xref in page.get_contents():
        s = doc.xref_stream(xref)
        new = s
        for n in names:
            new = re.sub(rb"/" + re.escape(n.encode()) + rb"\s+Do", b"", new)
        if new != s: doc.update_stream(xref, new)


def spans_of(page):
    out = []
    for b in page.get_text("rawdict")["blocks"]:
        if b["type"] != 0: continue
        for l in b["lines"]:
            if abs(l["dir"][1]) > 0.1: continue        # rotated text (axis titles) stays in figures
            for s in l["spans"]:
                chars = [ch for ch in s["chars"]]
                if not chars: continue
                text = "".join(ch["c"] for ch in chars)
                if not text.strip(): continue
                if s["bbox"][3] < 62 or s["bbox"][1] > 776: continue
                if s["bbox"][0] < 100 and HEAD_RE.search(text) and not LABEL_RE.match(text.strip().replace(" ", "")): continue
                m = re.match(r"^(\s*Q\.\s*\d+\s+)(\S.*)$", text)
                if m and s["bbox"][0] < 100:   # label run merged with the first line of the question
                    k = len(m.group(1)); c1, c2 = chars[:k], chars[k:]
                    for cc in (c1, c2):
                        bb = pymupdf.Rect(cc[0]["bbox"]) | pymupdf.Rect(cc[-1]["bbox"])
                        bb.y0, bb.y1 = s["bbox"][1], s["bbox"][3]
                        out.append(dict(text="".join(ch["c"] for ch in cc), bbox=bb, size=s["size"], font=s["font"], flags=s["flags"], base=s["origin"][1], chars=cc))
                    continue
                # split at runs of 3+ spaces (room left for a drawn fill-in blank)
                groups, cur, sp = [], [], 0
                for ch in chars:
                    if ch["c"] == " ":
                        sp += 1; cur.append(ch); continue
                    if sp >= 3 and cur[:len(cur) - sp]:
                        groups.append(cur[:len(cur) - sp]); cur = []
                    sp = 0; cur.append(ch)
                if cur: groups.append(cur)
                if len(groups) > 1:
                    for cc in groups:
                        bb = pymupdf.Rect(cc[0]["bbox"]) | pymupdf.Rect(cc[-1]["bbox"])
                        bb.y0, bb.y1 = s["bbox"][1], s["bbox"][3]
                        out.append(dict(text="".join(ch["c"] for ch in cc), bbox=bb, size=s["size"], font=s["font"], flags=s["flags"], base=s["origin"][1], chars=cc))
                    continue
                out.append(dict(text=text, bbox=pymupdf.Rect(s["bbox"]), size=s["size"], font=s["font"], flags=s["flags"],
                                base=s["origin"][1], chars=chars))
    return out


def drawings_in(page, rect, rules):
    """Non-rule vector drawings inside rect (the content cell)."""
    out = []
    for dr in page.get_drawings():
        r = dr["rect"]
        if not rect.intersects(r): continue
        if r.height < 2.5 and r.width > 400 and r.x0 < 78: continue  # question-table rule
        if r.height < 2.5 and r.width > 390 and r.x0 < 118 and r.x1 > 508: continue  # rule over the content column
        if r.width < 2.5 and 510 <= r.x0 <= 519.5 and r.height > 0.5 * rect.height: continue  # right border of a cell
        if (dr.get("fill_opacity") or 1) < 0.8 and not dr.get("color"): continue  # translucent watermark
        if r.width < 2.5 and (abs(r.x0 - 114.5) < 3 or abs(r.x0 - 72.5) < 3 or abs(r.x0 - 523) < 3 or abs(r.x0 - 126) < 3 or abs(r.x0 - 107.1) < 1.5): continue  # column borders
        if r.width > 440 and r.height > 0.9 * rect.height: continue  # cell box
        if dr.get("fill") and r.width > 400 and not dr.get("color"): continue  # shading of whole cell
        if dr.get("fill") and min(dr["fill"]) > 0.95 and not (dr.get("color") and min(dr["color"]) < 0.9): continue  # invisible white fill
        out.append(dr)
    return out


def cluster(rects, gap=14):
    rects = [pymupdf.Rect(r) for r in rects]
    changed = True
    while changed:
        changed = False
        out = []
        for r in rects:
            for i, o in enumerate(out):
                if (r + (-gap, -gap, gap, gap)).intersects(o):
                    out[i] = pymupdf.Rect(o) | r; changed = True; break
            else: out.append(pymupdf.Rect(r))
        rects = out
    return rects


def esc(t): return html.escape(t, quote=False)


def line_html(spans, body):
    """Turn spans of one visual line into HTML with <i>, <sub>, <sup>."""
    spans = sorted(spans, key=lambda s: s["bbox"].x0)
    mains = [s for s in spans if s["size"] >= 0.82 * body]
    base = collections.Counter(round(s["base"]) for s in (mains or spans)).most_common(1)[0][0]
    base = sorted(s["base"] for s in (mains or spans) if round(s["base"]) == base)[0]
    out = []; prev = None
    for s in spans:
        small = s["size"] < 0.82 * body
        mode = ""
        if small:
            mode = "sub" if s["base"] > base + 0.8 else ("sup" if s["base"] < base - 0.8 else "")
        elif s["base"] < base - 3.0: mode = "sup"
        elif s["base"] > base + 3.0: mode = "sub"
        txt = "".join(fixchar(c["c"]) for c in s["chars"])
        if prev is not None and s["bbox"].x0 - prev.x1 > 2.2 and out and not out[-1].endswith(" ") and not txt.startswith(" ") and not mode:
            out.append(" ")
        pieces = []; cur = ""; curit = None
        italic_font = bool(s["flags"] & 2) or "Italic" in s["font"] or "-It" in s["font"]
        for c in s["chars"]:
            ch = c["c"]; it = is_math_italic(ch) or (italic_font and ch.strip() != "")
            if curit is None: curit = it
            if it != curit and ch != " ":
                pieces.append((cur, curit)); cur = ""; curit = it
            cur += fixchar(ch)
        if cur: pieces.append((cur, curit))
        h = "".join(("<i>" + esc(p) + "</i>") if it and p.strip() else esc(p) for p, it in pieces)
        if s["flags"] & 16 or "Bold" in s["font"] or "-Bd" in s["font"]: h = "<b>" + h + "</b>"
        if mode: h = "<%s>%s</%s>" % (mode, h, mode)
        out.append(h); prev = s["bbox"]
    t = "".join(out)
    t = re.sub(r"</i><i>", "", t); t = re.sub(r"</b><b>", "", t)
    t = re.sub(r"</sub><sub>", "", t); t = re.sub(r"</sup><sup>", "", t)
    t = re.sub(r"(?:(?<=[\w)\]])|(?<=</i>)|(?<=</sub>)|(?<=</sup>))\s*([=+−×≤≥])\s*(?=[\w(\[−]|<i>|<b>|\\\()", lambda m: " " + m.group(1) + " ", t)
    t = re.sub(r"((?:<i>[^<]+</i>)|[A-Z]+)\u0305+", r'<span class="ov">\1</span>', t)
    t = t.replace("\u0305", "")
    t = re.sub(r"(?:<i>)?([A-Za-z])(?:</i>)?\s?\u20d7+", lambda m: "\\(\\vec{%s}\\)" % m.group(1), t)
    t = re.sub(r"(?:<i>)?([A-Za-z])(?:</i>)?\s?\u0302", lambda m: "\\(\\hat{%s}\\)" % {"i": "\\imath", "j": "\\jmath"}.get(m.group(1), m.group(1)), t)
    t = re.sub(r"<sup>\s*[o°]\s*</sup>\s*", "°", t)
    t = re.sub(r"(\d)\s+°", r"\1°", t)
    t = re.sub(r"√\s*(\d+(?:\.\d+)?)(?![\d.])", r"\\(\\sqrt{\1}\\)", t)
    t = re.sub(r"(_{4,})(?=[A-Za-z(<])(?!\([ivxa-h]+\)_)", r"\1 ", t)
    t = re.sub(r"([A-Za-z,;:])(_{4,})", r"\1 \2", t)
    return re.sub(r"\s+", " ", t).strip()


def group_lines(spans, body):
    """Group spans into visual lines; small (sub/sup) spans join the line they touch."""
    mains = sorted([s for s in spans if s["size"] >= 0.82 * body], key=lambda s: s["base"])
    lines = []
    for s in mains:
        for L in lines:
            if abs(L["base"] - s["base"]) < 3.2: L["sp"].append(s); break
        else: lines.append({"base": s["base"], "sp": [s]})
    for s in spans:
        if s["size"] >= 0.82 * body: continue
        best = min(lines, key=lambda L: abs((L["base"] - body * 0.35) - (s["bbox"].y0 + s["bbox"].y1) / 2), default=None)
        if best is None: lines.append({"base": s["base"], "sp": [s]})
        else: best["sp"].append(s)
    lines.sort(key=lambda L: L["base"])
    shortL = lambda L: all(len(s["text"].strip()) <= 3 for s in L["sp"])
    for L in list(lines):
        if not shortL(L) or len(lines) < 2: continue
        x0 = min(s["bbox"].x0 for s in L["sp"]); x1 = max(s["bbox"].x1 for s in L["sp"])
        cands = [M for M in lines if M is not L and not shortL(M) and abs(M["base"] - L["base"]) < 0.62 * body and
                 min(s["bbox"].x0 for s in M["sp"]) - 4 < x0 and x1 < max(s["bbox"].x1 for s in M["sp"]) + 12]
        if cands:
            M = min(cands, key=lambda M: abs(M["base"] - L["base"])); M["sp"].extend(L["sp"]); lines.remove(L)
    return lines


def grid_table(page, box, drs, spans):
    """If the drawings form a ruled grid, rebuild it as an HTML table; else None."""
    H, V = [], []
    for dr in drs:
        for it in dr["items"]:
            if it[0] == "l":
                a, b = it[1], it[2]
                if abs(a.y - b.y) < 1.2: H.append((a.y, min(a.x, b.x), max(a.x, b.x)))
                elif abs(a.x - b.x) < 1.2: V.append((a.x, min(a.y, b.y), max(a.y, b.y)))
                else: return None
            elif it[0] == "re":
                r = it[1]
                if r.height < 2.5: H.append(((r.y0 + r.y1) / 2, r.x0, r.x1))
                elif r.width < 2.5: V.append(((r.x0 + r.x1) / 2, r.y0, r.y1))
                elif dr.get("fill") and not dr.get("color"): continue  # cell shading
                else:
                    H += [(r.y0, r.x0, r.x1), (r.y1, r.x0, r.x1)]; V += [(r.x0, r.y0, r.y1), (r.x1, r.y0, r.y1)]
            else: return None
    if len(H) < 3 or len(V) < 2: return None
    ys = sorted(set(round(h[0]) for h in H)); ys = [y for i, y in enumerate(ys) if i == 0 or y - ys[i - 1] > 3]
    xs = sorted(set(round(v[0]) for v in V)); xs = [x for i, x in enumerate(xs) if i == 0 or x - xs[i - 1] > 3]
    if len(ys) < 3 or len(xs) < 2: return None
    nr, nc = len(ys) - 1, len(xs) - 1
    cells = [[[] for _ in range(nc)] for _ in range(nr)]
    for s in spans:
        cx, cy = (s["bbox"].x0 + s["bbox"].x1) / 2, (s["bbox"].y0 + s["bbox"].y1) / 2
        r = next((i for i in range(nr) if ys[i] - 1 <= cy <= ys[i + 1] + 1), None)
        c = next((j for j in range(nc) if xs[j] - 1 <= cx <= xs[j + 1] + 1), None)
        if r is None or c is None: return None
        cells[r][c].append(s)
    # vertical line present between columns j and j+1 in row i?
    def vline(x, y0, y1):
        return any(abs(v[0] - x) < 3 and v[1] <= y0 + 3 and v[2] >= y1 - 3 for v in V)
    body = max([s["size"] for s in spans] or [12])
    rows = []
    for i in range(nr):
        tds = []; j = 0
        while j < nc:
            span = 1
            while j + span < nc and not vline(xs[j + span], ys[i], ys[i + 1]): span += 1
            content = [s for k in range(j, j + span) for s in cells[i][k]]
            txt = ""
            for lh in (line_html(L["sp"], body) for L in group_lines(content, body)):
                txt += (" " if re.match(r"(?:<i>)?[a-z]", lh) and not re.match(r"(?:<i>)?(?:[ivx]+|[a-z])\s*[-–).:]", lh) and txt else "<br>" if txt else "") + lh
            tds.append('<td%s>%s</td>' % (' colspan="%d"' % span if span > 1 else "", txt))
            j += span
        parts = [re.sub(r"^<td>|</td>$", "", t).split("<br>") for t in tds]
        if len(tds) > 1 and not any("colspan" in t for t in tds) and len(set(map(len, parts))) == 1 \
                and len(parts[0]) > 1 and all(len(re.sub("<[^>]+>", "", x)) < 40 for pp in parts for x in pp):
            for k in range(len(parts[0])):
                rows.append("<tr>" + "".join("<td>%s</td>" % pp[k] for pp in parts) + "</tr>")
            continue
        rows.append("<tr>" + "".join(tds) + "</tr>")
    return '<table class="qt">' + "".join(rows) + "</table>"


def grow_by_ink(page, cell, figboxes, masks, z=2):
    """Vector content that get_drawings misses (clipped/odd paths): grow figure boxes to the ink connected
    to them, and add large ink blobs that no box covers. Text and tables are masked out first."""
    import numpy as np
    from scipy import ndimage
    pix = page.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=cell, colorspace=pymupdf.csGRAY)
    a = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width)
    ink = a < 190
    def px(r):
        return (max(0, int((r.x0 - cell.x0) * z) - 1), max(0, int((r.y0 - cell.y0) * z) - 1),
                min(pix.width, int((r.x1 - cell.x0) * z) + 2), min(pix.height, int((r.y1 - cell.y0) * z) + 2))
    for dr in page.get_drawings():   # table borders running the full height/width of the cell
        r = dr["rect"]
        if r.intersects(cell) and (r.width < 2.5 and r.height > 0.6 * cell.height or r.height < 2.5 and r.width > 0.8 * cell.width):
            masks = list(masks) + [r]
    for m in masks:
        x0, y0, x1, y1 = px(pymupdf.Rect(m)); ink[y0:y1, x0:x1] = False
    if not ink.any(): return figboxes
    lab, n = ndimage.label(ndimage.binary_dilation(ink, iterations=3))
    objs = ndimage.find_objects(lab)
    comps = [pymupdf.Rect(cell.x0 + sl[1].start / z, cell.y0 + sl[0].start / z, cell.x0 + sl[1].stop / z, cell.y0 + sl[0].stop / z) for sl in objs]
    out = [pymupdf.Rect(b) for b in figboxes]
    taken = set()
    for i, b in enumerate(out):
        for j, c in enumerate(comps):
            if c.intersects(b + (-1, -1, 1, 1)): out[i] = out[i] | c; taken.add(j)
    for j, c in enumerate(comps):
        if j not in taken and (c.width > 30 and c.height > 14 or c.height > 30 and c.width > 14): out.append(c)
    return cluster(out, 6) if out else out


def extract(doc, pages, paper, outdir):
    rows = []
    for pno in pages:
        page = doc[pno]
        ys = hrules(page)
        sp = spans_of(page)
        if len(ys) < 2:   # no ruled table (e.g. 2024 papers): rows start at each label
            labs = sorted(s["bbox"].y0 for s in sp if s["bbox"].x0 < 112 and s["bbox"].x1 < 128 and
                          (LABEL_RE.match(s["text"].strip().replace(" ", "")) or OPT_RE.match(s["text"].strip().replace(" ", ""))))
            top = min([s["bbox"].y0 for s in sp] or [70]) - 3
            ys = sorted(set([round(top)] + [round(y - 4) for y in labs] + [776]))
        for a, b in zip(ys, ys[1:]):
            if b - a < 6: continue
            rect = pymupdf.Rect(72, a, 523, b)
            inside = [s for s in sp if a - 1 <= (s["bbox"].y0 + s["bbox"].y1) / 2 <= b + 1 and s["bbox"].x1 > 70 and s["bbox"].x0 < 526]
            lab = [s for s in inside if s["bbox"].x0 < 112 and s["bbox"].x1 < 128]
            labtxt = " ".join(s["text"].strip() for s in sorted(lab, key=lambda s: s["bbox"].x0)).strip()
            content = [s for s in inside if s not in lab]
            rows.append(dict(page=pno, rect=rect, label=labtxt, content=content))
    # body line spacing of this paper (most common gap between consecutive baselines inside a row)
    gaps = collections.Counter()
    for r in rows:
        bs = sorted(set(round(s["base"], 1) for s in r["content"] if s["size"] >= 9))
        for a, b in zip(bs, bs[1:]):
            if 8 < b - a < 40: gaps[round(b - a)] += 1
    LINESP = gaps.most_common(1)[0][0] if gaps else 14
    # assemble
    Q = {}; cur = None; part = None
    for r in rows:
        lt = r["label"]
        text = " ".join(s["text"] for s in r["content"]).strip()
        m = LABEL_RE.match(lt.replace(" ", "")) if lt else None
        if m:
            cur = int(m.group(1)); Q[cur] = {"rows": [], "opts": {}}; part = "q"; Q[cur]["rows"].append(r); continue
        mo = OPT_RE.match(lt.replace(" ", "")) if lt else None
        if mo and cur is not None:
            part = mo.group(1); Q[cur]["opts"][part] = [r]; continue
        if cur is None: continue
        if text and HEAD_RE.search(text) and len(text) < 90: continue
        if part == "q": Q[cur]["rows"].append(r)
        else: Q[cur]["opts"][part].append(r)
    res = {}
    figdir = os.path.join(outdir, paper); os.makedirs(figdir, exist_ok=True)
    for qn, d in sorted(Q.items()):
        figs = []; flags = []
        def render(rowlist, tag):
            parts = []
            for r in rowlist:
                page = doc[r["page"]]
                cell = pymupdf.Rect(116, r["rect"].y0 + 1, 522, r["rect"].y1 - 1)
                drs = drawings_in(page, cell, None)
                # isolated short horizontal strokes: fill-in blanks (-> "______") or fraction bars (-> flag)
                keep = []; dropped = []
                for dr in drs:
                    rr = dr["rect"]
                    if rr.height < 2.5 and rr.width < 60 and any("√" in fixchar(c["c"]) and abs(c["bbox"][2] - rr.x0) < 3 and c["bbox"][1] - 3 < rr.y0 < c["bbox"][3]
                                                                 for s2 in r["content"] for c in s2["chars"] if "bbox" in c):
                        dropped.append(rr); continue  # vinculum of a square root
                    if rr.height < 2.5 and 3 < rr.width < 300 and not any(o is not dr and not (o["rect"].height < 2.5 and o["rect"].width < 160) and (o["rect"] + (-4, -4, 4, 4)).intersects(rr) for o in drs):
                        body0 = collections.Counter(round(s2["size"]) for s2 in r["content"]).most_common(1)[0][0] if r["content"] else 12
                        inx = lambda s2: rr.x0 - 1 <= (s2["bbox"].x0 + s2["bbox"].x1) / 2 <= rr.x1 + 1
                        below = [s2 for s2 in r["content"] if 0 <= s2["bbox"].y0 - rr.y1 < 9 and inx(s2)]
                        above = [s2 for s2 in r["content"] if -1 <= rr.y0 - s2["bbox"].y1 < 12 and inx(s2)]
                        rom = lambda s2: re.match(r"^\(?[ivxIVX]+\)?$", s2["text"].strip())
                        below = [s2 for s2 in below if s2["bbox"].y0 - rr.y1 < 7]
                        above_f = [s2 for s2 in above if rr.y0 - s2["bbox"].y1 < 7]
                        if above_f:
                            top = min(s2["bbox"].y0 for s2 in above_f)
                            above_f += [s2 for s2 in above if s2 not in above_f and s2["bbox"].y1 > top + 1]
                        if below and above_f and not any(rom(s2) for s2 in above_f):
                            above = above_f
                            flags.append("frac"); dropped.append(rr)
                            def ff(L):
                                L = sorted(L, key=lambda s2: s2["bbox"].x0); big = max(s2["size"] for s2 in L)
                                bb = [s2["base"] for s2 in L if s2["size"] >= 0.82 * big]; b0 = sum(bb) / len(bb)
                                return "".join((("_{%s}" if s2["base"] > b0 + 0.5 else "^{%s}") if s2["size"] < 0.82 * big else "%s") % "".join(fixchar(c["c"]) for c in s2["chars"]).strip() for s2 in L).strip()
                            tx = lambda x: ("\\text{%s}" % x) if re.search(r"[A-Za-z]{3,}", x) and "^" not in x and "_" not in x else x
                            t = "\\(\\dfrac{%s}{%s}\\)" % (tx(ff(above)), tx(ff(below)))
                            for s2 in above + below:
                                if s2 in r["content"]: r["content"].remove(s2)
                            r["content"].append(dict(text=t, bbox=pymupdf.Rect(rr.x0, rr.y0 - 4, rr.x1, rr.y1 + 4), size=body0, font="frac", flags=0,
                                                     base=next((s2["base"] for s2 in r["content"] if s2["bbox"].y0 < rr.y0 < s2["bbox"].y1 and s2["size"] >= 0.82 * body0
                                                                and not rr.x0 - 1 <= (s2["bbox"].x0 + s2["bbox"].x1) / 2 <= rr.x1 + 1), rr.y1 + body0 * 0.3),
                                                     chars=[{"c": ch} for ch in t]))
                            continue
                        if rr.width <= 8 or rr.width >= 160: keep.append(dr); continue
                        def inkx(s2):
                            cs = [c["bbox"] for c in s2["chars"] if "bbox" in c and c["c"].strip()]
                            return (min(c[0] for c in cs), max(c[2] for c in cs)) if cs else (0, 0)
                        if any(s2["size"] >= 0.92 * body0 and s2["text"].strip() and s2["bbox"].y1 - 6 <= rr.y0 <= s2["bbox"].y1 + 2
                               and min(rr.x1, inkx(s2)[1]) - max(rr.x0, inkx(s2)[0]) > 0.6 * rr.width for s2 in r["content"]):
                            dropped.append(rr); continue   # underline of a word, not a blank
                        lab = [s2 for s2 in above if s2["size"] < 0.92 * body0]
                        for s2 in lab: r["content"].remove(s2)
                        t = "______" + ("".join(s2["text"].strip() for s2 in lab) + "______" if lab else "")
                        r["content"].append(dict(text=t, bbox=pymupdf.Rect(rr.x0, rr.y0 - body0 * 0.8, rr.x1, rr.y0), size=body0, font="blank", flags=0,
                                                 base=rr.y0 - 1, chars=[{"c": ch} for ch in t]))
                        dropped.append(rr); continue
                    keep.append(dr)
                drs = keep
                imgs = []
                for info in page.get_image_info():
                    br = pymupdf.Rect(info["bbox"]) & cell
                    if br.is_empty or br.width < 6 or br.height < 6: continue
                    if pymupdf.Rect(info["bbox"]).width * pymupdf.Rect(info["bbox"]).height > 0.3 * page.rect.width * page.rect.height: continue
                    imgs.append(br)
                boxes = cluster([dr["rect"] for dr in drs] + imgs)

                items = []  # (y, kind, payload)
                used = set()
                tables, figboxes = [], []
                for bx in boxes:
                    ex = bx + (-3, -3, 3, 3)
                    inner = [s for s in r["content"] if ex.contains(pymupdf.Point((s["bbox"].x0 + s["bbox"].x1) / 2, (s["bbox"].y0 + s["bbox"].y1) / 2))]
                    bdrs = [dr for dr in drs if ex.intersects(dr["rect"])]
                    tbl = None if any(i.intersects(bx) for i in imgs) else grid_table(page, bx, bdrs, inner)
                    if tbl:
                        for s in inner: used.add(id(s))
                        items.append((bx.y0, "html", tbl)); flags.append("table")
                    else: figboxes.append(bx)
                # pieces of one diagram (sub-figures, P/Q/R/S panels) form a single figure with their short labels
                short = lambda s: (len(s["text"].strip()) <= 8 and not re.search(r"[a-z]{2,}[?.:,;]$", s["text"].strip())) or re.match(r"^\(?[ivxIVX]+\)?$|^Fig", s["text"].strip())
                changed = True
                while changed:
                    changed = False
                    figboxes = cluster(figboxes, 34)
                    for i, bx in enumerate(figboxes):
                        for s in r["content"]:
                            if id(s) in used: continue
                            c = pymupdf.Point((s["bbox"].x0 + s["bbox"].x1) / 2, (s["bbox"].y0 + s["bbox"].y1) / 2)
                            inline = lambda s: sum(len(t["text"].strip()) for t in r["content"] if t is not s and id(t) not in used and abs(t["base"] - s["base"]) < 3 and
                                                   max(t["bbox"].x0 - s["bbox"].x1, s["bbox"].x0 - t["bbox"].x1) < 60) > 20
                            linelen = lambda s: sum(len(t["text"].strip()) for t in r["content"] if id(t) not in used and abs(t["base"] - s["base"]) < 3 and
                                                    max(t["bbox"].x0 - s["bbox"].x1, s["bbox"].x0 - t["bbox"].x1) < 60)
                            if ((bx + (-2, -2, 2, 2)).contains(c) and linelen(s) < 45) or (short(s) and (bx + (-24, -14, 24, 26)).intersects(s["bbox"]) and not inline(s)):
                                figboxes[i] = pymupdf.Rect(figboxes[i]) | s["bbox"]; used.add(id(s)); changed = True
                if tag and len(figboxes) > 1: figboxes = cluster(figboxes, 400)
                merged = True
                while merged:  # panels side by side form one figure
                    merged = False
                    for i in range(len(figboxes)):
                        for j in range(i + 1, len(figboxes)):
                            a, b = figboxes[i], figboxes[j]
                            ov = min(a.y1, b.y1) - max(a.y0, b.y0)
                            if min(a.height, b.height) > 20 and ov > 0.5 * min(a.height, b.height):
                                figboxes[i] = pymupdf.Rect(a) | b; del figboxes[j]; merged = True; break
                        if merged: break
                figboxes = [bx for bx in figboxes if bx.width > 8 or bx.height > 8]
                def shrink(figboxes):  # keep running text out of figure crops
                    for i, bx in enumerate(figboxes):
                        for s2 in r["content"]:
                            if id(s2) in used or not (bx + (-4, -4, 4, 4)).intersects(s2["bbox"]): continue
                            if (s2["bbox"].y0 + s2["bbox"].y1) / 2 < (bx.y0 + bx.y1) / 2: bx.y0 = max(bx.y0, s2["bbox"].y1 + 4.5)
                            else: bx.y1 = min(bx.y1, s2["bbox"].y0 - 4.5)
                        figboxes[i] = bx
                    return [bx for bx in figboxes if bx.height > 4]
                figboxes = shrink(figboxes)
                figboxes = grow_by_ink(page, cell, figboxes, [s["bbox"] for s in r["content"] if id(s) not in used] + [bx for bx in boxes if bx not in figboxes] + dropped)
                figboxes = shrink(figboxes)
                for bx in figboxes:
                    if True:
                        clip = (bx + (-4, -4, 4, 4)) & pymupdf.Rect(115, r["rect"].y0 + 0.5, 522.5, r["rect"].y1 - 0.5)
                        if clip.is_empty or clip.width < 3 or clip.height < 3: continue
                        name = "q%02d%s_%d.png" % (qn, tag, len(figs) + 1)
                        pix = page.get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), clip=clip, colorspace=pymupdf.csGRAY)
                        from PIL import Image
                        im = Image.frombytes("L", (pix.width, pix.height), pix.samples)
                        im = im.point(lambda v: 255 if v >= 215 else v).quantize(16)
                        im.save(os.path.join(figdir, name), optimize=True)
                        figs.append(name)
                        items.append((bx.y0, "fig", (name, round(clip.width))))
                rest = [s for s in r["content"] if id(s) not in used]
                body = collections.Counter(round(s["size"]) for s in rest).most_common(1)[0][0] if rest else 12
                for L in group_lines(rest, body):
                    xs = min(s["bbox"].x0 for s in L["sp"])
                    items.append((min(s["bbox"].y0 for s in L["sp"]), "line", (line_html(L["sp"], body), xs, L["base"], max(s["bbox"].x1 for s in L["sp"]))))
                items.sort(key=lambda t: t[0])
                parts.append(items)
            return parts
        def to_html(parts):
            out = []; para = []; lastbase = None; lastx1 = None; lastfrac = False
            allx1 = [p[3] for items in parts for y, kind, p in items if kind == "line"]
            right = max(max(allx1) if allx1 else 520, 500)
            allx0 = [p[1] for items in parts for y, kind, p in items if kind == "line"]
            left = min(allx0) if allx0 else 120
            inbullet = False
            bases = sorted(p[2] for items in parts for y, kind, p in items if kind == "line")
            dif = sorted(b - a for a, b in zip(bases, bases[1:]) if 6 < b - a < 60)
            if not dif or any(abs(d - LINESP) <= 1.5 for d in dif): lsp = LINESP
            else:
                cnt = collections.Counter(round(d) for d in dif)
                rep = sorted(v for v, c in cnt.items() if c >= 2 or cnt.get(v - 1, 0) + cnt.get(v + 1, 0) + c >= 2)
                lsp = rep[0] if rep else LINESP
            pgap = max(19.5, 1.3 * lsp)
            def flush():
                if para: out.append("<p>" + " ".join(para) + "</p>"); para.clear()
            for items in parts:
                for y, kind, p in items:
                    if kind == "line":
                        h, x0, base, x1 = p
                        numbered = bool(re.match(r"^\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x|[a-h])\)\s", re.sub(r"<[^>]+>", "", h)))
                        bullet = numbered or h.startswith("•") or h.startswith("▪") or h.startswith("➢")
                        centered = (not bullet) and x0 - left > 30 and abs((x0 - left) - (right - x1)) < 30
                        cont = inbullet and not bullet and x0 > left + 8 and lastbase is not None and base - lastbase < 34
                        newpara = (lastbase is None) or (base - lastbase - (8 if lastfrac or '\\dfrac' in h else 0) > pgap) or centered or bullet or (lastx1 is not None and lastx1 < right - 55 and not cont)
                        if inbullet and not bullet and x0 <= left + 8: newpara = True
                        if cont: newpara = False
                        if cont and para and para[-1].endswith("</span>"):
                            para[-1] = para[-1][:-7] + " " + h + "</span>"; lastbase, lastx1 = base, x1; continue
                        if newpara: flush()
                        if bullet:
                            inbullet = True; h = ('<span class="li n">' + h + '</span>') if numbered else ('<span class="li">' + h.lstrip("•▪➢ ") + '</span>')
                        elif newpara: inbullet = False
                        para.append(h)
                        if centered: flush(); out[-1] = out[-1].replace("<p>", '<p class="c">', 1)
                        lastbase, lastx1, lastfrac = base, x1, '\\dfrac' in h
                    else:
                        flush(); lastbase = None; lastx1 = None
                        if kind == "html": out.append(p)
                        else: out.append('<img class="qf" src="pyq/%s/%s" alt="Figure" style="width:%dpx">' % (paper, p[0], int(p[1] * 1.45)))
            flush()
            return "".join(out)
        qh = to_html(render(d["rows"], ""))
        opts = None
        if d["opts"]:
            opts = [to_html(render(d["opts"].get(k, []), k.lower())) for k in "ABCD"]
            if len(d["opts"]) != 4: flags.append("opts%d" % len(d["opts"]))
            opts = [re.sub(r"^<p>(.*)</p>$", r"\1", o) if o.count("<p") == 1 else o for o in opts]
        # stacked-math heuristic: short math-only lines or brackets alone
        raw = " ".join(s["text"] for r in d["rows"] + [x for v in d["opts"].values() for x in v] for s in r["content"])
        if re.search(r"[\[\]⎡⎤⎣⎦⎢⎥]|∫|∑|√|lim|⁄", raw): flags.append("math")
        allt = re.sub(r"<[^>]+>", "", qh + " ".join(opts or []))
        if re.search(r"[\u0c00-\u0dff\u1100-\u137f\uf000-\uf0ff\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff]", allt): flags.append("garbled")
        res[qn] = {"q": qh, "opts": opts, "figs": figs, "flags": sorted(set(flags))}
    return res


if __name__ == "__main__":
    src, outdir = sys.argv[1], sys.argv[2]
    which = sys.argv[3:] or list(PAPERS)
    for paper in which:
        pdf, part = PAPERS[paper]
        doc = pymupdf.open(os.path.join(src, pdf))
        pages = list(range(doc.page_count))
        if part:
            hdr = [("CE Set-2" in doc[i].get_text()[:300] or "CE-2" in doc[i].get_text()[:200]) for i in pages]
            pages = [i for i in pages if hdr[i] == (part == "CE-2")]
        for i in pages: strip_watermark(doc, doc[i])
        res = extract(doc, pages, paper, outdir)
        json.dump(res, open(os.path.join(outdir, paper + ".json"), "w"), ensure_ascii=False, indent=1)
        nf = sum(len(v["figs"]) for v in res.values())
        print(paper, "questions:", len(res), "missing:", [i for i in range(1, 66) if i not in res], "figs:", nf,
              "flags:", collections.Counter(f for v in res.values() for f in v["flags"]))
