// Usage: node compare.js <paper> <q1,q2,...|all> <outprefix> [overrides.json]
// Renders original image (left) vs typed HTML (right) and screenshots each question.
const { chromium } = require('playwright');
const fs = require('fs');
const SP = '/tmp/claude-0/s/923138963844/scratchpad/';
const [paper, which, outp] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(SP + 'out/' + paper + '.json'));
let ov = {};
try { ov = JSON.parse(fs.readFileSync(SP + 'fix/' + paper + '.json')); } catch (e) {}
const qs = which === 'all' ? Object.keys(data) : which.split(',');
const css = `body{font:15px/1.5 system-ui,Segoe UI,Roboto,sans-serif;margin:0;background:#fff;color:#111}
.row{display:grid;grid-template-columns:560px 520px;gap:14px;padding:10px;border-bottom:3px solid #888}
.row img.o{width:560px}
.t p{margin:0 0 .6em}.t p.c{text-align:center}.t .qf{display:block;margin:6px 0;max-width:100%;height:auto}
.t table.qt{border-collapse:collapse;margin:6px 0}.t table.qt td{border:1px solid #444;padding:3px 8px;text-align:center}
.t ol{margin:4px 0;padding-left:0;list-style:none}.t ol li{display:flex;gap:8px;margin:4px 0;padding:4px 6px;border:1px solid #ddd;border-radius:5px}
.t ol li b.l{min-width:22px}.h{font:bold 13px monospace;color:#a00}.t .ov{text-decoration:overline}.t p .li{display:block;padding-left:1.4em;text-indent:-1em}.t p .li::before{content:'• '}.t p .li.n::before{content:none}.t p .li.n{padding-left:2.2em;text-indent:-1.8em}.t p:has(.li){margin-left:1em}`;
const L = 'ABCD';
let h = `<!doctype html><meta charset=utf-8><link rel=stylesheet href="katex/katex.min.css"><style>${css}</style><body>`;
for (const k of qs) {
  const f = ov[k] || {}; const d = Object.assign({}, data[k], f);
  if (f.keepfigs) { const orig = data[k].q; for (const n of f.keepfigs) { const m = orig.match(new RegExp('<img[^>]*' + n.replace('.', '\\.') + '[^>]*>')); if (m) d.q += m[0]; } }
  if (f.o) { d.opts = d.opts.slice(); for (const [l, v] of Object.entries(f.o)) d.opts['ABCD'.indexOf(l)] = v; }
  if (f.sub) for (const [a, b] of f.sub) { d.q = d.q.split(a).join(b); if (d.opts) d.opts = d.opts.map(o => o.split(a).join(b)); }
  const n = String(k).padStart(2, '0');
  h += `<div class=row id="q${k}"><div><div class=h>${paper} Q${k} [${(d.flags || []).join(',')}]</div><img class=o src="orig/${paper}/q${n}.png"></div><div class=t>${d.q}` +
    (d.opts ? '<ol>' + d.opts.map((o, i) => `<li><b class=l>(${L[i]})</b><div>${o}</div></li>`).join('') + '</ol>' : '<p><i>[NAT]</i></p>') + '</div></div>';
}
h += `<script src="katex/katex.min.js"></script><script src="katex/contrib/auto-render.min.js"></script>
<script>renderMathInElement(document.body,{delimiters:[{left:"\\\\(",right:"\\\\)",display:false},{left:"\\\\[",right:"\\\\]",display:true}],throwOnError:false})</script>`;
fs.writeFileSync(SP + 'review/' + paper + '.html', h);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1120, height: 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + SP + 'review/' + paper + '.html'); await p.waitForTimeout(300);
  for (const k of qs) { const el = await p.$('#q' + k); await el.screenshot({ path: SP + 'shots/' + outp + '_' + k + '.png' }); }
  await b.close();
})();
