/* Major — application logic.
 *
 * Grown from the prototype's logic class (Main.dc.html). Unchanged from the prototype:
 * colour tables, level/title maths, XP rates, the XP-toast, and the PDF byte writer.
 * Rewritten in stage 4 for real dates: every log entry carries a 'YYYY-MM-DD' date,
 * prayers and XP are kept per day, and everything "this week" or "today" is computed
 * from those logs instead of fixed arrays.
 *
 * renderVals() still produces the same values the views read, plus a few new ones.
 */
import { Component } from './vendor/preact.mjs';
import * as D from './dates.js';
import { t as tr, upper, monthName, monthShort, dayName, dayShort, dayLetter, currency, lang } from './i18n.js';
import { METHODS, SCHOOLS, DEFAULT_CFG, isSet as prayerSet, placeLabel } from './prayer.js';

const CATS = ['body', 'mind', 'spirit', 'work'];
export const CARD_COLORS = ['#1B2A4A', '#0E5E56', '#8E3B33', '#3D2B8F', '#5C4410'];

export class Logic extends Component {
  constructor(props) {
    super(props);
    this.CAT = {
      body:   { label: 'Body',    code: 'BDY', c: '#E05A4E', i: '#C1372C', s: '#FCEDEB', b: '#F2BDB7' },
      mind:   { label: 'Mind',    code: 'MND', c: '#0F9488', i: '#0B7268', s: '#E6F5F3', b: '#B6E0DA' },
      spirit: { label: 'Spirit',  code: 'SPR', c: '#7C5CF0', i: '#5B3FCB', s: '#EFEBFE', b: '#CDC0FA' },
      work:   { label: 'Work',    code: 'WRK', c: '#3557CC', i: '#2C48AA', s: '#E9EEFB', b: '#BDCBF0' },
      payment:{ label: 'Payment', code: 'PAY', c: '#D98A12', i: '#96620A', s: '#FBF1E2', b: '#EBCF9B' }
    };
    this.ACC = [
      { id: 'sky',    name: 'Sky',    c: '#1E90D2', i: '#146BA0', s: '#E4F1FA' },
      { id: 'coral',  name: 'Coral',  c: '#E05A4E', i: '#C1372C', s: '#FCEDEB' },
      { id: 'teal',   name: 'Teal',   c: '#0F9488', i: '#0B7268', s: '#E6F5F3' },
      { id: 'violet', name: 'Violet', c: '#7C5CF0', i: '#5B3FCB', s: '#EFEBFE' },
      { id: 'indigo', name: 'Indigo', c: '#3557CC', i: '#2C48AA', s: '#E9EEFB' },
      { id: 'amber',  name: 'Amber',  c: '#C07A0E', i: '#8A5608', s: '#FAF0DF' }
    ];
    this.PR = [
      { id: 'fajr', n: 'Fajr' }, { id: 'dhuhr', n: 'Dhuhr' }, { id: 'asr', n: 'Asr' },
      { id: 'maghrib', n: 'Maghrib' }, { id: 'isha', n: 'Isha' }
    ];
    this.DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    this.TITLES = [[20, 'Paragon'], [15, 'Vanguard'], [10, 'Ascendant'], [5, 'Seeker'], [0, 'Novice']];
    this.state = this.seed(props.start || 'welcome');
  }

  /* A real first run: level 1, nothing logged, no accounts. */
  seed(start) {
    const t = D.today(), d = D.parse(t);
    return {
      screen: start, onbStep: 1,
      lang: null,             // null = follow the phone's language
      name: '', birth: '', weight: '', height: '',
      accent: null,
      xp: { body: 0, mind: 0, spirit: 0, work: 0 },
      xpLog: {},              // { 'YYYY-MM-DD': { body, mind, spirit, work } } net XP earned that day
      prayers: {},            // { 'YYYY-MM-DD': { fajr: 1, ... } }
      pagesLog: {},           // { 'YYYY-MM-DD': pages read }
      quests: [], filter: 'all', nqTitle: '', nqCat: 'body', nqWhen: 'today',
      workouts: [], wName: '', wMin: '',
      books: [], bTitle: '', bAuthor: '', bPages: '',
      workLog: [], jName: '', jHours: '',
      studyLog: [], sSubj: '', sMin: '',
      tab: 'workouts',
      accounts: [], acct: null,
      txns: [], txLabel: '', txAmt: '', txType: 'expense',
      planned: [], ppName: '', ppAmt: '', ppDue: '', ppAcct: null,
      naOpen: false, naNick: '', naNum: '', naBal: '', naColor: CARD_COLORS[0],
      calY: d.getFullYear(), calM: d.getMonth(), selDate: t,
      bg: null, avatar: null,
      rates: { workout: 50, prayer: 15, quest: 25, work: 40, study: 30, read: 10 },
      notif: { prayer: true, quest: true, streak: true, payment: false },
      prayerCfg: Object.assign({}, DEFAULT_CFG),
      prayerTimes: {}, prayerKey: '', prayerStatus: { state: 'idle', error: '', at: null },
      setCol: 'rates',
      resetArm: false,
      seq: 100,
      toast: null
    };
  }

  /* ---------- helpers ---------- */
  today() { return D.today(); }
  accent() {
    if (this.state.accent) {
      for (let i = 0; i < this.ACC.length; i++) if (this.ACC[i].id === this.state.accent) return this.ACC[i];
    }
    const hex = this.props.accent || '#1E90D2';
    for (let j = 0; j < this.ACC.length; j++) if (this.ACC[j].c.toLowerCase() === String(hex).toLowerCase()) return this.ACC[j];
    return this.ACC[0];
  }
  totalXp() { const x = this.state.xp; return x.body + x.mind + x.spirit + x.work; }
  level() { return Math.floor(this.totalXp() / 500) + 1; }
  titleFor(lv) { for (let i = 0; i < this.TITLES.length; i++) if (lv >= this.TITLES[i][0]) return this.TITLES[i][1]; return 'Novice'; }
  /* Algerian dinar, whole units: '12 345 DA', '−2 500 DA' */
  money(n) {
    const neg = n < 0, v = String(Math.round(Math.abs(n)));
    const num = (neg ? '−' : '') + v.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    /* In Arabic the number is isolated so it stays one left-to-right piece before 'دج'. */
    return (lang() === 'ar' ? '\u2066' + num + '\u2069' : num) + ' ' + currency();
  }
  dueLabel(s) { return D.isValid(s) ? D.short(s) : String(s); }
  ping() {
    if (this._t) clearTimeout(this._t);
    this._t = setTimeout(() => this.setState({ toast: null }), 2100);
  }
  componentWillUnmount() { if (this._t) clearTimeout(this._t); }
  go(s) { return () => this.setState({ screen: s }); }
  field(k) { return (e) => { const p = {}; p[k] = e.target.value; this.setState(p); }; }
  nextId() { return this.state.seq + 1; }

  /* XP is added to the stat and to the ledger of the day it was earned on.
   * Undoing something removes it from the same day it was granted. */
  award(cat, amt, label, day) {
    day = day || this.today();
    const xp = Object.assign({}, this.state.xp);
    xp[cat] = Math.max(0, xp[cat] + amt);
    const log = Object.assign({}, this.state.xpLog);
    const row = Object.assign({}, log[day] || {});
    row[cat] = Math.max(0, (row[cat] || 0) + amt);
    log[day] = row;
    const patch = { xp: xp, xpLog: log };
    if (amt > 0) patch.toast = { amt: amt, label: label, c: this.CAT[cat].c };
    this.setState(patch);
    if (amt > 0) this.ping();
  }

  /* ---------- derived data ---------- */
  dayXp(day) { const r = this.state.xpLog[day]; return r ? CATS.reduce((a, k) => a + (r[k] || 0), 0) : 0; }
  prayersOn(day) { const p = this.state.prayers[day]; return p ? this.PR.filter(x => p[x.id]).length : 0; }

  /* Streak: consecutive days with any XP, ending today — or yesterday while today is still open. */
  streak() {
    const t = this.today();
    let d = this.dayXp(t) > 0 ? t : D.addDays(t, -1), n = 0;
    while (this.dayXp(d) > 0 && n < 5000) { n++; d = D.addDays(d, -1); }
    return n;
  }
  /* Longest run of consecutive days satisfying test(day), over the whole history. */
  longestRun(days, test) {
    if (!days.length) return 0;
    const sorted = days.slice().sort();
    let best = 0, run = 0, prev = null;
    sorted.forEach(d => {
      if (!test(d)) { run = 0; prev = d; return; }
      run = prev && D.addDays(prev, 1) === d && run > 0 ? run + 1 : 1;
      if (run > best) best = run;
      prev = d;
    });
    return best;
  }
  historyDays() {
    const s = this.state, set = {};
    Object.keys(s.xpLog).forEach(d => { set[d] = 1; });
    s.workouts.forEach(w => { set[w.date] = 1; });
    return Object.keys(set).filter(D.isValid);
  }
  hoursOn(day) { return Math.round(this.state.workLog.filter(j => j.date === day).reduce((a, j) => a + j.hours, 0) * 10) / 10; }
  studyMinOn(day) { return this.state.studyLog.filter(x => x.date === day).reduce((a, x) => a + x.min, 0); }
  workoutPlan() {
    const last = this.state.workouts[0];
    return last ? { name: last.name, min: last.min } : { name: '', min: 30 };
  }

  /* What happened on a day, per category, in words (calendar detail and PDF). */
  activity(day) {
    const s = this.state, out = { body: [], mind: [], spirit: [], work: [] };
    s.workouts.filter(w => w.date === day).forEach(w => out.body.push(tr('{name}, {min} min', { name: w.name || tr('Workout'), min: w.min })));
    const pages = s.pagesLog[day] || 0;
    if (pages) out.mind.push(tr('{n} pages read', { n: pages }));
    const sm = this.studyMinOn(day);
    if (sm) out.mind.push(tr('{n} min studied', { n: sm }));
    s.books.filter(b => b.finishedOn === day).forEach(b => out.mind.push(tr('Finished {title}', { title: b.title })));
    const pc = this.prayersOn(day);
    if (pc) out.spirit.push(tr('{n} of 5 prayers kept', { n: pc }));
    const h = this.hoursOn(day);
    if (h) out.work.push(tr('{n} h logged', { n: h }));
    s.quests.filter(q => q.done && q.doneOn === day).forEach(q => out[q.cat].push(tr('Quest: {title}', { title: q.title })));
    return out;
  }

  /* ---------- actions ---------- */
  togglePrayer(id, day) {
    day = day || this.today();
    if (day > this.today()) return;                  // cannot tick a prayer that has not come yet
    const all = Object.assign({}, this.state.prayers);
    const row = Object.assign({}, all[day] || {});
    const on = !row[id];
    if (on) row[id] = 1; else delete row[id];
    all[day] = row;
    this.setState({ prayers: all });
    const nm = (this.PR.find(p => p.id === id) || {}).n || '';
    this.award('spirit', on ? this.state.rates.prayer : -this.state.rates.prayer, tr('{name} logged', { name: tr(nm) }), day);
  }
  toggleQuest(id) {
    const hit = this.state.quests.find(q => q.id === id);
    if (!hit) return;
    const done = !hit.done;
    const stamp = new Date();
    const undoDay = hit.doneOn || this.today();
    const qs = this.state.quests.map(q => q.id === id
      ? Object.assign({}, q, { done: done, doneAt: done ? stamp.toISOString() : null, doneOn: done ? D.ymd(stamp) : null }) : q);
    this.setState({ quests: qs });
    this.award(hit.cat, done ? hit.xp : -hit.xp, done ? tr('Quest cleared') : tr('Quest reopened'), done ? D.ymd(stamp) : undoDay);
  }
  addQuest() {
    const t = this.state.nqTitle.trim();
    if (!t) return;
    const q = { id: this.nextId(), title: t, cat: this.state.nqCat, xp: this.state.rates.quest, when: this.state.nqWhen,
      done: false, created: this.today(), doneAt: null, doneOn: null };
    this.setState({ quests: this.state.quests.concat([q]), seq: q.id, nqTitle: '' });
  }
  /* Dashboard "Mark as done": logs the usual workout for today, or undoes today's latest one. */
  toggleWorkout() {
    const t = this.today(), s = this.state;
    const idx = s.workouts.findIndex(w => w.date === t);
    if (idx >= 0) {
      const w = s.workouts[idx];
      this.setState({ workouts: s.workouts.filter((x, i) => i !== idx) });
      this.award('body', -s.rates.workout, tr('Workout undone'));
      if (w) return;
    }
    const plan = this.workoutPlan();
    const w = { id: this.nextId(), name: plan.name, min: plan.min, date: t };
    this.setState({ workouts: [w].concat(s.workouts), seq: w.id });
    this.award('body', s.rates.workout, tr('Workout complete'));
  }
  addWorkout() {
    const n = this.state.wName.trim();
    if (!n) return;
    const m = Math.max(1, Math.round(Number(this.state.wMin) || 30));
    const w = { id: this.nextId(), name: n, min: m, date: this.today() };
    this.setState({ workouts: [w].concat(this.state.workouts), seq: w.id, wName: '', wMin: '' });
    this.award('body', this.state.rates.workout, tr('{name} logged', { name: n }));
  }
  addBookPages(id) {
    const t = this.today(), b0 = this.state.books.find(b => b.id === id);
    if (!b0) return;
    const add = Math.min(10, b0.pages - b0.page);
    const books = this.state.books.map(b => b.id === id ? Object.assign({}, b, { page: b.page + add }) : b);
    const pl = Object.assign({}, this.state.pagesLog); pl[t] = (pl[t] || 0) + add;
    this.setState({ books: books, pagesLog: pl });
    this.award('mind', this.state.rates.read, tr('10 pages read'));
  }
  addBook() {
    const t = this.state.bTitle.trim();
    if (!t) return;
    const pages = Math.max(1, Math.round(Number(this.state.bPages) || 200));
    const b = { id: this.nextId(), title: t, author: this.state.bAuthor.trim(),
      page: 0, pages: pages, done: false, stars: 0, added: this.today(), finishedOn: null };
    this.setState({ books: this.state.books.concat([b]), seq: b.id, bTitle: '', bAuthor: '', bPages: '' });
  }
  finishBook(id) {
    const books = this.state.books.map(b => b.id === id
      ? Object.assign({}, b, { done: true, page: b.pages, stars: b.stars || 4, finishedOn: this.today() }) : b);
    this.setState({ books: books });
    this.award('mind', this.state.rates.read * 5, tr('Book finished'));
  }
  rateBook(id, n) {
    this.setState({ books: this.state.books.map(b => b.id === id ? Object.assign({}, b, { stars: n }) : b) });
  }
  addWork() {
    const n = this.state.jName.trim();
    if (!n) return;
    const h = Math.max(0.5, Math.round((Number(this.state.jHours) || 1) * 10) / 10);
    const j = { id: this.nextId(), name: n, hours: h, date: this.today() };
    this.setState({ workLog: [j].concat(this.state.workLog), seq: j.id, jName: '', jHours: '' });
    this.award('work', this.state.rates.work, tr('{name} logged', { name: n }));
  }
  addStudy() {
    const n = this.state.sSubj.trim();
    if (!n) return;
    const m = Math.max(5, Math.round(Number(this.state.sMin) || 25));
    const x = { id: this.nextId(), name: n, min: m, date: this.today() };
    this.setState({ studyLog: [x].concat(this.state.studyLog), seq: x.id, sSubj: '', sMin: '' });
    this.award('mind', this.state.rates.study, tr('{name} session', { name: n }));
  }
  acctId() {
    const s = this.state;
    return s.accounts.some(a => a.id === s.acct) ? s.acct : (s.accounts[0] ? s.accounts[0].id : null);
  }
  addTxn() {
    const l = this.state.txLabel.trim(), a = Number(this.state.txAmt), id = this.acctId();
    if (!l || !a || !id) return;
    const signed = this.state.txType === 'expense' ? -Math.abs(a) : Math.abs(a);
    const accounts = this.state.accounts.map(ac => ac.id === id ? Object.assign({}, ac, { bal: Math.round((ac.bal + signed) * 100) / 100 }) : ac);
    const t = { id: this.nextId(), acct: id, label: l, amt: signed, date: this.today() };
    this.setState({ accounts: accounts, txns: [t].concat(this.state.txns), seq: t.id, txLabel: '', txAmt: '', acct: id });
  }
  addPlanned() {
    const n = this.state.ppName.trim(), a = Number(this.state.ppAmt), s = this.state;
    const acct = s.accounts.some(x => x.id === s.ppAcct) ? s.ppAcct : (s.accounts[0] ? s.accounts[0].id : null);
    if (!n || !a || !D.isValid(s.ppDue) || !acct) return;
    const p = { id: this.nextId(), name: n, amt: Math.abs(a), due: s.ppDue, acct: acct, remind: true };
    this.setState({ planned: s.planned.concat([p]), seq: p.id, ppName: '', ppAmt: '', ppDue: '' });
  }
  /* New in stage 4: accounts are created by the user (up to three, as in the design). */
  addAccount() {
    const s = this.state, nick = s.naNick.trim();
    if (!nick || s.accounts.length >= 3) return;
    const last4 = String(s.naNum).replace(/\D/g, '').slice(-4);
    const a = { id: 'a' + this.nextId(), nick: nick, num: '•••• •••• •••• ' + (last4 || '····'),
      bal: Math.round((Number(s.naBal) || 0) * 100) / 100, c: s.naColor };
    this.setState({
      accounts: s.accounts.concat([a]), seq: this.nextId(), acct: a.id, ppAcct: s.ppAcct || a.id,
      naOpen: false, naNick: '', naNum: '', naBal: '', naColor: CARD_COLORS[(s.accounts.length + 1) % CARD_COLORS.length]
    });
  }
  bumpRate(k, d) {
    const r = Object.assign({}, this.state.rates);
    r[k] = Math.max(5, Math.min(200, r[k] + d));
    this.setState({ rates: r });
  }
  shiftMonth(d) {
    let m = this.state.calM + d, y = this.state.calY;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    this.setState({ calM: m, calY: y });
  }
  setPrayerCfg(k, v) {
    const c = Object.assign({}, this.state.prayerCfg);
    c[k] = v;
    this.setState({ prayerCfg: c });
  }
  resetAll() {
    if (!this.state.resetArm) { this.setState({ resetArm: true }); return; }
    const fresh = this.seed('welcome');
    fresh.layout = this.state.layout;                // a device preference, not data
    fresh.lang = this.state.lang;                    // so is the language
    this.setState(fresh);
  }

  /* ---------- weekly report ---------- */
  weekDays() { return D.weekOf(this.today()); }
  weekRange() { return D.range(this.weekDays()); }
  weekFile() { const t = this.today(); return 'major-' + D.parse(t).getFullYear() + '-week-' + D.pad(D.isoWeek(t)) + '.pdf'; }
  inWeek(day) { return this.weekDays().indexOf(day) >= 0; }
  prayerTally() {
    const days = this.weekDays();
    let total = 0;
    const rows = this.PR.map(p => {
      const c = days.filter(d => this.state.prayers[d] && this.state.prayers[d][p.id]).length;
      total += c;
      return { n: p.n, c: c };
    });
    return { rows: rows, total: total };
  }

  /* Weekly report content, in the current language. report.js turns it into a PDF. */
  weekReport() {
    const s = this.state, C = this.CAT, days = this.weekDays(), lv = this.level();
    const sec = [];
    const date = d => D.short(d);
    const mins = n => tr('{n} min', { n: n });
    const hours = n => tr('{n} h', { n: n });

    const doneQ = s.quests.filter(q => q.done && this.inWeek(q.doneOn));
    sec.push({ title: tr('QUESTS COMPLETED'), meta: String(doneQ.length), color: C.work.c,
      cols: [{ w: 0.1, mono: true, muted: true }, { w: 0.6 }, { w: 0.15, mono: true, muted: true }, { w: 0.15, align: 'end', mono: true }],
      rows: doneQ.map(q => [tr(C[q.cat].code), q.title, date(q.doneOn), '+' + q.xp + ' XP']),
      empty: tr('Nothing ticked off this week.') });

    const wk = s.workouts.filter(w => this.inWeek(w.date));
    sec.push({ title: tr('WORKOUTS'), meta: tr('{n} sessions · {min} min', { n: wk.length, min: wk.reduce((a, w) => a + w.min, 0) }), color: C.body.c,
      cols: [{ w: 0.18, mono: true, muted: true }, { w: 0.62 }, { w: 0.2, align: 'end', mono: true }],
      rows: wk.map(w => [date(w.date), w.name || tr('Workout'), mins(w.min)]),
      empty: tr('No sessions logged this week.') });

    const pt = this.prayerTally();
    sec.push({ title: tr('PRAYERS KEPT'), meta: tr('{n} of {total}', { n: pt.total, total: 35 }), color: C.spirit.c,
      cols: [{ w: 0.7, bold: true }, { w: 0.3, align: 'end', mono: true }],
      rows: pt.rows.map(p => [tr(p.n), tr('{n} of {total}', { n: p.c, total: 7 })]) });

    const st = s.studyLog.filter(x => this.inWeek(x.date));
    sec.push({ title: tr('STUDY'), meta: tr('{n} sessions · {min} min', { n: st.length, min: st.reduce((a, x) => a + x.min, 0) }), color: C.mind.c,
      cols: [{ w: 0.18, mono: true, muted: true }, { w: 0.62 }, { w: 0.2, align: 'end', mono: true }],
      rows: st.map(x => [date(x.date), x.name, mins(x.min)]),
      empty: tr('No focus sessions this week.') });

    const hrs = days.map(d => this.hoursOn(d));
    const jobs = s.workLog.filter(j => this.inWeek(j.date));
    sec.push({ title: tr('WORK'), meta: hours(Math.round(hrs.reduce((a, h) => a + h, 0) * 10) / 10), color: C.work.c,
      cols: [{ w: 0.18, mono: true, muted: true }, { w: 0.62 }, { w: 0.2, align: 'end', mono: true }],
      rows: days.map((d, i) => [date(d), dayName(i), hours(hrs[i])]).filter(r => r[2] !== hours(0))
        .concat(jobs.map(j => [date(j.date), j.name, hours(j.hours)])),
      empty: tr('No hours logged this week.') });

    const open = s.books.filter(b => !b.done), fin = s.books.filter(b => b.done);
    sec.push({ title: tr('READING'), meta: tr('{n} IN PROGRESS · {f} FINISHED', { n: open.length, f: fin.length }), color: C.mind.c,
      cols: [{ w: 0.42, bold: true }, { w: 0.3, muted: true }, { w: 0.16, align: 'end', mono: true }, { w: 0.12, align: 'end', mono: true }],
      rows: open.map(b => [b.title, b.author || tr('Unknown author'), b.page + ' / ' + b.pages, Math.round((b.page / b.pages) * 100) + '%'])
        .concat(fin.map(b => [b.title, b.author || tr('Unknown author'), tr('Finished'), b.stars + '/5'])),
      empty: tr('No book open.') });

    sec.push({ title: tr('ATTRIBUTES'), meta: tr('{n} XP total', { n: this.totalXp() }), color: this.accent().c,
      cols: [{ w: 0.5, bold: true }, { w: 0.25, mono: true, muted: true }, { w: 0.25, align: 'end', mono: true }],
      rows: CATS.map(k => [tr(C[k].label), tr('LV') + ' ' + (Math.floor(s.xp[k] / 250) + 1), s.xp[k] + ' XP'])
        .concat([[tr('OVERALL'), tr('LV') + ' ' + lv, this.totalXp() + ' XP']]) });

    const t = D.parse(this.today());
    return {
      title: 'MAJOR',
      kicker: tr('WEEKLY REPORT') + ' · ' + this.weekRange(),
      who: tr('{name} · Level {n} {title} · {d}-day streak · {xp} XP total',
        { name: s.name || tr('Ascender'), n: lv, title: tr(this.titleFor(lv)), d: this.streak(), xp: this.totalXp() }),
      sections: sec,
      footer: tr('Generated on this device from your Major log, {date}.', { date: t.getDate() + ' ' + monthName(t.getMonth()) + ' ' + t.getFullYear() })
    };
  }

  /* ---------- render values ---------- */
  renderVals() {
    const self = this, s = this.state, C = this.CAT, A = this.accent();
    const dsp = b => (b ? 'block' : 'none');
    const T = this.today(), tDate = D.parse(T), week = this.weekDays(), wIdx = D.weekday(T);

    const total = this.totalXp(), lv = this.level(), into = total % 500;
    const lvPct = Math.round((into / 500) * 100);
    const streak = this.streak();
    const todayXp = this.dayXp(T);

    /* this week */
    const elapsed = week.filter(d => d <= T);
    let pDone = 0;
    elapsed.forEach(d => { pDone += this.prayersOn(d); });
    const pElapsed = elapsed.length * 5;
    const weekHours = Math.round(week.reduce((a, d) => a + this.hoursOn(d), 0) * 10) / 10;

    /* attributes */
    const metrics = {
      body: tr('{n} workouts · {min} min', { n: s.workouts.length, min: s.workouts.reduce((a, w) => a + w.min, 0) }),
      mind: tr('{n} books · {min} min studied', { n: s.books.filter(b => b.done).length, min: s.studyLog.reduce((a, x) => a + x.min, 0) }),
      spirit: tr('{n}% prayers kept this week', { n: Math.round((pDone / Math.max(1, pElapsed)) * 100) }),
      work: tr('{n} h this week', { n: weekHours })
    };
    const stats = CATS.map(k => {
      const x = s.xp[k];
      return {
        id: k, label: tr(C[k].label), code: tr(C[k].code), c: C[k].c, i: C[k].i, s: C[k].s,
        lvl: Math.floor(x / 250) + 1, pct: Math.round(((x % 250) / 250) * 100), metric: metrics[k],
        icoBody: dsp(k === 'body'), icoMind: dsp(k === 'mind'), icoSpirit: dsp(k === 'spirit'), icoWork: dsp(k === 'work')
      };
    });

    /* prayers today */
    const times = s.prayerTimes[T] || null;
    const todayRow = s.prayers[T] || {};
    const todayPrayers = this.PR.map(p => {
      const on = !!todayRow[p.id];
      return {
        id: p.id, n: tr(p.n), t: times ? times[p.id] : '--:--',
        aria: tr(on ? 'Mark {name} as not done' : 'Mark {name} as done', { name: tr(p.n) }),
        bg: on ? '#EFEBFE' : '#F8FAFD', bd: on ? '#7C5CF0' : '#E7EDF5',
        ckBg: on ? '#7C5CF0' : '#FFFFFF', ckBd: on ? '#7C5CF0' : '#CBD5E3', ck: on ? 1 : 0,
        fg: on ? '#3D2B8F' : '#2A3446', tfg: on ? '#5B3FCB' : '#6B7686',
        toggle: () => self.togglePrayer(p.id, T)
      };
    });
    const prayerDone = todayPrayers.filter(p => p.ck === 1).length;
    const place = placeLabel(s.prayerCfg);

    /* quests */
    const qRow = q => {
      const c = C[q.cat];
      return {
        id: q.id, title: q.title, xp: q.xp, code: tr(c.code), ci: c.i, cs: c.s,
        bg: q.done ? '#F6F8FB' : '#FFFFFF', bd: q.done ? '#E7EDF5' : '#E2E8F1',
        ckBg: q.done ? c.c : '#FFFFFF', ckBd: q.done ? c.c : '#CBD5E3', ck: q.done ? 1 : 0,
        fg: q.done ? '#8A94A4' : '#131A26', dec: q.done ? 'line-through' : 'none',
        toggle: () => self.toggleQuest(q.id)
      };
    };
    const openQ = s.quests.filter(q => !q.done);
    const visible = s.quests.filter(q => s.filter === 'all' || q.cat === s.filter);
    const groupOf = (when, label, col) => {
      const items = visible.filter(q => q.when === when);
      return { label: tr(label), c: col, count: items.length, items: items.map(qRow), emptyShow: items.length ? 'none' : 'block' };
    };
    const questGroups = [groupOf('today', 'TODAY', A.c), groupOf('week', 'THIS WEEK', '#6B7686'), groupOf('later', 'LATER', '#B4BECD')];
    const filters = [{ id: 'all', label: 'All' }, { id: 'body', label: 'Body' }, { id: 'mind', label: 'Mind' }, { id: 'spirit', label: 'Spirit' }, { id: 'work', label: 'Work' }].map(f => {
      const on = s.filter === f.id;
      const col = f.id === 'all' ? { c: A.c, i: A.i, s: A.s } : C[f.id];
      return { label: tr(f.label), bg: on ? col.s : '#FFFFFF', bd: on ? col.c : '#DCE3EE', fg: on ? col.i : '#4E5A6C', pick: () => self.setState({ filter: f.id }) };
    });

    /* books */
    const reading = s.books.filter(b => !b.done).map(b => {
      const pct = Math.round((b.page / b.pages) * 100), full = b.page >= b.pages;
      return {
        title: b.title, author: b.author || tr('Unknown author'), page: b.page, pages: b.pages, pct: pct,
        add: () => self.addBookPages(b.id),
        act: full ? () => self.finishBook(b.id) : () => self.addBookPages(b.id),
        btnLabel: full ? tr('Finish & rate') : tr('+10 pages'),
        btnBg: full ? '#0F9488' : '#E6F5F3', btnBd: full ? '#0F9488' : '#B6E0DA', btnFg: full ? '#FFFFFF' : '#0B7268'
      };
    });
    const starCol = (b, n) => (b.stars >= n ? '#D98A12' : '#DCE3EE');
    const rate = (b, n) => () => self.rateBook(b.id, n);
    const finished = s.books.filter(b => b.done).map(b => ({
      title: b.title, author: b.author || tr('Unknown author'),
      s1: starCol(b, 1), s2: starCol(b, 2), s3: starCol(b, 3), s4: starCol(b, 4), s5: starCol(b, 5),
      r1: rate(b, 1), r2: rate(b, 2), r3: rate(b, 3), r4: rate(b, 4), r5: rate(b, 5),
      a1: tr('Rate {title} {n} stars', { title: b.title, n: 1 }), a2: tr('Rate {title} {n} stars', { title: b.title, n: 2 }),
      a3: tr('Rate {title} {n} stars', { title: b.title, n: 3 }), a4: tr('Rate {title} {n} stars', { title: b.title, n: 4 }), a5: tr('Rate {title} {n} stars', { title: b.title, n: 5 })
    }));
    const lead = reading[0] || null;

    /* calendar */
    const y = s.calY, m = s.calM;
    const off = (new Date(y, m, 1).getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
    const dayKey = d => y + '-' + D.pad(m + 1) + '-' + D.pad(d);
    const payOn = day => s.planned.filter(p => p.due === day);
    const catsOn = day => {
      const r = s.xpLog[day] || {};
      const out = CATS.filter(k => (r[k] || 0) > 0);
      if (payOn(day).length) out.push('payment');
      return out;
    };
    const slot = (arr, n) => { const k = arr[n]; return k ? { c: C[k].c, d: 'block' } : { c: 'transparent', d: 'none' }; };
    const blank = { c: 'transparent', d: 'none' };
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const dn = i - off + 1;
      if (dn < 1 || dn > dim) {
        cells.push({ n: '', dis: true, op: 0, cur: 'default', bg: 'transparent', bd: 'transparent', fg: '#6B7686', fw: 400, aria: '',
          k1: blank, k2: blank, k3: blank, k4: blank, k5: blank, pick: () => {} });
        continue;
      }
      const day = dayKey(dn), cs = catsOn(day), isToday = day === T, isSel = day === s.selDate;
      cells.push({
        n: String(dn), dis: false, op: day > T && !cs.length ? 0.7 : 1, cur: 'pointer',
        bg: isSel ? A.s : (isToday ? '#FFFFFF' : '#F8FAFD'), bd: isSel ? A.c : (isToday ? '#CBD5E3' : '#EDF1F7'),
        fg: isSel ? A.i : '#2A3446', fw: (isSel || isToday) ? 700 : 400,
        aria: tr('{d} {month}, {n} logged', { d: dn, month: monthName(m), n: cs.length }),
        k1: slot(cs, 0), k2: slot(cs, 1), k3: slot(cs, 2), k4: slot(cs, 3), k5: slot(cs, 4),
        pick: () => self.setState({ selDate: day })
      });
    }
    const sel = D.isValid(s.selDate) ? s.selDate : T, selD = D.parse(sel);
    const selCats = catsOn(sel), act = this.activity(sel);
    const selItems = CATS.map(k => {
      const done = selCats.indexOf(k) >= 0;
      const label = act[k].length ? act[k].join(' · ') : tr(sel === T ? 'Nothing logged yet' : (sel > T ? 'Not yet' : 'Not logged'));
      return {
        code: tr(C[k].code), ci: C[k].i, label: label, fg: done ? '#131A26' : '#6B7686',
        bg: done ? C[k].s : '#F8FAFD', bd: done ? C[k].b : '#E7EDF5',
        ckBg: done ? C[k].c : '#FFFFFF', ckBd: done ? C[k].c : '#CBD5E3', ck: done ? 1 : 0
      };
    });
    const nickOf = id => { const a = s.accounts.find(x => x.id === id); return a ? a.nick : '—'; };
    payOn(sel).forEach(p => selItems.push({
      code: tr('PAY'), ci: C.payment.i, label: p.name + ' · ' + self.money(p.amt), fg: '#131A26',
      bg: C.payment.s, bd: C.payment.b, ckBg: '#FFFFFF', ckBd: C.payment.b, ck: 0
    }));

    /* work chart: this week's hours */
    const hrs = week.map(d => this.hoursOn(d));
    const maxH = Math.max(5, ...hrs);
    const workBars = hrs.map((v, idx) => ({
      v: v ? String(v) : '·', h: Math.max(4, Math.round((v / maxH) * 80)),
      c: idx === wIdx ? '#3557CC' : (v ? '#A8BAEC' : '#E2E8F1'), lc: idx === wIdx ? '#2C48AA' : '#6B7686', d: dayLetter(idx)
    }));

    /* prayer week grid (future days cannot be ticked) */
    const prayerRows = this.PR.map(p => {
      const r = { n: tr(p.n), count: week.filter(d => s.prayers[d] && s.prayers[d][p.id]).length };
      week.forEach((day, dd) => {
        const on = !!(s.prayers[day] && s.prayers[day][p.id]), future = day > T;
        r['d' + dd] = {
          bg: on ? '#7C5CF0' : (future ? '#F8FAFD' : '#FFFFFF'),
          bd: on ? '#7C5CF0' : (day === T ? '#CDC0FA' : (future ? '#EDF1F7' : '#E7EDF5')),
          a: tr(future ? '{name} on {day} (not yet)' : '{name} on {day}', { name: tr(p.n), day: dayName(dd) }), dis: future,
          t: future ? () => {} : () => self.togglePrayer(p.id, day)
        };
      });
      return r;
    });

    /* money */
    const curAcct = this.acctId();
    const accounts = s.accounts.map(a => {
      const on = curAcct === a.id;
      return {
        nick: a.nick, num: a.num, c: a.c, bal: self.money(a.bal),
        ring: on ? '#131A26' : 'rgba(255,255,255,0)', shadow: on ? '0 5px 16px rgba(19,26,38,.24)' : '0 2px 6px rgba(19,26,38,.1)',
        state: on ? tr('SELECTED') : '', aria: tr('Select {name}', { name: a.nick }), pick: () => self.setState({ acct: a.id })
      };
    });
    const txns = s.txns.filter(t => t.acct === curAcct).map(t => ({
      label: t.label, date: D.isValid(t.date) ? D.short(t.date) : t.date, amt: self.money(t.amt), c: t.amt < 0 ? '#C1372C' : '#0B7268'
    }));
    const upcoming = s.planned.filter(p => p.due >= T);
    const planned = s.planned.slice().sort((a, b) => (a.due < b.due ? -1 : 1)).map(p => ({
      name: p.name, amt: self.money(p.amt), due: self.dueLabel(p.due) + (p.due < T ? ' · ' + tr('PAST') : ''), acct: nickOf(p.acct),
      bBg: p.remind ? '#FBF1E2' : '#F8FAFD', bBd: p.remind ? '#EBCF9B' : '#E7EDF5', bFg: p.remind ? '#96620A' : '#9AA6B6',
      aria: tr(p.remind ? 'Turn off reminder for {name}' : 'Turn on reminder for {name}', { name: p.name }),
      bell: () => self.setState({ planned: s.planned.map(x => (x.id === p.id ? Object.assign({}, x, { remind: !x.remind }) : x)) })
    }));
    const isExp = s.txType === 'expense';
    const hasAcct = s.accounts.length > 0;

    /* badges — unlocked from the whole history, so an earned badge stays earned */
    const days = this.historyDays();
    const count = id => Object.keys(s.prayers).filter(d => s.prayers[d][id]).length;
    const bestStudyWeek = (() => {
      const byWeek = {};
      s.studyLog.forEach(x => { if (D.isValid(x.date)) { const k = D.monday(x.date); byWeek[k] = (byWeek[k] || 0) + x.min; } });
      return Object.keys(byWeek).reduce((a, k) => Math.max(a, byWeek[k]), 0);
    })();
    const finishedCount = finished.length;
    const minStat = Math.min(...stats.map(x => x.lvl));
    const wDays = s.workouts.map(w => w.date).filter(D.isValid);
    const badgeDefs = [
      { name: 'First Light', desc: '30 Fajr prayers kept', on: count('fajr') >= 30 },
      { name: 'Iron Will', desc: '7-day workout streak', on: this.longestRun(wDays, d => wDays.indexOf(d) >= 0) >= 7 },
      { name: 'Night Owl', desc: '20 Isha prayers kept', on: count('isha') >= 20 },
      { name: 'Deep Focus', desc: '10 h study in a week', on: bestStudyWeek >= 600 },
      { name: 'Page Turner', desc: 'Finish 5 books', on: finishedCount >= 5 },
      { name: 'Unbroken', desc: '30-day streak', on: Math.max(streak, this.longestRun(days, d => this.dayXp(d) > 0)) >= 30 },
      { name: 'Balanced', desc: 'Every stat at level 10', on: minStat >= 10 },
      { name: 'Double Digits', desc: 'Reach level 20', on: lv >= 20 }
    ];
    const badges = badgeDefs.map(b => ({
      name: tr(b.name), desc: tr(b.desc), bg: b.on ? A.s : '#EDF1F7', stroke: b.on ? A.i : '#8B97A8',
      fg: b.on ? '#131A26' : '#6B7686', showOn: dsp(b.on), showOff: dsp(!b.on)
    }));

    /* settings */
    const swatches = this.ACC.map(a => {
      const on = A.id === a.id;
      return { c: a.c, ring: on ? '#131A26' : 'rgba(0,0,0,0)', shadow: on ? '0 2px 8px rgba(19,26,38,.25)' : 'none',
        aria: tr('Use the {name} accent', { name: tr(a.name) }), pick: () => self.setState({ accent: a.id }) };
    });
    const notifDefs = [
      { k: 'prayer', label: 'Prayer times', sub: 'FIVE REMINDERS DAILY' },
      { k: 'quest', label: 'Quest due', sub: 'MORNING AND EVENING' },
      { k: 'streak', label: 'Streak at risk', sub: 'IF NOTHING LOGGED BY 21:00' },
      { k: 'payment', label: 'Planned payments', sub: 'TWO DAYS BEFORE DUE' }
    ];
    const notifs = notifDefs.map(n => {
      const on = !!s.notif[n.k];
      return {
        label: tr(n.label), sub: tr(n.sub), track: on ? A.c : '#D3DBE6', knob: on ? 18 : 2,
        aria: tr(on ? 'Turn off {name}' : 'Turn on {name}', { name: tr(n.label) }),
        toggle: () => { const nn = Object.assign({}, s.notif); nn[n.k] = !on; self.setState({ notif: nn }); }
      };
    });
    const rateDefs = [
      { k: 'workout', label: 'Workout', cat: 'body' }, { k: 'prayer', label: 'Prayer', cat: 'spirit' },
      { k: 'quest', label: 'Quest', cat: 'work' }, { k: 'work', label: 'Work session', cat: 'work' },
      { k: 'study', label: 'Study session', cat: 'mind' }, { k: 'read', label: '10 pages read', cat: 'mind' }
    ];
    const rates = rateDefs.map(r => ({
      label: tr(r.label), code: tr(C[r.cat].code), ci: C[r.cat].i, v: s.rates[r.k],
      incAria: tr('Increase XP for {name}', { name: tr(r.label) }), decAria: tr('Decrease XP for {name}', { name: tr(r.label) }),
      inc: () => self.bumpRate(r.k, 5), dec: () => self.bumpRate(r.k, -5)
    }));
    const pc = s.prayerCfg, ps = s.prayerStatus || {};
    const pStatus = !prayerSet(pc) ? tr('Set a city and country, or coordinates, to get prayer times.')
      : ps.state === 'loading' ? tr('Updating times…')
      : ps.state === 'error' ? tr(ps.error)
      : times ? (ps.at ? tr('Times for {place}, updated {date}.', { place: place, date: D.short(D.ymd(new Date(ps.at))) }) : tr('Times for {place}.', { place: place }))
      : tr('Tap Update times to download this month.');

    /* nav */
    const navFor = id => {
      const on = s.screen === id;
      return { bg: on ? A.s : 'transparent', bar: on ? A.c : 'transparent', fg: on ? A.i : '#6B7686', cur: on ? 'page' : 'false' };
    };

    const hr = new Date().getHours();
    const greet = tr(hr < 5 ? 'Still up' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening');
    const metricBits = [];
    if (s.weight) metricBits.push(tr('{n} kg', { n: s.weight }));
    if (s.height) metricBits.push(tr('{n} cm', { n: s.height }));
    if (s.birth) metricBits.push(tr('born {date}', { date: s.birth }));

    const trackKick = {
      workouts: tr('{n} SESSIONS LOGGED', { n: s.workouts.length }),
      books: tr('{n} IN PROGRESS · {f} FINISHED', { n: reading.length, f: finishedCount }),
      work: tr('{n} H THIS WEEK', { n: weekHours }),
      study: tr('{n} MIN OF FOCUS', { n: s.studyLog.reduce((a, x) => a + x.min, 0) }),
      prayers: tr('{n} OF {total} PRAYERS THIS WEEK', { n: pDone, total: pElapsed }),
      week: tr('EVERYTHING YOU FINISHED, {range}', { range: this.weekRange() })
    }[s.tab];

    /* week in review */
    const wkXps = week.map(d => this.dayXp(d));
    const wkMax = Math.max(1, ...wkXps);
    const weekBars = week.map((d, i) => ({
      l: dayLetter(i), xp: wkXps[i] ? String(wkXps[i]) : '·', h: Math.max(4, Math.round((wkXps[i] / wkMax) * 74)),
      c: d === T ? A.c : (wkXps[i] ? '#BFD9EC' : '#E2E8F1'), lc: d === T ? A.i : '#6B7686'
    }));
    const wkWorkouts = s.workouts.filter(w => this.inWeek(w.date));
    const wkStudy = s.studyLog.filter(x => this.inWeek(x.date));
    const wkStudyMin = wkStudy.reduce((a, x) => a + x.min, 0);
    const doneQuests = s.quests.filter(q => q.done && this.inWeek(q.doneOn)).length;
    const tally = this.prayerTally();
    const weekTiles = [
      { v: doneQuests, code: tr('QST'), label: tr('quests done'), bg: A.s, bd: A.c, fg: A.i },
      { v: wkWorkouts.length, code: tr('BDY'), label: tr('workouts'), bg: C.body.s, bd: C.body.b, fg: C.body.i },
      { v: tally.total, code: tr('SPR'), label: tr('of 35 prayers'), bg: C.spirit.s, bd: C.spirit.b, fg: C.spirit.i },
      { v: wkStudyMin, code: tr('MND'), label: tr('min studied'), bg: C.mind.s, bd: C.mind.b, fg: C.mind.i },
      { v: weekHours, code: tr('WRK'), label: tr('hours worked'), bg: C.work.s, bd: C.work.b, fg: C.work.i }
    ];
    const weekContents = [
      { t: tr('{n} quests, with category and XP', { n: doneQuests }), c: A.c },
      { t: tr('{n} workouts and their minutes', { n: wkWorkouts.length }), c: C.body.c },
      { t: tr('Prayer tally, {n} of 35 kept', { n: tally.total }), c: C.spirit.c },
      { t: tr('{n} study sessions, {h} h of work', { n: wkStudy.length, h: weekHours }), c: C.work.c },
      { t: tr('Reading progress and finished books'), c: C.mind.c },
      { t: tr('Attribute levels and total XP'), c: '#6B7686' }
    ];

    const plan = this.workoutPlan(), wkDone = s.workouts.some(w => w.date === T);

    return {
      ac: A.c, aci: A.i, acs: A.s, accentName: tr(A.name), lang: lang(),
      today: T,

      isWelcome: s.screen === 'welcome', isApp: s.screen !== 'welcome',
      onb1: s.onbStep === 1, onb2: s.onbStep === 2,
      toStep2: () => self.setState({ onbStep: 2 }),
      toStep1: () => self.setState({ onbStep: 1 }),
      beginApp: () => self.setState({ screen: 'dash' }),
      fName: s.name, fBirth: s.birth, fWeight: s.weight, fHeight: s.height,
      onName: this.field('name'), onBirth: this.field('birth'), onWeight: this.field('weight'), onHeight: this.field('height'),
      previewName: s.name || tr('[YOUR NAME]'),
      previewMeta: metricBits.length ? metricBits.join(' · ') : tr('Metrics added in step 2'),
      previewStats: CATS.map(k => ({ code: tr(C[k].code), label: tr(C[k].label), c: C[k].c, pct: 4 })),

      isDash: s.screen === 'dash', isCal: s.screen === 'calendar', isChar: s.screen === 'character',
      isQuest: s.screen === 'quests', isTrack: s.screen === 'trackers', isMoney: s.screen === 'money', isSet: s.screen === 'settings',
      goDash: this.go('dash'), goCal: this.go('calendar'), goChar: this.go('character'),
      goQuest: this.go('quests'), goTrack: this.go('trackers'), goMoney: this.go('money'), goSet: this.go('settings'),
      nav: { dash: navFor('dash'), cal: navFor('calendar'), char: navFor('character'), quest: navFor('quests'), track: navFor('trackers'), money: navFor('money'), set: navFor('settings') },

      name: s.name || tr('Ascender'), greeting: greet,
      greetLine: tr('{greet}, {name}', { greet: greet, name: s.name || tr('Ascender') }),
      dateLine: dayShort(wIdx) + ' · ' + tDate.getDate() + ' ' + monthShort(tDate.getMonth()) + ' ' + tDate.getFullYear(),
      dateShort: D.short(T), streak: streak,
      streakLine: streak > 0 ? tr('DAY {n} OF STREAK', { n: streak }) : tr('LOG ANYTHING TO START A STREAK'),
      level: lv, nextLevel: lv + 1, title: tr(this.titleFor(lv)), titleUpper: upper(tr(this.titleFor(lv))),
      levelPct: lvPct, xpInto: into, xpNeed: 500, xpLeft: 500 - into, totalXp: total.toLocaleString('en-US'),
      ringLen: Math.round((lvPct / 100) * 301.6 * 10) / 10,
      stats: stats, todayXp: todayXp,

      bgSrc: s.bg || '', bgShow: dsp(!!s.bg), bgVeil: s.bg ? 0.82 : 1, bgClearShow: s.bg ? 'flex' : 'none',
      onBgPhoto: e => self.readImage(e, 'bg'), clearBg: () => self.setState({ bg: null }),
      avSrc: s.avatar || '', avShow: dsp(!!s.avatar), avIcon: dsp(!s.avatar),
      onAvatar: e => self.readImage(e, 'avatar'), resetAvatar: () => self.setState({ avatar: null }),

      prayers: todayPrayers, prayerDone: prayerDone, prayerXp: prayerDone * s.rates.prayer,
      prayerPlace: place ? upper(place) : tr('SET LOCATION'), prayerNeedsSetup: !prayerSet(s.prayerCfg),
      prayerRows: prayerRows, weekPrayerPct: Math.round((pDone / Math.max(1, pElapsed)) * 100),

      rateWorkout: s.rates.workout, rateStudy: s.rates.study,
      toggleWorkout: () => self.toggleWorkout(),
      wkTitle: plan.name || tr('Workout'), wkSub: s.workouts.length ? tr('REPEATS YOUR LAST · {min} MIN · +{xp} XP', { min: plan.min, xp: s.rates.workout }) : tr('QUICK LOG · +{xp} XP', { xp: s.rates.workout }),
      wkBg: wkDone ? '#FCEDEB' : '#131A26', wkBd: wkDone ? '#F2BDB7' : '#131A26',
      wkFg: wkDone ? '#C1372C' : '#FFFFFF', wkLabel: tr(wkDone ? 'Completed today' : 'Mark as done'),

      questCount: s.quests.length, questOpen: openQ.length,
      questPool: openQ.reduce((a, q) => a + q.xp, 0),
      questPreview: s.quests.filter(q => q.when === 'today').slice(0, 3).map(qRow),
      g1: questGroups[0], g2: questGroups[1], g3: questGroups[2], filters: filters,
      nqTitle: s.nqTitle, nqCat: s.nqCat, nqWhen: s.nqWhen,
      onNqTitle: this.field('nqTitle'), onNqCat: this.field('nqCat'), onNqWhen: this.field('nqWhen'),
      addQuest: () => self.addQuest(),

      book: lead || { title: tr('No book open'), author: tr('Add one in Trackers, Books'), page: 0, pages: 0, pct: 0 },
      hasBook: !!lead,
      addPages: () => (lead ? lead.add() : self.setState({ screen: 'trackers', tab: 'books' })),
      bookBtn: tr(lead ? 'Log 10 pages' : 'Add a book'),
      reading: reading, finished: finished, finishedCount: finishedCount,

      legend: ['body', 'mind', 'spirit', 'work', 'payment'].map(k => ({ c: C[k].c, label: upper(tr(C[k].label)) })),
      weekdays: this.DAYS.map((d, idx) => ({ l: dayLetter(idx), c: idx === wIdx ? A.i : '#6B7686' })),
      monthLabel: monthName(m) + ' ' + y,
      prevMonth: () => self.shiftMonth(-1), nextMonth: () => self.shiftMonth(1),
      cells: cells,
      selKicker: sel === T ? tr('TODAY') : upper(dayName(D.weekday(sel))),
      selTitle: selD.getDate() + ' ' + monthName(selD.getMonth()),
      selXp: this.dayXp(sel), selItems: selItems,

      badges: badges, achieveCount: badges.filter(b => b.showOn === 'block').length,

      tabs: [
        { id: 'workouts', label: 'Workouts', dot: C.body.c }, { id: 'books', label: 'Books', dot: C.mind.c },
        { id: 'work', label: 'Work', dot: C.work.c }, { id: 'study', label: 'Study', dot: C.mind.c },
        { id: 'prayers', label: 'Prayers', dot: C.spirit.c }, { id: 'week', label: 'Week', dot: A.c }
      ].map(tb => {
        const on = s.tab === tb.id;
        return { label: tr(tb.label), dot: tb.dot, bg: on ? '#131A26' : '#FFFFFF', bd: on ? '#131A26' : '#DCE3EE', fg: on ? '#FFFFFF' : '#4E5A6C',
          pick: () => self.setState({ tab: tb.id }) };
      }),
      tabWorkouts: s.tab === 'workouts', tabBooks: s.tab === 'books', tabWork: s.tab === 'work',
      tabStudy: s.tab === 'study', tabPrayers: s.tab === 'prayers', tabWeek: s.tab === 'week',
      trackKicker: trackKick,

      readingCount: reading.length, readingEmpty: reading.length ? 'none' : 'flex',
      bTitle: s.bTitle, bAuthor: s.bAuthor, bPages: s.bPages,
      onBTitle: this.field('bTitle'), onBAuthor: this.field('bAuthor'), onBPages: this.field('bPages'),
      addBook: () => self.addBook(),

      weekRange: this.weekRange(), weekTiles: weekTiles, weekBars: weekBars, weekContents: weekContents,
      weekFile: this.weekFile(), weekHref: '#',

      workouts: s.workouts.map(w => ({ name: w.name || tr('Workout'), min: w.min, date: D.isValid(w.date) ? D.short(w.date) : w.date })),
      workoutCount: s.workouts.length, workoutMins: s.workouts.reduce((a, w) => a + w.min, 0),
      workoutsEmpty: s.workouts.length ? 'none' : 'block',
      wName: s.wName, wMin: s.wMin, onWName: this.field('wName'), onWMin: this.field('wMin'),
      addWorkout: () => self.addWorkout(),

      workBars: workBars, weekHours: weekHours,
      workLog: s.workLog.map(j => ({ name: j.name, hours: j.hours, date: D.isValid(j.date) ? D.short(j.date) : j.date })),
      workEmpty: s.workLog.length ? 'none' : 'block',
      jName: s.jName, jHours: s.jHours, onJName: this.field('jName'), onJHours: this.field('jHours'), addWork: () => self.addWork(),

      studyLog: s.studyLog.map(x => ({ name: x.name, min: x.min, date: D.isValid(x.date) ? D.short(x.date) : x.date })),
      studyMins: s.studyLog.reduce((a, x) => a + x.min, 0), studyEmpty: s.studyLog.length ? 'none' : 'block',
      sSubj: s.sSubj, sMin: s.sMin, onSSubj: this.field('sSubj'), onSMin: this.field('sMin'),
      addStudy: () => self.addStudy(),

      accounts: accounts, accountOpts: s.accounts.map(a => ({ id: a.id, nick: a.nick })),
      hasAccounts: hasAcct, noAccounts: !hasAcct, canAddAccount: s.accounts.length < 3,
      accountCount: s.accounts.length,
      naOpen: s.naOpen, openAccount: () => self.setState({ naOpen: true }), closeAccount: () => self.setState({ naOpen: false }),
      naNick: s.naNick, naNum: s.naNum, naBal: s.naBal,
      onNaNick: this.field('naNick'), onNaNum: this.field('naNum'), onNaBal: this.field('naBal'),
      naColors: CARD_COLORS.map(c => ({ c: c, on: s.naColor === c, ring: s.naColor === c ? '#131A26' : 'rgba(0,0,0,0)',
        aria: tr('Card colour {n}', { n: CARD_COLORS.indexOf(c) + 1 }), pick: () => self.setState({ naColor: c }) })),
      naColor: s.naColor, naPreviewNick: s.naNick.trim() || tr('New account'),
      naPreviewNum: '•••• •••• •••• ' + (String(s.naNum).replace(/\D/g, '').slice(-4) || '····'),
      naPreviewBal: self.money(Number(s.naBal) || 0),
      addAccount: () => self.addAccount(),
      netWorth: this.money(s.accounts.reduce((a, x) => a + x.bal, 0)),
      selAcctNick: hasAcct ? upper(nickOf(curAcct)) : tr('NO ACCOUNT'),
      txns: txns, txEmpty: txns.length ? 'none' : 'block', txLabel: s.txLabel, txAmt: s.txAmt,
      onTxLabel: this.field('txLabel'), onTxAmt: this.field('txAmt'),
      pickExpense: () => self.setState({ txType: 'expense' }), pickIncome: () => self.setState({ txType: 'income' }),
      expBg: isExp ? '#FCEDEB' : '#F8FAFD', expBd: isExp ? '#E05A4E' : '#E7EDF5', expFg: isExp ? '#C1372C' : '#6B7686',
      incBg: isExp ? '#F8FAFD' : '#E6F5F3', incBd: isExp ? '#E7EDF5' : '#0F9488', incFg: isExp ? '#6B7686' : '#0B7268',
      addTxn: () => self.addTxn(),
      planned: planned, plannedCount: upcoming.length, plannedEmpty: planned.length ? 'none' : 'block',
      plannedTotal: this.money(upcoming.reduce((a, p) => a + p.amt, 0)),
      ppName: s.ppName, ppAmt: s.ppAmt, ppDue: s.ppDue, ppAcct: s.accounts.some(x => x.id === s.ppAcct) ? s.ppAcct : (s.accounts[0] ? s.accounts[0].id : ''),
      ppMinDate: T,
      onPpName: this.field('ppName'), onPpAmt: this.field('ppAmt'), onPpDue: this.field('ppDue'), onPpAcct: this.field('ppAcct'),
      addPlanned: () => self.addPlanned(),

      profileMeta: metricBits.length ? metricBits.join(' · ') : tr('Metrics not set'),
      swatches: swatches, notifs: notifs, rates: rates,
      setColRates: s.setCol !== 'prayer', setColPrayer: s.setCol === 'prayer',
      showRates: () => self.setState({ setCol: 'rates' }), showPrayer: () => self.setState({ setCol: 'prayer' }),
      pcCity: pc.city, pcCountry: pc.country, pcLat: pc.lat, pcLon: pc.lon, pcUseCoords: !!pc.useCoords,
      pcMethod: String(pc.method), pcSchool: String(pc.school),
      onPcCity: e => self.setPrayerCfg('city', e.target.value), onPcCountry: e => self.setPrayerCfg('country', e.target.value),
      onPcLat: e => self.setPrayerCfg('lat', e.target.value), onPcLon: e => self.setPrayerCfg('lon', e.target.value),
      onPcMethod: e => self.setPrayerCfg('method', Number(e.target.value)),
      pcByCity: () => self.setPrayerCfg('useCoords', false), pcByCoords: () => self.setPrayerCfg('useCoords', true),
      methods: METHODS.map(x => ({ id: String(x.id), name: tr(x.name) })),
      schools: SCHOOLS.map(x => {
        const on = Number(pc.school) === x.id;
        return { name: tr(x.name), sub: tr(x.sub), on: on, bg: on ? A.s : '#fff', bd: on ? A.c : '#DDE4EF', fg: on ? A.i : '#4B5768',
          pick: () => self.setPrayerCfg('school', x.id) };
      }),
      whereOpts: [['city', 'City', false], ['coords', 'Coordinates', true]].map(o => {
        const on = !!pc.useCoords === o[2];
        return { label: tr(o[1]), on: on, bg: on ? A.s : '#fff', bd: on ? A.c : '#DDE4EF', fg: on ? A.i : '#4B5768',
          pick: () => self.setPrayerCfg('useCoords', o[2]) };
      }),
      pcStatus: pStatus, pcStatusBad: ps.state === 'error', pcBusy: ps.state === 'loading',
      exportHref: '#',
      resetAll: () => self.resetAll(),
      resetLabel: tr(s.resetArm ? 'Tap again to erase' : 'Reset all data'),
      resetBg: s.resetArm ? '#E05A4E' : '#FDF3F2', resetBd: s.resetArm ? '#E05A4E' : '#F2BDB7', resetFg: s.resetArm ? '#FFFFFF' : '#C1372C',

      hasToast: !!s.toast,
      toast: s.toast
        ? { c: s.toast.c, label: s.toast.label, head: s.toast.amt > 0 ? '+' + s.toast.amt + ' XP' : '', headShow: s.toast.amt > 0 ? 'inline' : 'none' }
        : { c: '#131A26', label: '', head: '', headShow: 'none' }
    };
  }
}
