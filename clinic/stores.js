'use strict';
/* Where the schedule lives: Firebase for the real clinic, this browser for practice.
   Both take the same {"appts/abc": {...} | null} changes. */

/* ---------- Firebase ---------- */
const FIRE = {
  app: null, auth: null, fs: null, stops: [],
  init(cfg) {
    this.app = FB.initializeApp(cfg);
    this.auth = FB.getAuth(this.app);
    this.fs = FB.getFirestore(this.app);
    if (cfg.emulator) {
      FB.connectAuthEmulator(this.auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      FB.connectFirestoreEmulator(this.fs, '127.0.0.1', 8180);
    }
  },
  stop() { this.stops.forEach(f => f()); this.stops = []; },
  async commit(changes) {
    const all = Object.entries(changes);
    for (let i = 0; i < all.length; i += 400) { // Firestore takes at most 500 writes at once
      const b = FB.writeBatch(this.fs);
      for (const [k, v] of all.slice(i, i + 400)) v ? b.set(FB.doc(this.fs, k), v) : b.delete(FB.doc(this.fs, k));
      await b.commit();
    }
  },
  async isDoctor(uid) { return (await FB.getDoc(FB.doc(this.fs, 'doctors', uid))).exists(); },

  /* The doctor sees everything, and this device publishes which times are taken. */
  doctor(onData, onError) {
    const parts = {}, want = ['clinic', 'patients', 'notes', 'appts', 'rx', 'busy'];
    const update = () => {
      if (!want.every(w => parts[w])) return;
      const next = C.unflatten({ ...parts.clinic, ...parts.patients, ...parts.notes, ...parts.appts, ...parts.rx });
      onData(next);
      const from = C.iso(new Date()), busy = C.busyDays(next, from), out = {};
      const key = l => JSON.stringify((l || []).map(r => [r.start, r.dur]));
      for (const d in busy) if (key(busy[d]) !== key((parts.busy['busy/' + d] || {}).times)) out['busy/' + d] = { times: busy[d] };
      for (const k in parts.busy) if (!busy[k.slice(5)]) out[k] = null;
      if (!parts.clinic['clinic/main']) out['clinic/main'] = C.flatten(C.blank())['clinic/main'];
      if (Object.keys(out).length) this.commit(out).catch(onError);
    };
    this.stops = want.map(w => FB.onSnapshot(FB.collection(this.fs, w), s => {
      parts[w] = {}; s.forEach(d => { parts[w][`${w}/${d.id}`] = d.data(); }); update();
    }, onError));
    return { write: c => this.commit(c) };
  },

  /* A patient sees their own record and visits, clinic hours, and taken times without names. */
  patient(uid, onData, onError) {
    const parts = {};
    const update = () => {
      if (!parts.main || !parts.self || !parts.appts || !parts.rx || !parts.busy) return;
      onData(C.unflatten({ ...parts.main, ...parts.self, ...parts.appts, ...parts.rx }), parts.busy);
    };
    const one = (path, name) => FB.onSnapshot(FB.doc(this.fs, path), s => { parts[name] = s.exists() ? { [path]: s.data() } : {}; update(); }, onError);
    const many = (q, w, name) => FB.onSnapshot(q, s => { parts[name] = {}; s.forEach(d => { parts[name][w ? `${w}/${d.id}` : d.id] = w ? d.data() : d.data().times; }); update(); }, onError);
    this.stops = [one('clinic/main', 'main'), one('patients/' + uid, 'self'),
      many(FB.query(FB.collection(this.fs, 'appts'), FB.where('pid', '==', uid)), 'appts', 'appts'),
      many(FB.query(FB.collection(this.fs, 'rx'), FB.where('pid', '==', uid)), 'rx', 'rx'),
      many(FB.collection(this.fs, 'busy'), '', 'busy')];
    return { write: c => this.commit(c) };
  }
};

/* ---------- practice ---------- */
const PRACTICE = {
  KEY: 'clinic-practice',
  read() {
    try { return C.clean(JSON.parse(localStorage.getItem(this.KEY))); }
    catch { return this.sample(); }
  },
  open(onData) {
    const load = () => { const d = this.read(); onData(d, C.busyDays(d, C.iso(new Date()))); };
    addEventListener('storage', e => { if (e.key === this.KEY) load(); });
    load();
    return { write: async c => { localStorage.setItem(this.KEY, JSON.stringify(C.patch(this.read(), c))); load(); } };
  },
  sample() {
    const d = C.blank(), n = now();
    Object.assign(d.settings, { clinic: 'Practice clinic', doctor: 'Dr. Example', quals: 'Example degree', reg: 'EXAMPLE-001', days: [0, 1, 2, 3, 4, 5, 6] });
    const names = ['Asha Example', 'Ravi Sample', 'Meena Test', 'Joseph Sample', 'Farida Example', 'Kiran Test', 'Lakshmi Sample', 'Arjun Example'];
    const why = ['Fever and cough', 'Blood pressure check', 'Knee pain', 'Dressing change', 'Skin rash', 'Test results', 'Headache', 'Diabetes review'];
    d.patients = names.map((name, i) => ({ id: 'p' + i, name, phone: '', age: String(24 + i * 6), account: i === 0, notes: '', allergies: i === 2 ? 'Example medicine B' : '' }));
    const add = (i, date, start, dur, status, type) => d.appts.push({ id: 'a' + d.appts.length, pid: 'p' + i, date, start, dur, status, type, reason: why[i],
      arrivedAt: status === 'arrived' ? Date.now() - (30 - i * 4) * 60000 : null });
    const day = k => C.addDays(n.date, k);
    add(0, day(0), 540, 15, 'done', 'New visit'); add(1, day(0), 555, 15, 'done', 'Follow-up'); add(2, day(0), 585, 15, 'in', 'New visit');
    add(3, day(0), 600, 30, 'arrived', 'Procedure'); add(4, day(0), 645, 15, 'arrived', 'New visit'); add(5, day(0), 1035, 15, 'booked', 'Follow-up');
    add(6, day(0), 1080, 15, 'booked', 'New visit'); add(7, day(0), 720, 15, 'cancelled', 'Follow-up');
    add(0, day(1), 570, 15, 'requested', 'Follow-up'); add(7, day(1), 1050, 15, 'booked', 'Follow-up');
    add(2, day(3), 600, 30, 'booked', 'Procedure');
    d.rx = [{ id: 'a0', pid: 'p0', date: day(0), diagnosis: 'Example diagnosis', advice: 'Example advice from the doctor.',
      items: [{ name: 'Example medicine A', dose: '1 tablet', when: 'After food', days: '3 days' }], doctor: 'Dr. Example', quals: 'Example degree', reg: 'EXAMPLE-001' }];
    return d;
  }
};
