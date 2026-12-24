'use strict';
/* Login screens, the patient's own page, and start-up. */
const CONFIG = window.CLINIC_CONFIG;
let busy = {}, mode = 'patient', signup = false, loading = !DEMO && !!CONFIG, signedIn = null, askDate = '';

/* ---------- login ---------- */
const AUTH_TEXT = {
  'auth/invalid-credential': 'That email and password do not match.',
  'auth/user-not-found': 'That email and password do not match.',
  'auth/wrong-password': 'That email and password do not match.',
  'auth/email-already-in-use': 'This email already has an account. Sign in instead.',
  'auth/weak-password': 'Use a longer password.',
  'auth/password-does-not-meet-requirements': 'Use a stronger password.',
  'auth/invalid-email': 'Check the email address.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.',
  'auth/network-request-failed': 'No connection. Check the internet and try again.'
};
const authText = e => { console.warn(e); return AUTH_TEXT[e.code] || 'Something went wrong. Try again.'; };

function loginView() {
  if (loading) return [h('p', { class: 'empty' }, 'Loading…')];
  if (signedIn) return [profileCard()];
  const pick = (m, t) => btn(t, () => { mode = m; signup = false; render(); }, '', { 'aria-pressed': String(mode === m) });
  const box = h('section', { class: 'panel login' }, h('h1', {}, signup ? 'Create a patient account' : 'Sign in'),
    h('div', { class: 'seg', role: 'group', 'aria-label': 'Who is signing in' }, pick('patient', 'Patient'), pick('doctor', 'Doctor')));
  if (!CONFIG) {
    box.append(h('p', {}, 'Logins are not switched on yet: this clinic still has to be connected to its database.'),
      h('a', { class: 'btn primary', href: '?demo=' + mode }, `Try the ${mode} view`),
      h('p', { class: 'muted' }, 'Practice uses made-up patients and stays in this browser.'));
    return [box];
  }
  const email = h('input', { type: 'email', required: true, autocomplete: 'username', maxlength: 200 });
  const pass = h('input', { type: 'password', required: true, minlength: signup ? 8 : null, autocomplete: signup ? 'new-password' : 'current-password' });
  const prof = signup && profileFields({});
  const err = h('p', { class: 'err', role: 'alert' }), info = h('p', { class: 'muted', role: 'status' });
  const go = h('button', { type: 'submit', class: 'primary' }, signup ? 'Create account' : 'Sign in');
  box.append(h('form', { class: 'dl', style: 'padding:0', onsubmit: async e => {
    e.preventDefault(); err.textContent = info.textContent = '';
    if (prof && prof.problem()) { err.textContent = prof.problem(); return; }
    go.disabled = true;
    try {
      if (signup) { pendingProfile = prof.value(); await FB.createUserWithEmailAndPassword(FIRE.auth, email.value.trim(), pass.value); }
      else await FB.signInWithEmailAndPassword(FIRE.auth, email.value.trim(), pass.value);
    } catch (x) { pendingProfile = null; err.textContent = authText(x); go.disabled = false; }
  } }, prof && prof.els, field('Email', email), field(signup ? 'Password (at least 8 characters)' : 'Password', pass), err, info, go));
  if (!signup) box.append(btn('Forgot password', async () => {
    err.textContent = info.textContent = '';
    if (!email.value.trim() || !email.checkValidity()) { err.textContent = 'Enter your email above first.'; email.focus(); return; }
    try { await FB.sendPasswordResetEmail(FIRE.auth, email.value.trim()); info.textContent = 'If that email has an account, a reset link is on its way.'; }
    catch (x) { if (x.code === 'auth/user-not-found') info.textContent = 'If that email has an account, a reset link is on its way.'; else err.textContent = authText(x); }
  }, 'link'));
  if (mode === 'patient') box.append(btn(signup ? 'I already have an account' : 'New patient? Create an account', () => { signup = !signup; render(); }, 'link'));
  if (loginError) { err.textContent = loginError; loginError = ''; }
  return [box];
}
let pendingProfile = null, loginError = '';

function profileFields(p) {
  const name = h('input', { value: p.name || '', required: true, maxlength: 100, autocomplete: 'name' });
  const phone = h('input', { type: 'tel', value: p.phone || '', required: true, maxlength: 20, autocomplete: 'tel' });
  const age = h('input', { value: p.age || '', inputmode: 'numeric', maxlength: 3 });
  return {
    els: [field('Full name', name), h('div', { class: 'grid' }, field('Phone', phone), field('Age', age))],
    problem: () => !name.value.trim() ? 'Enter your name.' : /^[+\d][\d\s()-]{5,}$/.test(phone.value.trim()) ? '' : 'Check the phone number.',
    value: () => ({ name: name.value.trim(), phone: phone.value.trim(), age: age.value.trim(), account: true })
  };
}
/* Shown when someone has a login but no patient record yet. */
function profileCard() {
  const prof = profileFields({}), err = h('p', { class: 'err', role: 'alert' });
  return h('section', { class: 'panel login' }, h('h1', {}, 'Your details'), h('p', { class: 'muted' }, 'The clinic needs these to book you in.'),
    h('form', { class: 'dl', style: 'padding:0', onsubmit: async e => {
      e.preventDefault(); err.textContent = prof.problem();
      if (err.textContent) return;
      try { await FIRE.commit({ ['patients/' + signedIn]: prof.value() }); } catch (x) { console.warn(x); err.textContent = 'That could not be saved. Try again.'; }
    } }, prof.els, err, h('button', { type: 'submit', class: 'primary' }, 'Save and continue')),
    btn('Sign out', signOut, 'link'));
}

/* ---------- patient page ---------- */
/* Hours plus taken times, in the shape the scheduling rules expect. */
function openTimes(d, n) {
  const book = { settings: db.settings, closed: db.closed, appts: (busy[d] || []).map((r, i) => ({ id: 'b' + i, date: d, status: 'booked', ...r }))
    .concat(db.appts.filter(a => a.pid === me && a.date === d)) };
  return C.freeStarts(book, d, db.settings.slot, null, d === n.date ? n.min : -1);
}
function patientHome() {
  const n = now(), self = patient(me);
  const mine = db.appts.filter(a => a.pid === me).sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
  const live = a => C.holds(a) && a.status !== 'done' && a.date >= n.date;
  const up = mine.filter(live), past = mine.filter(a => !live(a)).reverse();
  const label = a => a.status === 'requested' ? (live(a) ? 'Waiting for the clinic to confirm' : 'Not confirmed') :
    { booked: live(a) ? 'Confirmed' : 'Past', arrived: 'Checked in', in: 'With doctor', done: 'Seen', noshow: 'Missed', cancelled: 'Cancelled' }[a.status];
  const item = a => h('li', { class: 'visit' }, h('div', {}, h('strong', { class: 'num' }, `${short(a.date)}, ${C.time12(a.start)}`),
    h('span', { class: `tag ${a.status === 'booked' && live(a) ? 'done' : a.status === 'requested' ? 'late' : a.status}` }, label(a)),
    h('div', { class: 'muted' }, [a.type, a.reason].filter(Boolean).join(' · '))),
    rxOf(a.id) && btn('View prescription', () => viewRx(a.id)),
    live(a) && ['requested', 'booked'].includes(a.status) && btn('Cancel visit', () => askCancel(a), 'danger'));

  // The next days with a free time, up to a month ahead.
  const days = [];
  for (let i = 0; i <= 30 && days.length < 10; i++) { const d = C.addDays(n.date, i); if (openTimes(d, n).length) days.push(d); }
  if (!askDate || askDate < n.date) askDate = days[0] || n.date;
  const times = openTimes(askDate, n);
  const picker = h('section', { class: 'panel pad' }, h('h2', {}, 'Ask for a visit'));
  if (up.length >= 3) picker.append(h('p', { class: 'muted' }, 'You have three visits coming up. Cancel one to ask for another.'));
  else picker.append(
    h('div', { class: 'daychips' }, days.map(d => btn([h('span', {}, d === n.date ? 'Today' : fmt(d, { weekday: 'short' })), h('strong', {}, fmt(d, { day: 'numeric', month: 'short' }))],
      () => { askDate = d; render(); }, '', { 'aria-pressed': String(d === askDate) }))),
    days.length ? h('div', { class: 'chips' }, times.map(t => btn(C.time12(t), () => askVisit(askDate, t)))) : h('p', { class: 'muted' }, 'No free times in the next month. Please call the clinic.'));
  return [h('div', { class: 'bar' }, h('h1', {}, `Hello, ${self.name}`), btn('My details', editSelf)),
    h('div', { class: 'patient' },
      h('section', { class: 'panel pad' }, h('h2', {}, 'Coming up'), up.length ? h('ul', { class: 'hist' }, up.map(item)) : h('p', { class: 'muted' }, 'No visits booked.')),
      picker,
      past.length > 0 && h('section', { class: 'panel pad' }, h('h2', {}, 'Earlier'), h('ul', { class: 'hist' }, past.map(item))))].flat();
}
function askVisit(d, t) {
  const type = select(C.TYPES.slice(0, 2).map(x => [x, x]), C.TYPES[0]), reason = h('input', { maxlength: 200, autocomplete: 'off' });
  modal('Ask for this time', [h('p', { class: 'num' }, `${fmt(d)}, ${C.time12(t)}`), h('form', { class: 'dl', style: 'padding:0', onsubmit: e => {
    e.preventDefault(); closeDlg();
    if (!openTimes(d, now()).includes(t)) { render(); toast('That time has just been taken. Pick another.'); return; }
    send(`Request sent for ${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })} at ${C.time12(t)}`, { ['appts/' + uid()]:
      { pid: me, date: d, start: t, dur: db.settings.slot, status: 'requested', type: type.value, reason: reason.value.trim(), arrivedAt: null } });
  } }, field('Visit type', type), field('Reason for visit', reason),
    h('p', { class: 'muted' }, 'The clinic will confirm. In an emergency, do not wait for a reply: call your local emergency number.'),
    h('div', { class: 'foot' }, btn('Close', closeDlg), h('button', { type: 'submit', class: 'primary' }, 'Send request')))]);
}
function askCancel(a) {
  modal('Cancel this visit?', [h('p', { class: 'num' }, `${fmt(a.date)}, ${C.time12(a.start)}`), h('div', { class: 'foot' }, btn('Keep visit', closeDlg),
    btn('Cancel visit', () => { closeDlg(); const { id, ...rest } = a; send('Visit cancelled', { ['appts/' + id]: { ...rest, status: 'cancelled' } }); }, 'danger'))]);
}
function editSelf() {
  const prof = profileFields(patient(me)), err = h('p', { class: 'err', role: 'alert' });
  modal('My details', [h('form', { class: 'dl', style: 'padding:0', onsubmit: e => {
    e.preventDefault(); err.textContent = prof.problem();
    if (err.textContent) return;
    closeDlg(); send('Details saved', { ['patients/' + me]: prof.value() });
  } }, prof.els, err, h('div', { class: 'foot' }, btn('Close', closeDlg), h('button', { type: 'submit', class: 'primary' }, 'Save')))]);
}
/* Patients get told it worked only once the clinic's database has accepted it. */
async function send(message, changes) {
  try { await store.write(changes); toast(message); }
  catch (e) { console.warn(e); toast('That could not be saved. Check your connection and try again.'); }
}

/* ---------- start ---------- */
async function signOut() {
  if (DEMO) { location.href = location.pathname; return; }
  FIRE.stop(); await FB.signOut(FIRE.auth);
  location.reload(); // leaves nothing of this person's data on the page
}
async function onUser(user) {
  FIRE.stop(); role = ''; me = ''; signedIn = null;
  if (!user) { loading = false; render(); return; }
  loading = true; render();
  const fail = e => { console.warn(e); problem = 'Lost contact with the clinic\'s database. Reload the page to try again.'; loading = false; render(); };
  try {
    if (await FIRE.isDoctor(user.uid)) {
      store = FIRE.doctor(next => { loading = false; if (role) incoming(next); else { role = 'doctor'; db = next; render(); } }, fail);
      return;
    }
    if (mode === 'doctor') {
      await FB.signOut(FIRE.auth);
      loginError = 'This account is not set up as a doctor.'; render();
      return;
    }
    if (pendingProfile) { const p = pendingProfile; pendingProfile = null; await FIRE.commit({ ['patients/' + user.uid]: p }); }
    store = FIRE.patient(user.uid, (next, b) => {
      loading = false; busy = b; me = user.uid; signedIn = user.uid;
      const had = role; role = next.patients.length ? 'patient' : '';
      if (had && role) incoming(next); else { db = next; render(); }
    }, fail);
  } catch (e) { fail(e); }
}

$('#newBtn').onclick = () => openForm();
$('#outBtn').onclick = signOut;
$('#main').addEventListener('focusout', () => setTimeout(() => {
  if (stale && view !== 'settings' && !$('#main').contains(document.activeElement)) render();
}));
// Keep waiting times and free slots current, without disturbing someone who is using the page.
setInterval(() => {
  if (role && (role === 'patient' || view === 'day') && !$('#dlg').open && !$('#main').contains(document.activeElement)) render();
}, 30000);

if (DEMO) {
  me = 'p0';
  store = PRACTICE.open((next, b) => { busy = b; role = DEMO === 'patient' && next.patients.some(p => p.id === me) ? 'patient' : 'doctor'; incoming(next); });
} else if (CONFIG) {
  render();
  const s = document.createElement('script');
  s.src = 'vendor/firebase.js';
  s.onload = () => { FIRE.init(CONFIG); FB.onAuthStateChanged(FIRE.auth, onUser); };
  s.onerror = () => { loading = false; problem = 'The login service did not load. Reload the page.'; render(); };
  document.head.append(s);
} else render();
