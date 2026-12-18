const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///home/user/usb10-ai.github.io/gate-ce/index.html'); await p.waitForTimeout(500);
  const r = await p.evaluate(async () => {
    const out = { n: 0, katexErr: [], badImg: [], rawTex: [] };
    const box = document.createElement('div'); box.className = 'qt-html'; document.body.appendChild(box);
    for (const q of window.GATE_DEFAULT_QUESTIONS.filter(q => q.orig)) {
      out.n++;
      box.innerHTML = q.q + (q.opts && q.fixOpts ? q.opts.map(o => '<div>' + o + '</div>').join('') : '');
      renderMathInElement(box,{delimiters:[{left:"\\(",right:"\\)",display:false},{left:"\\[",right:"\\]",display:true}],throwOnError:false});
      if (box.querySelector('.katex-error')) out.katexErr.push(q.src + ': ' + box.querySelector('.katex-error').title);
      if (/\\\(|\\\)/.test(box.textContent)) out.rawTex.push(q.src);
      for (const im of box.querySelectorAll('img')) {
        await new Promise(res => { if (im.complete) res(); else { im.onload = im.onerror = res; } });
        if (!im.naturalWidth) out.badImg.push(q.src + ' ' + im.getAttribute('src'));
      }
    }
    return out;
  });
  console.log(JSON.stringify(r, null, 1), 'pageerrors', errs);
  await b.close();
})();
