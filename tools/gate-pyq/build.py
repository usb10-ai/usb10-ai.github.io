"""Merge typed PYQ text into gate-ce/questions-pyq.js.

usage: python3 build.py <out-dir> <repo-root>
  <out-dir>: extract.py output (<paper>.json + <paper>/ figures, including crop.py hand crops)
Fixes come from fix/<paper>.py (same rules as compare.js: q, opts, o, keepfigs, sub).
Each image question gets q (HTML), typed opts and fixOpts:true; the page image stays as `orig`
so the app can show the original. Only figures referenced by the typed HTML are copied.
"""
import sys, os, json, re, runpy, shutil

here = os.path.dirname(os.path.abspath(__file__))
out, root = sys.argv[1], sys.argv[2]
js = os.path.join(root, "gate-ce", "questions-pyq.js")
src = open(js, encoding="utf-8").read()
head, rest = src.split("window.GATE_DEFAULT_QUESTIONS.concat(", 1)
body = rest.rstrip().removesuffix(");")
Q = json.loads(body)


def apply(d, f, orig_q):
    d = dict(d)
    for k in ("q", "opts"):
        if k in f: d[k] = f[k]
    for n in f.get("keepfigs", []):
        m = re.search(r"<img[^>]*" + re.escape(n) + r"[^>]*>", orig_q)
        if m: d["q"] += m.group(0)
    if "o" in f:
        d["opts"] = list(d["opts"])
        for l, v in f["o"].items(): d["opts"]["ABCD".index(l)] = v
    for a, b in f.get("sub", []):
        d["q"] = d["q"].replace(a, b)
        if d.get("opts"): d["opts"] = [o.replace(a, b) for o in d["opts"]]
    return d


typed = {}
for fn in sorted(os.listdir(out)):
    if not fn.endswith(".json"): continue
    paper = fn[:-5]
    data = json.load(open(os.path.join(out, fn), encoding="utf-8"))
    fx = os.path.join(here, "fix", paper + ".py")
    F = runpy.run_path(fx)["F"] if os.path.exists(fx) else {}
    for k, d in data.items():
        typed[(paper, int(k))] = apply(d, F.get(int(k), {}), d["q"])

used, n = set(), 0
for e in Q:
    m = re.match(r"pyq/(\w+)/q(\d+)\.png", e.get("img") or e.get("orig") or "")
    if not m: continue
    paper, qno = m.group(1), int(m.group(2))
    t = typed.get((paper, qno))
    if not t: print("missing", paper, qno); continue
    e["orig"] = "pyq/%s/q%02d.png" % (paper, qno)
    e.pop("img", None)
    e["q"] = t["q"]
    if e["type"] in ("MCQ", "MSQ"):
        if not t.get("opts") or len(t["opts"]) != 4:
            print("bad opts", paper, qno); continue
        e["opts"] = t["opts"]
        e["fixOpts"] = True
    html = e["q"] + "".join(e.get("opts") or [])
    for s in re.findall(r"""src=["'](pyq/[^"']+)["']""", html): used.add(s)
    n += 1

for s in sorted(used):
    p = s.split("/")
    a = os.path.join(out, p[1], p[2]); b = os.path.join(root, "gate-ce", s)
    if not os.path.exists(a): print("no figure", s); continue
    shutil.copyfile(a, b)

# drop figures no longer referenced (keep the original page images qNN.png)
for paper in os.listdir(os.path.join(root, "gate-ce", "pyq")):
    d = os.path.join(root, "gate-ce", "pyq", paper)
    for f in os.listdir(d):
        if not re.fullmatch(r"q\d\d\.png", f) and "pyq/%s/%s" % (paper, f) not in used:
            os.remove(os.path.join(d, f))

head = head.replace("reproduced as images from the official PDFs", "typed from the official PDFs (figures cropped from them)")
with open(js, "w", encoding="utf-8") as w:
    w.write(head + "window.GATE_DEFAULT_QUESTIONS.concat([" +
            ",\n".join(json.dumps(e, ensure_ascii=False, separators=(",", ":")) for e in Q) + "]);\n")
print("typed", n, "of", len(Q), "figures", len(used))
