/* Scheduling rules and data checks. No DOM here, so it can be tested on its own. */
(function (root) {
  'use strict';
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const monday = s => addDays(s, -((parse(s).getDay() + 6) % 7));
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const toTime = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const time12 = m => `${Math.floor(m / 60) % 12 || 12}:${pad(m % 60)} ${m < 720 ? 'am' : 'pm'}`;

  const STATUS = ['requested', 'booked', 'arrived', 'in', 'done', 'noshow', 'cancelled'];
  const TYPES = ['New visit', 'Follow-up', 'Procedure', 'Emergency'];

  const blank = () => ({
    v: 1,
    settings: {
      clinic: 'My clinic', doctor: '', quals: '', reg: '', slot: 15, days: [1, 2, 3, 4, 5, 6],
      sessions: [['09:00', '13:00'], ['17:00', '20:00']], cc: '91'
    },
    closed: [], patients: [], appts: [], rx: []
  });

  const holds = a => a.status !== 'cancelled' && a.status !== 'noshow';
  const onDay = (db, date) => db.appts.filter(a => a.date === date)
    .sort((a, b) => a.start - b.start || a.id.localeCompare(b.id));
  const isOpen = (db, date) =>
    db.settings.days.includes(parse(date).getDay()) && !db.closed.includes(date);
  const clashes = (db, date, start, dur, exceptId) => onDay(db, date)
    .filter(a => holds(a) && a.id !== exceptId && a.start < start + dur && start < a.start + a.dur);

  /* Free start times on a day for a visit of `dur` minutes. `after` hides times before it. */
  function freeStarts(db, date, dur, exceptId, after = -1) {
    if (!isOpen(db, date)) return [];
    const out = [];
    for (const [s, e] of db.settings.sessions)
      for (let t = toMin(s); t + dur <= toMin(e); t += db.settings.slot)
        if (t >= after && !clashes(db, date, t, dur, exceptId).length) out.push(t);
    return out;
  }
  function nextFree(db, date, dur, now) {
    for (let i = 0; i < 120; i++) {
      const d = addDays(date, i);
      if (d < now.date) continue;
      const f = freeStarts(db, d, dur, null, d === now.date ? now.min : -1);
      if (f.length) return { date: d, start: f[0] };
    }
    return null;
  }
  const waiting = (db, date) => onDay(db, date).filter(a => a.status === 'arrived')
    .sort((a, b) => (b.type === 'Emergency') - (a.type === 'Emergency') || a.start - b.start);

  /* Number for a wa.me link, or '' if the phone can't be a full number. */
  function waNumber(phone, cc) {
    let d = phone.replace(/\D/g, '');
    if (phone.trim().startsWith('+')) return d.length >= 8 && d.length <= 15 ? d : '';
    if (d.startsWith('00')) return d.slice(2);
    d = d.replace(/^0/, '');
    if (d.length < 7) return '';
    return d.length > 10 && d.startsWith(cc) ? d : cc + d;
  }

  const isDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && iso(parse(s)) === s;
  const isTime = s => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
  const int = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
  const str = v => (typeof v === 'string' ? v : '');

  /* Returns '' if the hours make sense, else what to fix. */
  function sessionsProblem(ss) {
    if (!ss.length) return 'Add at least one session.';
    for (const [s, e] of ss) {
      if (!isTime(s) || !isTime(e)) return 'Give each session a start and an end time.';
      if (toMin(s) >= toMin(e)) return 'Each session must end after it starts.';
    }
    if (ss.length > 1 && toMin(ss[1][0]) < toMin(ss[0][1])) return 'The second session must start after the first one ends.';
    return '';
  }

  const fixPatient = (p, id) => p && str(p.name) ? { id, name: p.name, phone: str(p.phone), age: str(p.age),
    account: p.account === true, notes: str(p.notes), allergies: str(p.allergies) } : null;
  const fixAppt = (a, id) => a && typeof a.pid === 'string' && isDate(a.date) && int(a.start, 0, 1439) &&
    int(a.dur, 5, 1440) && STATUS.includes(a.status) ? { id, pid: a.pid, date: a.date, start: a.start, dur: a.dur,
      status: a.status, type: TYPES.includes(a.type) ? a.type : TYPES[0], reason: str(a.reason),
      arrivedAt: Number.isFinite(a.arrivedAt) ? a.arrivedAt : null } : null;
  const fixRx = (r, id) => r && typeof r.pid === 'string' && isDate(r.date) && Array.isArray(r.items) &&
    r.items.every(i => i && str(i.name)) ? { id, pid: r.pid, date: r.date, diagnosis: str(r.diagnosis),
      items: r.items.map(i => ({ name: i.name, dose: str(i.dose), when: str(i.when), days: str(i.days) })),
      advice: str(r.advice), doctor: str(r.doctor), quals: str(r.quals), reg: str(r.reg) } : null;
  function fixMain(raw) {
    const s = raw && raw.settings;
    if (!s || !Array.isArray(s.sessions) || !Array.isArray(s.days) || !int(s.slot, 5, 120)) return null;
    // Firestore can't hold lists inside lists, so stored sessions are {from, to}.
    const sessions = s.sessions.map(x => (Array.isArray(x) ? [x[0], x[1]] : [x && x.from, x && x.to]));
    if (sessionsProblem(sessions)) return null;
    return { settings: { clinic: str(s.clinic), doctor: str(s.doctor), quals: str(s.quals), reg: str(s.reg), slot: s.slot, days: s.days.filter(d => int(d, 0, 6)),
      sessions, cc: str(s.cc).replace(/\D/g, '') }, closed: (Array.isArray(raw.closed) ? raw.closed : []).filter(isDate) };
  }

  /* Checks an imported or stored book and returns a clean copy. Throws if anything is wrong with it. */
  function clean(raw) {
    const bad = () => { throw new Error('This file is not a clinic schedule backup.'); };
    const main = raw && raw.v === 1 && fixMain(raw);
    if (!main || !Array.isArray(raw.patients) || !Array.isArray(raw.appts)) bad();
    const okId = x => x && typeof x.id === 'string' && /^[\w-]{1,128}$/.test(x.id);
    const patients = raw.patients.map(p => (okId(p) && fixPatient(p, p.id)) || bad());
    const ids = new Set(patients.map(p => p.id));
    const appts = raw.appts.map(a => (okId(a) && ids.has(a.pid) && fixAppt(a, a.id)) || bad());
    // Backups made before prescriptions were added have no rx list.
    const rx = (Array.isArray(raw.rx) ? raw.rx : []).map(r => (okId(r) && ids.has(r.pid) && fixRx(r, r.id)) || bad());
    if (ids.size !== patients.length || [appts, rx].some(l => new Set(l.map(x => x.id)).size !== l.length)) bad();
    return { v: 1, ...main, patients, appts, rx };
  }

  /* The book as separate records, keyed by where each one is stored, and back again. */
  function flatten(db) {
    const { sessions, ...rest } = db.settings;
    const out = { 'clinic/main': { settings: { ...rest, sessions: sessions.map(([from, to]) => ({ from, to })) }, closed: [...db.closed] } };
    for (const { id, notes, allergies, ...p } of db.patients) {
      out['patients/' + id] = { ...p };
      if (notes || allergies) out['notes/' + id] = { text: notes, allergies };
    }
    for (const { id, ...a } of db.appts) out['appts/' + id] = { ...a };
    for (const { id, ...r } of db.rx) out['rx/' + id] = { ...r };
    return out;
  }
  /* Skips records it can't use, so one bad record can't take down the whole schedule. */
  function unflatten(map) {
    const db = { ...blank(), ...fixMain(map['clinic/main']) };
    for (const [k, v] of Object.entries(map)) {
      const [kind, id] = k.split('/');
      if (kind === 'patients') { const n = map['notes/' + id] || {}, p = fixPatient({ ...v, notes: n.text, allergies: n.allergies }, id); if (p) db.patients.push(p); }
      if (kind === 'appts') { const a = fixAppt(v, id); if (a) db.appts.push(a); }
      if (kind === 'rx') { const r = fixRx(v, id); if (r) db.rx.push(r); }
    }
    const ids = new Set(db.patients.map(p => p.id));
    db.appts = db.appts.filter(a => ids.has(a.pid));
    db.rx = db.rx.filter(r => ids.has(r.pid));
    return db;
  }
  /* Records that differ between two flattened books; null means removed. */
  function diff(a, b) {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
      if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out[k] = b[k] || null;
    return out;
  }
  function patch(db, changes) {
    const map = flatten(db);
    for (const [k, v] of Object.entries(changes)) if (v) map[k] = v; else delete map[k];
    return unflatten(map);
  }

  /* Taken times by date, without names: the only part of the schedule patients can see. */
  function busyDays(db, from) {
    const out = {};
    for (const a of db.appts) if (a.date >= from && holds(a)) (out[a.date] = out[a.date] || []).push({ start: a.start, dur: a.dur });
    for (const d in out) out[d].sort((x, y) => x.start - y.start || x.dur - y.dur);
    return out;
  }

  const api = { iso, parse, addDays, monday, toMin, toTime, time12, STATUS, TYPES, blank, holds, onDay,
    isOpen, clashes, freeStarts, nextFree, waiting, waNumber, sessionsProblem, clean, flatten, unflatten, diff, patch, busyDays };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(typeof window === 'undefined' ? globalThis : window);
