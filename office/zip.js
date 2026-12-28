/* ===================== ZIP files =====================
 * Lists what a .zip holds. Office files inside (new and old formats, CSV,
 * RTF and nested zips) open in the right editor; pictures and text files can
 * be previewed; any file can be saved out of the zip.
 */
'use strict';
const ZIP_OPENABLE = /\.(docx|doc|rtf|xlsx|xlsm|csv|pptx|ppt|pps|zip)$/i;
const ZIP_IMAGE = /\.(png|jpe?g|gif|webp|bmp|svg)$/i;
const ZIP_TEXT = /\.(txt|md|csv|tsv|json|xml|html?|css|js|log|ini|cfg|yaml|yml|tex|bib|py|java|c|cpp|h|m|r|sql)$/i;
const ZIP_MIME = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml',
  pdf: 'application/pdf', txt: 'text/plain', csv: 'text/csv', json: 'application/json', zip: 'application/zip',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', doc: 'application/msword',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ppt: 'application/vnd.ms-powerpoint',
};

const ZipView = {
  zip: null, name: '', stack: [],
  init() {
    $('#zipClose').onclick = () => this.close();
    $('#zipBack').onclick = () => this.back();
    $('#zipFilter').addEventListener('input', () => this.renderList());
    $('#zipDlg').addEventListener('click', (e) => { if (e.target.id === 'zipDlg') this.close(); });
    $('#btnZip').onclick = () => this.show();
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#zipDlg').hidden) { e.stopPropagation(); this.close(); } }, true);
  },
  async open(buf, name, nested = false) {
    let zip;
    try { zip = await JSZip.loadAsync(buf); } catch (err) {
      const m = String(err && err.message);
      const msg = /encrypt/i.test(m) ? 'This zip is password-protected, which is not supported. Extract it with a file manager first.'
        : /compression/i.test(m) ? 'This zip uses a compression method (from 7-Zip or similar) that is not supported. Extract it with a file manager, or re-zip it with normal compression.'
        : 'This zip file could not be read — it may be damaged or incomplete (for example, still downloading).';
      console.warn('zip open failed', err);
      toast(msg, 6000);
      return;
    }
    const entries = Object.values(zip.files).filter((f) => !f.dir && !/(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$|desktop\.ini$)/i.test(f.name));
    if (!entries.length) return toast(`${name} is empty`);
    // a zip that holds a single document: open it straight away
    const docs = entries.filter((f) => ZIP_OPENABLE.test(f.name) && !/\.zip$/i.test(f.name));
    const single = entries.length === 1 && docs.length === 1;
    if (!(single && nested)) { // a nested single-document zip leaves the outer zip as the one to come back to
      if (nested) this.stack.push({ zip: this.zip, name: this.name, entries: this.entries });
      else this.stack = [];
      this.zip = zip; this.name = name; this.entries = entries;
      $('#btnZip').hidden = false;
      $('#btnZip').title = 'Back to the files in ' + name;
    }
    if (single) { await this.openEntry(docs[0]); toast(`Opened ${baseNameOf(docs[0].name)} from ${name}`); return; }
    this.show();
  },
  show() {
    if (!this.zip) return;
    $('#zipFilter').value = '';
    $('#zipPreview').hidden = true;
    $('#zipTitle').textContent = this.name;
    $('#zipBack').hidden = !this.stack.length;
    const total = this.entries.reduce((n, f) => n + (f._data && f._data.uncompressedSize || 0), 0);
    $('#zipSub').textContent = `${this.entries.length} file${this.entries.length > 1 ? 's' : ''}${total ? ' · ' + fmtSize(total) : ''}`;
    this.renderList();
    $('#zipDlg').hidden = false;
  },
  close() { $('#zipDlg').hidden = true; $('#zipPreview').hidden = true; },
  back() {
    const prev = this.stack.pop();
    if (!prev) return;
    Object.assign(this, prev);
    this.show();
  },
  renderList() {
    const q = $('#zipFilter').value.trim().toLowerCase();
    const list = $('#zipList');
    list.innerHTML = '';
    const dirOf = (f) => (f.name.includes('/') ? f.name.slice(0, f.name.lastIndexOf('/')) : '');
    const items = this.entries.filter((f) => !q || f.name.toLowerCase().includes(q))
      .sort((a, b) => dirOf(a).localeCompare(dirOf(b), undefined, { numeric: true }) || (ZIP_OPENABLE.test(b.name) - ZIP_OPENABLE.test(a.name)) ||
        baseNameOf(a.name).localeCompare(baseNameOf(b.name), undefined, { numeric: true }));
    const manyDirs = new Set(items.map(dirOf)).size > 1;
    let lastDir = null;
    for (const f of items) {
      const dir = dirOf(f);
      if (manyDirs && dir !== lastDir) {
        const h = document.createElement('div'); h.className = 'zdir'; h.textContent = dir ? '📁 ' + dir : '📁 (top level)';
        list.appendChild(h); lastDir = dir;
      }
      const row = document.createElement('div');
      row.className = 'zrow';
      const nm = baseNameOf(f.name);
      const size = f._data && f._data.uncompressedSize;
      row.innerHTML = `<span class="zic">${iconFor(nm)}</span><span class="zname"><b></b><small>${size != null ? fmtSize(size) : ''}</small></span><span class="zact"></span>`;
      row.querySelector('b').textContent = nm;
      const act = row.querySelector('.zact');
      const btn = (label, cls, fn) => { const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.onclick = (e) => { e.stopPropagation(); App.guard(fn); }; act.appendChild(b); return b; };
      if (ZIP_OPENABLE.test(nm)) {
        btn('Open', 'primary', () => this.openEntry(f));
        row.classList.add('openable');
        row.onclick = () => App.guard(() => this.openEntry(f));
      } else if (ZIP_IMAGE.test(nm) || ZIP_TEXT.test(nm)) {
        btn('View', '', () => this.preview(f));
        row.onclick = () => App.guard(() => this.preview(f));
      }
      btn('Save', '', () => this.saveEntry(f));
      list.appendChild(row);
    }
    if (!items.length) list.innerHTML = '<div class="zempty">No matching files</div>';
  },
  async openEntry(f) {
    const nm = baseNameOf(f.name);
    const buf = await f.async('arraybuffer');
    if (/\.zip$/i.test(nm)) return this.open(buf, nm, true);
    this.close();
    await App.openFile(new File([buf], nm));
  },
  async preview(f) {
    const nm = baseNameOf(f.name);
    const box = $('#zipPreview');
    box.innerHTML = '';
    const head = document.createElement('div'); head.className = 'zphead';
    head.innerHTML = '<b></b><button>✕</button>';
    head.querySelector('b').textContent = nm;
    head.querySelector('button').onclick = () => (box.hidden = true);
    box.appendChild(head);
    if (ZIP_IMAGE.test(nm)) {
      const ext = nm.split('.').pop().toLowerCase();
      const url = URL.createObjectURL(new Blob([await f.async('uint8array')], { type: ZIP_MIME[ext] || 'image/png' }));
      const img = document.createElement('img'); img.src = url; img.alt = nm;
      box.appendChild(img);
    } else {
      const txt = await f.async('string');
      const pre = document.createElement('pre');
      pre.textContent = txt.length > 300000 ? txt.slice(0, 300000) + '\n… (file truncated in preview)' : txt;
      box.appendChild(pre);
    }
    box.hidden = false;
  },
  async saveEntry(f) {
    const nm = baseNameOf(f.name);
    const ext = nm.split('.').pop().toLowerCase();
    const blob = new Blob([await f.async('uint8array')], { type: ZIP_MIME[ext] || 'application/octet-stream' });
    await downloadBlob(blob, nm);
    if (!IN_APP) toast('Saved ' + nm + ' to your downloads');
  },
};
function baseNameOf(p) { return p.split('/').pop(); }
function fmtSize(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
function iconFor(n) {
  if (/\.(docx?|rtf)$/i.test(n)) return '📄';
  if (/\.(xlsx|xlsm|xls|csv)$/i.test(n)) return '📈';
  if (/\.(pptx?|pps)$/i.test(n)) return '📊';
  if (/\.zip$/i.test(n)) return '📦';
  if (ZIP_IMAGE.test(n)) return '🖼';
  if (/\.pdf$/i.test(n)) return '📕';
  if (ZIP_TEXT.test(n)) return '📝';
  return '📎';
}
