// Run with: node --test clinic/core.test.js
const test = require('node:test'), assert = require('node:assert');
const C = require('./core.js');
const MON = '2027-01-04', SUN = '2027-01-03';
const appt = (id, start, dur, status = 'booked', date = MON, type = 'New visit') =>
  ({ id, pid: 'p', date, start, dur, status, type, reason: '', arrivedAt: null });
const book = (...appts) => ({ ...C.blank(), patients: [{ id: 'p', name: 'P', phone: '', age: '', account: false, notes: '', allergies: '' }], appts });

test('free starts respect sessions, visit length and existing visits', () => {
  const f = C.freeStarts(book(appt('a', 555, 30)), MON, 30);
  assert.ok(!f.includes(540) && !f.includes(555) && !f.includes(570) && f.includes(585));
  assert.ok(f.includes(750) && !f.includes(765)); // 30 minutes must end by 1 pm
});
test('cancelled and no-show visits free their time', () => {
  assert.ok(C.freeStarts(book(appt('a', 540, 15, 'cancelled'), appt('b', 555, 15, 'noshow')), MON, 30).includes(540));
});
test('back-to-back visits do not clash; a visit does not clash with itself', () => {
  const db = book(appt('a', 540, 15));
  assert.equal(C.clashes(db, MON, 555, 15).length, 0);
  assert.equal(C.clashes(db, MON, 545, 15).length, 1);
  assert.equal(C.clashes(db, MON, 545, 15, 'a').length, 0);
});
test('next free skips closed days and past times', () => {
  const db = book(); db.closed = [MON];
  assert.deepEqual(C.nextFree(db, SUN, 15, { date: SUN, min: 0 }), { date: '2027-01-05', start: 540 });
  assert.equal(C.nextFree(book(), MON, 15, { date: MON, min: 790 }).start, 1020);
});
test('emergencies are called first, then by appointment time', () => {
  const q = C.waiting(book(appt('a', 600, 15, 'arrived'), appt('b', 540, 15, 'arrived'), appt('c', 700, 15, 'arrived', MON, 'Emergency')), MON);
  assert.deepEqual(q.map(a => a.id), ['c', 'b', 'a']);
});
test('WhatsApp numbers', () => {
  assert.equal(C.waNumber('098765 43210', '91'), '919876543210');
  assert.equal(C.waNumber('919876543210', '91'), '919876543210');
  assert.equal(C.waNumber('9198765432', '91'), '919198765432');
  assert.equal(C.waNumber('+44 20 7946 0000', '91'), '442079460000');
  assert.equal(C.waNumber('', '91'), '');
});
test('backups survive a round trip and bad ones are refused', () => {
  const db = book(appt('a', 540, 15));
  assert.deepEqual(C.clean(JSON.parse(JSON.stringify(db))), db);
  for (const bad of [null, {}, { ...db, patients: [] }, book(appt('a', 540, 15, 'odd')), book(appt('a', 540, 15), appt('a', 600, 15)), book(appt('a', 540, 15, 'booked', '2027-02-31'))])
    assert.throws(() => C.clean(bad));
});
test('week starts on Monday, across a year end', () => {
  assert.equal(C.monday(SUN), '2026-12-28'); assert.equal(C.monday(MON), MON);
});
test('a change touches only its own records, and undo leaves newer ones alone', () => {
  const db = book(appt('a', 540, 15)), before = C.flatten(db);
  db.appts[0].status = 'arrived';
  const after = C.flatten(db);
  assert.deepEqual(Object.keys(C.diff(before, after)), ['appts/a']);
  const newer = C.patch(db, { 'appts/b': { ...appt('b', 600, 15) } });
  const undone = C.patch(newer, C.diff(after, before));
  assert.deepEqual(undone.appts.map(a => [a.id, a.status]).sort(), [['a', 'booked'], ['b', 'booked']]);
});
test('unusable stored records are skipped', () => {
  const db = C.unflatten({ 'patients/p': { name: 'P' }, 'appts/x': { pid: 'p', date: '9999-99-99' }, 'appts/y': appt('y', 540, 15) });
  assert.deepEqual(db.appts.map(a => a.id), ['y']);
});
test('published busy times carry no patient details', () => {
  assert.deepEqual(C.busyDays(book(appt('a', 600, 15), appt('b', 540, 15), appt('c', 700, 15, 'cancelled')), MON),
    { [MON]: [{ start: 540, dur: 15 }, { start: 600, dur: 15 }] });
});
test('prescriptions survive storage; old backups without them still open; nameless medicines are refused', () => {
  const db = book(appt('a', 540, 15));
  db.rx = [{ id: 'a', pid: 'p', date: MON, diagnosis: 'D', items: [{ name: 'M', dose: '1', when: '', days: '' }], advice: '', doctor: '', quals: '', reg: '' }];
  db.patients[0].allergies = 'X';
  assert.deepEqual(C.unflatten(C.flatten(db)), db);
  assert.deepEqual(C.clean(JSON.parse(JSON.stringify(db))), db);
  assert.ok(!JSON.stringify(C.flatten(db)['patients/p']).includes('allergies')); // patients can read this record
  const { rx, ...old } = db;
  assert.deepEqual(C.clean(old).rx, []);
  db.rx[0].items[0].name = '';
  assert.throws(() => C.clean(db));
});
