'use strict';
/* Prescriptions: one per visit, stored under the visit's id. The doctor writes them; the patient can read and print. */
const WHEN = ['Once a day', 'Twice a day', 'Three times a day', 'Every morning', 'Every night', 'Before food', 'After food', 'Only when needed'];
const rxOf = id => db.rx.find(r => r.id === id);

function openRx(a) {
  const p = patient(a.pid), old = rxOf(a.id);
  const last = db.rx.filter(r => r.pid === a.pid && r.id !== a.id && r.date <= a.date).sort((x, y) => y.date.localeCompare(x.date))[0];
  let dirty = false, warned = false;
  const known = [...new Set(db.rx.flatMap(r => r.items.map(i => i.name)))].sort();
  const lists = [h('datalist', { id: 'rxNames' }, known.map(v => h('option', { value: v }))), h('datalist', { id: 'rxWhen' }, WHEN.map(v => h('option', { value: v })))];
  const allergies = h('input', { value: p.allergies, maxlength: 300, placeholder: 'None recorded', autocomplete: 'off' });
  const diagnosis = h('input', { value: old ? old.diagnosis : '', maxlength: 300, autocomplete: 'off' });
  const advice = h('textarea', { rows: 3, maxlength: 2000 }); advice.value = old ? old.advice : '';
  const items = h('div', { class: 'rxitems' }), err = h('p', { class: 'err', role: 'alert' });

  function addItem(i = {}) {
    const inp = (k, max, list) => h('input', { value: i[k] || '', maxlength: max, list, autocomplete: 'off', 'data-k': k });
    const row = h('fieldset', { class: 'rxitem' }, h('legend', {}, 'Medicine'),
      field('Name and strength', inp('name', 120, 'rxNames'), 'full'), field('Dose', inp('dose', 60)), field('When to take', inp('when', 120, 'rxWhen')),
      field('For how long', inp('days', 40)), btn('Remove', () => { row.remove(); dirty = true; if (!items.children.length) addItem(); }, 'link danger'));
    items.append(row);
    return row;
  }
  const readItems = () => [...items.children].map(r => Object.fromEntries([...r.querySelectorAll('input')].map(i => [i.dataset.k, i.value.trim()])))
    .filter(i => i.name || i.dose || i.when || i.days);
  const fill = r => { items.replaceChildren(); r.items.forEach(addItem); if (!r.items.length) addItem(); };
  fill(old || { items: [] });

  // A half-written prescription shouldn't vanish on a stray Escape or tap.
  const leave = () => {
    if (dirty && !warned) { warned = true; err.textContent = 'This prescription is not saved. Press Close again to discard it.'; err.scrollIntoView({ block: 'nearest' }); return; }
    closeDlg();
  };
  function submit(e, print) {
    e.preventDefault();
    const list = readItems();
    if (list.some(i => !i.name)) { err.textContent = 'Give every medicine a name, or remove it.'; return; }
    if (!list.length && !diagnosis.value.trim() && !advice.value.trim()) { err.textContent = 'Add a medicine, a diagnosis or some advice first.'; return; }
    if (!patient(a.pid)) { err.textContent = 'This patient has been deleted.'; return; }
    const s = db.settings;
    const r = { id: a.id, pid: a.pid, date: a.date, diagnosis: diagnosis.value.trim(), items: list, advice: advice.value.trim(),
      doctor: s.doctor, quals: s.quals, reg: s.reg }; // kept as they were when it was written
    closeDlg();
    change(`Prescription for ${p.name} saved`, () => {
      db.rx = db.rx.filter(x => x.id !== a.id).concat(r);
      patient(a.pid).allergies = allergies.value.trim();
    });
    if (print) printRx(r);
  }
  const form = h('form', { class: 'dl', style: 'padding:0', oninput: () => { dirty = true; warned = false; err.textContent = ''; }, onsubmit: submit }, lists,
    field('Allergies (only you see this)', allergies, p.allergies ? 'alert' : ''), field('Diagnosis', diagnosis), items,
    h('div', { class: 'foot', style: 'justify-content:flex-start' }, btn('Add medicine', () => addItem().querySelector('input').focus()),
      last && last.items.length > 0 && btn(`Copy medicines from ${short(last.date)}`, () => {
        const have = readItems(); fill({ items: have.concat(last.items) }); dirty = true;
      })),
    field('Advice', advice), err,
    h('p', { class: 'muted' }, 'The patient can see the diagnosis, medicines and advice as soon as you save.'),
    h('div', { class: 'foot' }, old && btn('Delete', () => { closeDlg(); change(`Prescription for ${p.name} deleted`, () => { db.rx = db.rx.filter(x => x.id !== a.id); }); }, 'danger left'),
      btn('Close', leave), btn('Save and print', e => submit(e, true)), h('button', { class: 'primary', type: 'submit' }, 'Save')));
  modal(`Prescription for ${p.name}`, [h('p', { class: 'muted' }, [short(a.date), p.age && `Age ${p.age}`, a.reason].filter(Boolean).join(' · ')), form], 'wide');
  $('#dlg').oncancel = e => { if (dirty) { e.preventDefault(); leave(); } };
  diagnosis.focus();
}

function rxSheet(r) {
  const p = patient(r.pid), s = db.settings;
  return h('article', { class: 'sheet' },
    h('header', {}, h('div', {}, h('strong', {}, r.doctor || s.doctor || s.clinic), h('div', {}, r.quals), r.reg && h('div', {}, `Reg. no. ${r.reg}`)), h('div', {}, s.clinic)),
    h('div', { class: 'to' }, h('div', {}, h('strong', {}, p.name), p.age && `, age ${p.age}`), h('div', { class: 'num' }, short(r.date))),
    r.diagnosis && h('p', {}, h('strong', {}, 'Diagnosis: '), r.diagnosis),
    r.items.length > 0 && h('ol', {}, r.items.map(i => h('li', {}, h('strong', {}, i.name), h('div', {}, [i.dose, i.when, i.days].filter(Boolean).join(', '))))),
    r.advice && h('p', { class: 'advice' }, h('strong', {}, 'Advice: '), r.advice),
    h('p', { class: 'sign' }, 'Signature'));
}
function viewRx(id) {
  const r = rxOf(id);
  if (r) modal('Prescription', [rxSheet(r), h('div', { class: 'foot' }, btn('Close', closeDlg), btn('Print or save as PDF', () => printRx(r), 'primary'))]);
}
function printRx(r) {
  const title = document.title;
  $('#sheet').replaceChildren(rxSheet(r));
  document.body.classList.add('rxprint');
  document.title = `Prescription ${r.date}`;
  addEventListener('afterprint', () => { document.body.classList.remove('rxprint'); document.title = title; }, { once: true });
  print();
}
