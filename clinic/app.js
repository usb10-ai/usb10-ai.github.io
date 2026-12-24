'use strict';
const C = Core;
const DEMO = new URLSearchParams(location.search).get('demo'); // 'doctor' or 'patient'
const $ = s => document.querySelector(s);
const LABEL = { requested: 'Requested', booked: 'Booked', arrived: 'Waiting', in: 'With doctor', done: 'Seen', noshow: 'No-show', cancelled: 'Cancelled' };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

let db = C.blank(), store = null, role = '', me = '', problem = '', stale = false, view = 'day', date = C.iso(new Date()), query = '', toastTimer;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const now = () => { const d = new Date(); return { date: C.iso(d), min: d.getHours() * 60 + d.getMinutes() }; };
const fmt = (s, o = { weekday: 'long', day: 'numeric', month: 'long' }) => C.parse(s).toLocaleDateString('en-IN', o);
const short = s => fmt(s, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const patient = id => db.patients.find(p => p.id === id);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* Build elements; text always goes in as text, never as HTML. */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false && k !== ''));
  return el;
}
const btn = (text, onclick, cls, more) => h('button', { type: 'button', class: cls, onclick, ...more }, text);
const field = (label, el, cls = '') => h('label', { class: 'f ' + cls }, label, el);
function select(options, value) {
  const s = h('select', {}, options.map(([v, t]) => h('option', { value: v }, t)));
  s.value = value; return s;
}

/* ---------- changes ---------- */
/* Apply a change, send only the records it touched, and offer to undo just those. */
function change(message, fn) {
  const before = C.flatten(db);
  fn();
  const now = C.flatten(db);
  write(C.diff(before, now));
  toast(message, () => { write(C.diff(now, before)); toast('Undone'); });
}
function write(changes) {
  db = C.patch(db, changes);
  store.write(changes).catch(e => {
    console.warn(e);
    toast('That change could not be saved. Check your connection and try again.');
  });
  render();
}
/* New data arrived. Don't redraw over a field someone is typing in; catch up when they leave it. */
function incoming(next) {
  db = next;
  if (view === 'settings' || $('#main').contains(document.activeElement) && document.activeElement.matches('input,select,textarea')) stale = true;
  else render();
}
function toast(message, undo) {
  clearTimeout(toastTimer);
  const box = $('#toast');
  box.replaceChildren(h('div', {}, message, undo && btn('Undo', undo)));
  toastTimer = setTimeout(() => box.replaceChildren(), 7000);
}

/* ---------- status ---------- */
function setStatus(a, status) {
  if (C.holds({ status }) && (!C.holds(a) || a.status === 'requested')) {
    // Two requests for one time don't block each other; a confirmed visit does.
    const c = C.clashes(db, a.date, a.start, a.dur, a.id).filter(x => x.status !== 'requested');
    if (c.length) { openForm({ appt: a, restore: true }); return; }
  }
  const name = patient(a.pid).name;
  const text = { booked: a.status === 'requested' ? `${name} confirmed` : `${name} set back to booked`, arrived: `${name} is waiting`, in: `${name} is with the doctor`,
    done: `${name} marked as seen`, noshow: `${name} marked as a no-show`, cancelled: `${name}'s visit cancelled` }[status];
  change(text, () => {
    // One patient with the doctor at a time: calling the next one finishes the last.
    if (status === 'in') db.appts.forEach(x => { if (x.date === a.date && x.status === 'in') x.status = 'done'; });
    const x = db.appts.find(y => y.id === a.id);
    if (!x) return;
    if (status === 'arrived') x.arrivedAt = Date.now();
    x.status = status;
  });
}

/* ---------- views ---------- */
function render() {
  stale = false;
  const s = db.settings, doc = role === 'doctor';
  $('#clinicName').textContent = role ? s.clinic || 'My clinic' : 'Clinic appointments';
  $('#doctorName').textContent = role ? s.doctor : '';
  $('#newBtn').hidden = !doc;
  $('#outBtn').hidden = !role;
  $('#outBtn').textContent = DEMO ? 'Exit practice' : 'Sign out';
  $('#tabs').replaceChildren(...(!doc ? [] : [['day', 'Day'], ['week', 'Week'], ['patients', 'Patients'], ['settings', 'Settings']])
    .map(([v, t]) => btn(t, () => { view = v; render(); }, '', { 'aria-current': view === v ? 'page' : null })));
  $('#notice').replaceChildren(...[
    DEMO && h('div', {}, 'Practice clinic with made-up patients, kept in this browser. ',
      h('a', { href: doc ? '?demo=patient' : '?demo=doctor' }, doc ? 'Switch to the patient view' : 'Switch to the doctor view')),
    problem && h('div', { role: 'alert' }, problem)].filter(Boolean));
  $('#main').replaceChildren(...(!role ? loginView() : !doc ? patientHome() :
    { day: dayView, week: weekView, patients: patientsView, settings: settingsView }[view]()));
}
const go = (d, v = 'day') => { date = d; view = v; render(); };

function dateBar(title, step) {
  return h('div', { class: 'bar' }, h('h1', {}, title),
    btn('Previous', () => go(C.addDays(date, -step), view)),
    btn('Today', () => go(now().date, view)),
    btn('Next', () => go(C.addDays(date, step), view)),
    h('input', { type: 'date', value: date, 'aria-label': 'Go to date', onchange: e => e.target.value && go(e.target.value, view) }));
}

function dayView() {
  const n = now(), open = C.isOpen(db, date), list = C.onDay(db, date), today = date === n.date;
  const active = list.filter(C.holds), off = list.filter(a => !C.holds(a));
  const agenda = h('section', { class: 'panel agenda', 'aria-label': 'Appointments' });
  const free = open ? C.freeStarts(db, date, db.settings.slot) : [];
  const usable = t => date > n.date || (today && t >= n.min);

  const addItems = (from, to) => {
    const items = [...active.filter(a => a.start >= from && a.start < to).map(a => ({ t: a.start, a })),
      ...free.filter(t => t >= from && t < to).map(t => ({ t }))].sort((x, y) => x.t - y.t);
    let run = null;
    for (const i of items) {
      if (i.a) { agenda.append(apptRow(i.a, n)); run = null; continue; }
      if (!usable(i.t)) continue;
      if (!run) { run = h('div', { class: 'chips' }); agenda.append(h('div', { class: 'free' }, h('span', {}, 'Free'), run)); }
      run.append(btn(C.time12(i.t), () => openForm({ date, start: i.t }), '', { 'aria-label': 'Book ' + C.time12(i.t) }));
    }
    return items.length;
  };
  if (open) {
    let cursor = 0;
    const extra = (from, to) => {
      const x = active.filter(a => a.start >= from && a.start < to);
      if (x.length) agenda.append(h('div', { class: 'session' }, 'Outside clinic hours'), ...x.map(a => apptRow(a, n)));
    };
    for (const [s, e] of db.settings.sessions) {
      const from = C.toMin(s), to = C.toMin(e);
      extra(cursor, from);
      const left = free.filter(t => t >= from && t < to && usable(t)).length;
      agenda.append(h('div', { class: 'session' }, h('span', { class: 'num' }, `${C.time12(from)} to ${C.time12(to)}`),
        h('span', {}, left ? plural(left, 'free slot') : 'No free slots')));
      addItems(from, to);
      cursor = to;
    }
    extra(cursor, 1440);
  } else {
    agenda.append(h('div', { class: 'empty' }, h('p', {}, 'The clinic is closed on this day.'),
      db.closed.includes(date) && btn('Reopen this day', toggleClosed)), ...active.map(a => apptRow(a, n)));
  }
  if (off.length) agenda.append(h('div', { class: 'session' }, 'Cancelled and no-show'), ...off.map(a => apptRow(a, n)));

  const side = h('aside', { class: 'side' });
  const asks = db.appts.filter(a => a.status === 'requested' && a.date >= n.date).sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
  if (asks.length) side.append(requestsPanel(asks));
  if (today) side.append(roomPanel(n));
  if (!db.patients.length) side.append(h('section', { class: 'panel pad' }, h('h2', {}, 'Getting started'),
    h('p', { class: 'muted' }, 'Set your hours in Settings. Patients can then ask for a time from their own login, or you can pick a free time to book one yourself.')));
  const seen = active.filter(a => a.status === 'done').length;
  side.append(h('section', { class: 'panel pad' }, h('h2', {}, `${plural(active.length, 'visit')}, ${seen} seen`),
    h('div', { class: 'bar', style: 'margin:.7rem 0 0' }, btn('Print list', () => print()),
      open && date >= n.date && btn('Close this day', toggleClosed))));
  return [dateBar(fmt(date) + (today ? ', today' : ''), 1), h('div', { class: 'day' }, agenda, side)];
}

function requestsPanel(asks) {
  return h('section', { class: 'panel pad', 'aria-label': 'Requests' }, h('h2', {}, plural(asks.length, 'request') + ' to confirm'),
    h('ul', { class: 'hist' }, asks.map(a => h('li', {}, h('strong', {}, patient(a.pid).name),
      h('div', { class: 'num' }, `${fmt(a.date, { weekday: 'short', day: 'numeric', month: 'short' })}, ${C.time12(a.start)}`),
      h('div', { class: 'muted' }, [a.type, a.reason].filter(Boolean).join(' · ')),
      h('div', { class: 'foot', style: 'justify-content:flex-start;margin-top:.4rem' },
        btn('Confirm', () => setStatus(a, 'booked')), btn('Decline', () => setStatus(a, 'cancelled'), 'danger'))))));
}

function toggleClosed() {
  const d = date, closing = !db.closed.includes(d);
  const left = C.onDay(db, d).filter(a => a.status === 'booked' || a.status === 'requested').length;
  change(closing ? `Day closed${left ? `. ${plural(left, 'visit')} still to move` : ''}` : 'Day reopened',
    () => { db.closed = closing ? [...db.closed, d] : db.closed.filter(x => x !== d); });
}

function apptRow(a, n) {
  const p = patient(a.pid);
  const late = a.status === 'booked' && a.date === n.date && n.min > a.start + 10;
  const past = a.date < n.date, today = a.date === n.date;
  const acts = [];
  if (a.status === 'requested') acts.push(btn('Confirm', () => setStatus(a, 'booked')));
  if (a.status === 'booked') {
    if (today) acts.push(btn('Arrived', () => setStatus(a, 'arrived')));
    if (late || past) acts.push(btn('No-show', () => setStatus(a, 'noshow')));
    if (past) acts.push(btn('Seen', () => setStatus(a, 'done')));
  }
  if (a.status === 'arrived') acts.push(btn('Call in', () => setStatus(a, 'in')));
  if (a.status === 'in') acts.push(btn('Finish', () => setStatus(a, 'done')));
  if (a.status === 'in' || a.status === 'done') acts.push(btn(rxOf(a.id) ? 'Prescription' : 'Write prescription', () => openRx(a)));
  if (a.status === 'done') acts.push(btn('Book follow-up', () => followUp(a)));
  if (!C.holds(a)) acts.push(btn('Restore', () => setStatus(a, 'booked')));
  const tag = late ? h('span', { class: 'tag late' }, 'Late') :
    a.status !== 'booked' && h('span', { class: 'tag ' + a.status }, LABEL[a.status]);
  return h('div', { class: `row ${a.status}${C.holds(a) ? '' : ' off'}` },
    h('div', { class: 't num' }, C.time12(a.start), h('small', {}, `${a.dur} min`)),
    h('div', { class: 'who' }, btn(p.name, () => openForm({ appt: a })), tag,
      h('div', {}, [a.type, a.reason, p.phone].filter(Boolean).join(' · '))),
    h('div', { class: 'acts' }, acts));
}

function roomPanel(n) {
  const list = C.onDay(db, n.date), cur = list.find(a => a.status === 'in'), wait = C.waiting(db, n.date);
  const next = wait[0];
  const box = h('section', { class: 'panel pad now', 'aria-label': 'Waiting room' });
  if (cur) box.append(h('h2', {}, 'With doctor'), h('div', { class: 'name' }, patient(cur.pid).name),
    h('div', { class: 'muted' }, [cur.type, cur.reason].filter(Boolean).join(' · ')));
  if (cur) box.append(btn(rxOf(cur.id) ? 'Edit prescription' : 'Write prescription', () => openRx(cur), '', { style: 'width:100%;margin-top:.8rem' }));
  if (next) box.append(btn(`${cur ? 'Finish and call' : 'Call'} ${patient(next.pid).name}`, () => setStatus(next, 'in'), 'primary', { style: 'white-space:normal' }));
  else if (cur) box.append(btn('Finish visit', () => setStatus(cur, 'done'), 'primary'));
  box.append(h('h2', { style: cur || next ? 'margin-top:1rem' : null }, wait.length ? `${wait.length} waiting` : 'Nobody is waiting'));
  if (wait.length) box.append(h('ol', { class: 'queue' }, wait.map(a => h('li', {}, h('span', {}, patient(a.pid).name),
    h('span', { class: 'num' }, a.arrivedAt ? `${Math.max(0, Math.floor((Date.now() - a.arrivedAt) / 60000))} min` : '')))));
  box.append(btn('Add walk-in', () => openForm({ walkin: true }), '', { style: 'width:100%;margin-top:.8rem' }));
  return box;
}

function weekView() {
  const n = now(), mon = C.monday(date), sun = C.addDays(mon, 6), o = { day: 'numeric', month: 'short' };
  return [dateBar(`${fmt(mon, o)} to ${fmt(sun, { ...o, year: 'numeric' })}`, 7), h('div', { class: 'week' },
    Array.from({ length: 7 }, (_, i) => {
      const d = C.addDays(mon, i), list = C.onDay(db, d).filter(C.holds);
      const free = d < n.date ? 0 : C.freeStarts(db, d, db.settings.slot, null, d === n.date ? n.min : -1).length;
      const sub = !C.isOpen(db, d) ? 'Closed' : d < n.date ? plural(list.length, 'visit') : `${list.length} booked, ${free} free`;
      return h('section', { class: 'panel wd' + (d === n.date ? ' today' : '') },
        btn([h('strong', {}, fmt(d, { weekday: 'short', day: 'numeric' })), h('small', {}, sub)], () => go(d)),
        list.length > 0 && h('ul', {}, list.map(a => h('li', {}, btn([h('b', {}, C.time12(a.start)), patient(a.pid).name], () => openForm({ appt: a }))))));
    }))];
}

function patientsView() {
  const n = now(), box = h('div', { class: 'panel' });
  const draw = () => {
    const q = query.trim().toLowerCase(), digits = q.replace(/\D/g, '');
    const list = db.patients.filter(p => !q || p.name.toLowerCase().includes(q) || (digits && p.phone.replace(/\D/g, '').includes(digits)))
      .sort((a, b) => a.name.localeCompare(b.name));
    box.replaceChildren(list.length ? h('ul', { class: 'plist' }, list.map(p => {
      const v = db.appts.filter(a => a.pid === p.id).sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
      const next = v.find(a => a.status === 'booked' && a.date >= n.date), last = v.filter(a => a.status === 'done').pop();
      return h('li', {}, btn([h('strong', {}, p.name), h('span', { class: 'num' }, p.phone || 'No phone'),
        h('span', { class: 'muted' }, next ? `Next visit ${short(next.date)}` : last ? `Last seen ${short(last.date)}` : 'No visits yet')], () => openPatient(p.id)));
    })) : h('div', { class: 'empty' }, q ? 'No patient matches that name or phone.' : 'Patients appear here once you book them.'));
  };
  draw();
  return [h('div', { class: 'bar' }, h('h1', {}, 'Patients'),
    h('input', { type: 'search', placeholder: 'Search name or phone', 'aria-label': 'Search patients', style: 'max-width:320px', value: query,
      oninput: e => { query = e.target.value; draw(); } })), box];
}

function settingsView() {
  const s = db.settings, two = s.sessions[1];
  const clinic = h('input', { value: s.clinic, maxlength: 80 }), doctor = h('input', { value: s.doctor, maxlength: 80, placeholder: 'Dr. …' });
  const quals = h('input', { value: s.quals, maxlength: 120, placeholder: 'MBBS, MD' }), reg = h('input', { value: s.reg, maxlength: 60 });
  const slots = [...new Set([5, 10, 15, 20, 30, 45, 60, s.slot])].sort((a, b) => a - b);
  const slot = select(slots.map(x => [x, `${x} minutes`]), s.slot);
  const cc = h('input', { value: s.cc, inputmode: 'numeric', maxlength: 4 });
  const days = [1, 2, 3, 4, 5, 6, 0].map(d => { const c = h('input', { type: 'checkbox', value: d }); c.checked = s.days.includes(d); return c; });
  const t = v => h('input', { type: 'time', value: v });
  const a1 = t(s.sessions[0][0]), a2 = t(s.sessions[0][1]), b1 = t(two ? two[0] : ''), b2 = t(two ? two[1] : '');
  const err = h('p', { class: 'err', role: 'alert' });
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: restore });
  const form = h('form', { class: 'panel pad', onsubmit: e => {
    e.preventDefault();
    const sessions = [[a1.value, a2.value]];
    if (b1.value || b2.value) sessions.push([b1.value, b2.value]);
    const picked = days.filter(c => c.checked).map(c => +c.value);
    err.textContent = C.sessionsProblem(sessions) || (picked.length ? '' : 'Choose at least one working day.');
    if (err.textContent) return;
    change('Settings saved', () => { db.settings = { clinic: clinic.value.trim(), doctor: doctor.value.trim(), quals: quals.value.trim(), reg: reg.value.trim(), slot: +slot.value, days: picked, sessions, cc: cc.value.replace(/\D/g, '') }; });
  } }, h('h2', {}, 'Clinic and hours'),
    h('div', { class: 'grid' }, field('Clinic name', clinic), field('Doctor', doctor), field('Qualifications', quals), field('Registration number', reg),
      field('First session starts', a1), field('Ends', a2),
      field('Second session starts (optional)', b1), field('Ends', b2),
      field('Slot length', slot), field('Country code for WhatsApp', cc)),
    h('div', { class: 'days', role: 'group', 'aria-label': 'Working days' }, days.map(c => h('label', { class: 'check' }, c, DAYS[c.value]))),
    err, h('div', { class: 'foot' }, h('button', { class: 'primary', type: 'submit' }, 'Save settings')));
  return [h('div', { class: 'bar' }, h('h1', {}, 'Settings')), h('div', { class: 'settings' }, form,
    h('section', { class: 'panel pad' }, h('h2', {}, 'Backup'),
      h('p', { class: 'muted' }, 'A backup holds every patient\'s details and visits. Keep the file somewhere private.'),
      h('div', { class: 'foot', style: 'justify-content:flex-start' }, btn('Download backup', backup), btn('Restore from backup', () => file.click()), file)))];
}
function backup() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(db, null, 1)], { type: 'application/json' }));
  h('a', { href: url, download: `clinic-backup-${now().date}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
async function restore(e) {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  let next;
  try { if (f.size > 2e7) throw 0; next = C.clean(JSON.parse(await f.text())); }
  catch { toast('That file is not a clinic schedule backup. Nothing was changed.'); return; }
  modal('Replace this schedule?', [
    h('p', {}, `The backup has ${plural(next.patients.length, 'patient')} and ${plural(next.appts.length, 'visit')}. It replaces the ${plural(db.patients.length, 'patient')} and ${plural(db.appts.length, 'visit')} here now.`),
    h('div', { class: 'foot' }, btn('Keep current', closeDlg),
      btn('Replace schedule', () => { closeDlg(); change('Backup restored', () => { db = next; }); }, 'primary'))]);
}

/* ---------- dialogs ---------- */
function modal(title, kids, cls = '') {
  const d = $('#dlg');
  d.className = cls; d.oncancel = null;
  d.replaceChildren(h('div', { class: 'dl' }, h('h1', { id: 'dlgTitle' }, title), ...kids));
  if (!d.open) d.showModal();
}
const closeDlg = () => $('#dlg').close();
function followUp(a) {
  openForm({ pid: a.pid, date: C.addDays(now().date, 7), type: 'Follow-up' });
}

function openForm({ appt, date: d0, start, pid, type: t0, walkin, restore: restoring } = {}) {
  const n = now(), slot = db.settings.slot;
  let chosen = patient(appt ? appt.pid : pid) || null;
  let dirtyTime = !!restoring, confirmed = '';
  const name = h('input', { value: chosen ? chosen.name : '', required: true, maxlength: 100, autocomplete: 'off' });
  const phone = h('input', { type: 'tel', value: chosen ? chosen.phone : '', maxlength: 20, autocomplete: 'off' });
  const age = h('input', { value: chosen ? chosen.age : '', inputmode: 'numeric', maxlength: 3, autocomplete: 'off' });
  const reason = h('input', { value: appt ? appt.reason : '', maxlength: 200, autocomplete: 'off' });
  const type = select(C.TYPES.map(t => [t, t]), appt ? appt.type : t0 || C.TYPES[0]);
  const durs = [...new Set([1, 2, 3, 4, 6, 8].map(k => k * slot).concat(appt ? appt.dur : []))].sort((a, b) => a - b);
  const dur = select(durs.map(x => [x, `${x} min`]), appt ? appt.dur : slot);
  const first = appt || (start != null ? { date: d0, start } :
    C.nextFree(db, walkin ? n.date : d0 || (date > n.date ? date : n.date), slot, n)) || { date: n.date, start: n.min };
  const day = h('input', { type: 'date', value: walkin ? n.date : first.date, required: true });
  const time = h('select', { 'aria-label': 'Time' }), other = h('input', { type: 'time', 'aria-label': 'Other time' });
  const hint = h('p', { class: 'muted' }), err = h('p', { class: 'err', role: 'alert' }), sugg = h('div', { class: 'sugg full' });
  other.value = C.toTime(walkin ? n.min : first.start);

  function fillTimes(want) {
    if (!day.value) return;
    const f = C.freeStarts(db, day.value, +dur.value, appt && appt.id, day.value === n.date && !appt ? n.min : -1);
    time.replaceChildren(...f.map(t => h('option', { value: t }, C.time12(t))), h('option', { value: 'other' }, 'Other time…'));
    time.value = f.includes(want) ? want : appt && !dirtyTime ? 'other' : f.length ? f[0] : 'other';
    other.hidden = time.value !== 'other';
    hint.textContent = !C.isOpen(db, day.value) ? 'The clinic is closed on this day.' : f.length ? '' : 'No free time long enough on this day.';
    hint.hidden = !hint.textContent;
  }
  fillTimes(first.start);
  const refill = () => { dirtyTime = true; confirmed = ''; fillTimes(+time.value); };
  day.onchange = refill;
  dur.onchange = refill;
  time.onchange = () => { other.hidden = time.value !== 'other'; };
  type.onchange = () => { if (type.value === 'Procedure' && +dur.value === slot) { dur.value = slot * 2; refill(); } };

  function choose(p) { chosen = p; name.value = p.name; phone.value = p.phone; age.value = p.age; sugg.replaceChildren(); reason.focus(); }
  if (!appt) name.oninput = () => {
    if (chosen) { chosen = null; phone.value = ''; age.value = ''; }
    const q = name.value.trim().toLowerCase();
    sugg.replaceChildren(...(q.length < 2 ? [] : db.patients.filter(p => p.name.toLowerCase().includes(q)).slice(0, 4)
      .map(p => btn([h('span', {}, p.name), h('span', { class: 'num' }, p.phone)], () => choose(p)))));
  };

  const cancelBtn = appt && C.holds(appt) && appt.status !== 'done' && btn('Cancel visit', () => { closeDlg(); setStatus(appt, 'cancelled'); }, 'danger left');
  const wa = appt && appt.status === 'booked' && appt.date >= n.date && C.waNumber(chosen.phone, db.settings.cc);
  const msg = wa && `Hello ${chosen.name}, this is a reminder of your appointment${db.settings.doctor ? ' with ' + db.settings.doctor : ''}${db.settings.clinic ? ' at ' + db.settings.clinic : ''} on ${fmt(appt.date)} at ${C.time12(appt.start)}.`;
  const submitText = appt ? 'Save changes' : walkin ? 'Add to waiting room' : 'Book visit';
  const submit = h('button', { class: 'primary', type: 'submit' }, submitText);
  const form = h('form', { class: 'dl', style: 'padding:0', oninput: () => { confirmed = ''; submit.textContent = submitText; err.textContent = ''; }, onsubmit: e => {
    e.preventDefault();
    const nm = name.value.trim(), ph = phone.value.trim();
    if (!nm) { err.textContent = 'Enter the patient\'s name.'; name.focus(); return; }
    if (ph && !/^[+\d][\d\s()-]{5,}$/.test(ph)) { err.textContent = 'Check the phone number.'; phone.focus(); return; }
    if (time.value === 'other' && !other.value) { err.textContent = 'Choose a time.'; other.focus(); return; }
    const st = time.value === 'other' ? C.toMin(other.value) : +time.value, len = +dur.value, dt = day.value;
    const moved = !appt || appt.date !== dt || appt.start !== st || appt.dur !== len || restoring;
    if (moved) {
      const c = C.clashes(db, dt, st, len, appt && appt.id);
      const why = c.length ? `This overlaps ${c.map(a => `${patient(a.pid).name} at ${C.time12(a.start)}`).join(' and ')}.` :
        !walkin && (dt < n.date || (dt === n.date && st < n.min)) ? 'This time has already passed.' :
        !C.isOpen(db, dt) ? 'The clinic is closed on this day.' : '';
      const sig = [dt, st, len].join();
      if (why && confirmed !== sig) {
        confirmed = sig; err.textContent = why + ' Change the time, or press the button again to book it anyway.';
        submit.textContent = 'Book anyway'; return;
      }
    }
    closeDlg();
    if (walkin || !appt) { date = dt; if (view !== 'week') view = 'day'; }
    change(appt ? `${nm}'s visit updated` : `${nm} booked for ${fmt(dt, { weekday: 'short', day: 'numeric', month: 'short' })} at ${C.time12(st)}`, () => {
      // Families share phones, so an existing patient matches only on name and phone together.
      const digits = s => s.replace(/\D/g, '');
      let p = chosen && patient(chosen.id) ||
        ph && db.patients.find(x => x.name.toLowerCase() === nm.toLowerCase() && digits(x.phone) === digits(ph));
      if (!p) db.patients.push(p = { id: uid(), account: false, notes: '', allergies: '' });
      Object.assign(p, { name: nm, phone: ph, age: age.value.trim() || p.age || '' });
      const v = { date: dt, start: st, dur: len, type: type.value, reason: reason.value.trim() };
      if (appt) {
        const a = db.appts.find(x => x.id === appt.id);
        if (!a) return;
        // A visit moved to another day, or restored, starts again as booked.
        if (a.date !== dt || restoring) Object.assign(a, { status: 'booked', arrivedAt: null });
        Object.assign(a, v);
      } else db.appts.push({ id: uid(), pid: p.id, ...v, status: walkin && dt === n.date ? 'arrived' : 'booked', arrivedAt: walkin ? Date.now() : null });
    });
  } },
    h('div', { class: 'grid' }, field('Patient name', name, 'full'), sugg,
      field('Phone', phone), field('Age', age), field('Visit type', type), field('Length', dur),
      field('Date', day), h('div', { class: 'f' }, field('Time', time), other), field('Reason for visit', reason, 'full')),
    hint, err,
    appt && h('div', { class: 'foot', style: 'justify-content:flex-start' },
      wa && h('a', { class: 'btn', target: '_blank', rel: 'noopener noreferrer', href: `https://wa.me/${wa}?text=${encodeURIComponent(msg)}` }, 'Remind on WhatsApp'),
      ['arrived', 'in', 'done'].includes(appt.status) && !restoring && btn('Set back to booked', () => { closeDlg(); setStatus(appt, 'booked'); }),
      btn('Patient history', () => openPatient(appt.pid))),
    h('div', { class: 'foot' }, cancelBtn, btn('Close', closeDlg), submit));
  if (restoring) err.textContent = 'Another patient now has this time. Pick another for this visit.';
  modal(restoring ? 'Choose another time' : appt ? 'Edit visit' : walkin ? 'Add walk-in' : 'Book patient', [form]);
  (chosen ? reason : name).focus();
}

function openPatient(id) {
  const p = patient(id), visits = db.appts.filter(a => a.pid === id).sort((a, b) => b.date.localeCompare(a.date) || b.start - a.start);
  const name = h('input', { value: p.name, required: true, maxlength: 100 }), phone = h('input', { type: 'tel', value: p.phone, maxlength: 20 });
  const age = h('input', { value: p.age, inputmode: 'numeric', maxlength: 3 });
  const notes = h('textarea', { rows: 3, maxlength: 2000 }); notes.value = p.notes;
  const allergies = h('input', { value: p.allergies, maxlength: 300 });
  // A patient added by hand may later open an account: offer to join the two records.
  const digits = x => x.replace(/\D/g, '').slice(-10);
  const twins = p.account ? [] : db.patients.filter(x => x.id !== p.id && x.account &&
    (x.name.toLowerCase() === p.name.toLowerCase() || digits(p.phone).length > 6 && digits(x.phone) === digits(p.phone)));
  modal(p.name, [h('p', { class: 'muted' }, p.account ? 'Has a patient login.' : 'Added by the clinic, no patient login.'),
    twins.map(x => h('div', { class: 'join' }, h('span', {}, `${x.name} (${x.phone || 'no phone'}) has a patient login. Same person?`),
      btn('Join records', () => confirmJoin(p, x)))), h('form', { class: 'dl', style: 'padding:0', onsubmit: e => {
    e.preventDefault(); if (!name.value.trim()) return;
    closeDlg();
    change('Patient details saved', () => Object.assign(patient(id), { name: name.value.trim(), phone: phone.value.trim(), age: age.value.trim(), notes: notes.value.trim(), allergies: allergies.value.trim() }));
  } }, h('div', { class: 'grid' }, field('Name', name, 'full'), field('Phone', phone), field('Age', age), field('Allergies (only you see this)', allergies, 'full'), field('Notes (only you see this)', notes, 'full')),
    h('div', { class: 'foot' }, btn('Delete patient', () => confirmDelete(p, visits.length), 'danger left'), btn('Close', closeDlg),
      btn('Book visit', () => openForm({ pid: id })), h('button', { class: 'primary', type: 'submit' }, 'Save'))),
    h('div', {}, h('h2', { style: 'margin-bottom:.4rem' }, 'Visits'), visits.length ? h('ul', { class: 'hist' }, visits.map(a => h('li', {},
      h('span', { class: 'num' }, `${short(a.date)}, ${C.time12(a.start)}`), h('span', { class: 'tag ' + a.status }, LABEL[a.status]),
      h('div', { class: 'muted' }, [a.type, a.reason].filter(Boolean).join(' · ')),
      rxOf(a.id) && btn('View prescription', () => viewRx(a.id), 'link')))) : h('p', { class: 'muted' }, 'No visits yet.'))]);
}
function confirmJoin(p, x) {
  modal('Join these records?', [h('p', {}, `${plural(db.appts.filter(a => a.pid === p.id).length, 'visit')} of ${p.name} (${p.phone || 'no phone'}) and any prescriptions will move to the login of ${x.name} (${x.phone || 'no phone'}), who will be able to see them. Check with the patient first: anyone can sign up with any name and phone.`),
    h('div', { class: 'foot' }, btn('Keep separate', () => openPatient(p.id)), btn('Join records', () => {
      closeDlg(); change('Records joined', () => {
        const to = patient(x.id), from = patient(p.id);
        if (!to || !from) return;
        [...db.appts, ...db.rx].forEach(a => { if (a.pid === from.id) a.pid = to.id; });
        to.allergies = [to.allergies, from.allergies].filter(Boolean).join('; ');
        to.notes = [to.notes, from.notes].filter(Boolean).join('\n');
        db.patients = db.patients.filter(y => y.id !== from.id);
      });
    }, 'primary'))]);
}
function confirmDelete(p, n) {
  modal(`Delete ${p.name}?`, [h('p', {}, `This removes the patient, ${plural(n, 'visit')} and ${plural(db.rx.filter(r => r.pid === p.id).length, 'prescription')}.`),
    h('div', { class: 'foot' }, btn('Keep patient', () => openPatient(p.id)), btn('Delete patient', () => {
      closeDlg(); change(`${p.name} deleted`, () => { db.patients = db.patients.filter(x => x.id !== p.id); db.appts = db.appts.filter(a => a.pid !== p.id); db.rx = db.rx.filter(r => r.pid !== p.id); });
    }, 'danger'))]);
}
