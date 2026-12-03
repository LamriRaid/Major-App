/* Major — app entry.
 *   logic.js    state, actions, XP rules, renderVals()   (grown from the prototype)
 *   views.js    portrait layout      landscape.js  the approved 844x390 layout
 *   storage.js  on-device persistence
 *   prayer.js   Aladhan prayer times  notify.js  reminder planning   dates.js  date helpers
 * This file adds the view switch (Major) and the platform layer (App).
 */
import { h, render } from './vendor/preact.mjs';
import { html, Welcome, Dash, Cal, Char, Quests, Track, Money, Settings, TabBar, Toast } from './views.js';
import { Landscape } from './landscape.js';
import { Logic } from './logic.js';
import * as store from './storage.js';
import * as prayer from './prayer.js';
import { plan as planNotifications } from './notify.js';
import * as D from './dates.js';
import * as native from './native.js';
import { reportPdf } from './report.js';
import { t, setLang, lang, dir, isRtl, LANGS } from './i18n.js';

/* =====================================================================
 * Major: chooses the layout and renders it.
 * ===================================================================== */
class Major extends Logic {
  /* Layout preference: 'portrait' (default, reflowed for phones) or 'landscape'
   * (the approved 844x390 prototype layout, scaled to fit the screen). */
  setLayout(l) { this.setState({ layout: l }); }

  componentDidMount() {
    this._fit = () => this.fitLandscape();
    window.addEventListener('resize', this._fit);
    if (this.props.layout) this.setState({ layout: this.props.layout });
    if (this.props.lang) this.setState({ lang: this.props.lang });
    this.syncDocLang();
    this.fitLandscape();
  }

  syncDocLang() {
    const el = document.documentElement;
    if (el.lang !== lang()) el.lang = lang();
    if (el.dir !== dir()) el.dir = dir();
  }

  componentDidUpdate(prev, prevState) {
    this.syncDocLang();
    if (prevState && (prevState.screen !== this.state.screen || prevState.tab !== this.state.tab)) window.scrollTo(0, 0);
    this.fitLandscape();
  }

  /* Scale the fixed 844x390 frame to the largest size that fits inside the safe area. */
  fitLandscape() {
    const stage = document.querySelector('.land-stage');
    const frame = document.querySelector('.land-frame');
    if (!stage || !frame) return;
    const cs = getComputedStyle(stage);
    const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const hgt = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const k = Math.min(w / 844, hgt / 390);
    frame.style.width = 844 * k + 'px';
    frame.style.height = 390 * k + 'px';
    frame.firstElementChild.style.transform = 'scale(' + k + ')';
  }

  render() {
    setLang(this.state.lang);              // null = follow the phone's language
    const v = this.renderVals();
    const layout = this.state.layout || 'portrait';
    v.langOpts = LANGS.map(o => {
      const on = lang() === o.id;
      return { id: o.id, label: o.label, on: on, pick: () => this.setState({ lang: o.id }),
        bg: on ? v.acs : '#fff', bd: on ? v.ac : '#DDE4EF', fg: on ? v.aci : '#4B5768' };
    });
    v.layoutOpts = [['portrait', 'Portrait'], ['landscape', 'Landscape']].map(o => {
      const on = layout === o[0];
      return { id: o[0], label: t(o[1]), pick: () => this.setLayout(o[0]), on: on,
        bg: on ? v.acs : '#fff', bd: on ? v.ac : '#DDE4EF', fg: on ? v.aci : '#4B5768' };
    });

    if (layout === 'landscape') {
      return html`
        <div class="land-stage" dir=${dir()} lang=${lang()}>
          <div class="land-frame"><div class="land-scale">${Landscape(v)}</div></div>
        </div>`;
    }
    const screen = v.isDash ? Dash(v) : v.isCal ? Cal(v) : v.isChar ? Char(v) : v.isQuest ? Quests(v)
      : v.isTrack ? Track(v) : v.isMoney ? Money(v) : v.isSet ? Settings(v) : null;
    return html`
      <div class="root" dir=${dir()} lang=${lang()} style="--ac:${v.ac};--aci:${v.aci};--acs:${v.acs};">
        ${v.isWelcome ? Welcome(v) : null}
        ${v.isApp ? html`${screen}${TabBar(v)}` : null}
        ${Toast(v)}
      </div>`;
  }
}

/* =====================================================================
 * Platform services: Android (native.js) when running in the app, browser fallbacks otherwise.
 * ===================================================================== */
export const platform = {
  /* Replace every pending reminder with this list. Returns 'ok' | 'denied' | 'unavailable'. */
  async schedule(list) {
    window.__majorScheduled = list;
    return native.isNative ? native.scheduleAll(list) : 'unavailable';
  },
  /* Hand a finished file to the user. */
  async saveFile(name, blob, anchor) {
    if (anchor._url) URL.revokeObjectURL(anchor._url);
    anchor._url = URL.createObjectURL(blob);
    anchor.href = anchor._url;               // the browser follows the href set during the click
    anchor.download = name;
  },
  /* For files that take a moment to build: download once ready. */
  download(name, blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
};

/* =====================================================================
 * App: persistence, the clock, prayer times and reminders.
 * ===================================================================== */
const NOTIFY_KEYS = ['prayers', 'prayerTimes', 'quests', 'notif', 'planned', 'xpLog', 'accounts', 'lang'];

class App extends Major {
  constructor(props) {
    super(props);
    const saved = props.saved;
    if (saved) {
      Object.assign(this.state, saved.data);
      if (saved.bg) this.state.bg = saved.bg;
      if (saved.avatar) this.state.avatar = saved.avatar;
      this.state.screen = saved.onboarded ? (props.start && props.start !== 'welcome' ? props.start : 'dash') : 'welcome';
      if (saved.recovered) this.state.toast = { amt: 0, label: t('Saved data was unreadable and has been set aside'), c: '#E05A4E' };
    }
    this._day = D.today();
  }

  componentDidMount() {
    super.componentDidMount();
    window.__majorApp = this;                        // used by the test suite
    if (this.state.toast) this.ping();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') this.saveNow();
      else this.tick();
    });
    window.addEventListener('pagehide', () => this.saveNow());
    this._clock = setInterval(() => this.tick(), 30000);
    /* Android lifecycle: Capacitor also fires document pause/resume. */
    document.addEventListener('pause', () => this.saveNow());
    document.addEventListener('resume', () => this.tick());
    native.onAppState(active => (active ? this.tick() : this.saveNow()));
    native.onBack(() => this.back());
    native.lockOrientation(this.state.layout || 'portrait');
    this.syncBars();
    native.hideSplash();
    this.saveNow();
    this.ensurePrayerTimes(false);
    this.replan();
  }

  /* Midnight: re-render so "today" moves, then refresh times and reminders. */
  tick() {
    const t = D.today();
    if (t === this._day) return;
    this._day = t;
    const d = D.parse(t);
    this.setState({ selDate: t, calY: d.getFullYear(), calM: d.getMonth() });
    this.ensurePrayerTimes(false);
    this.replan();
  }

  componentDidUpdate(prev, prevState) {
    super.componentDidUpdate(prev, prevState);
    const s = this.state;
    const dirty = s.screen !== prevState.screen && (s.screen === 'welcome' || prevState.screen === 'welcome')
      || store.PERSIST.some(k => s[k] !== prevState[k]);
    if (dirty) {
      clearTimeout(this._saveT);
      this._saveT = setTimeout(() => this.saveNow(), 250);
    }
    ['bg', 'avatar'].forEach(k => { if (s[k] !== prevState[k]) this.persistPhoto(k, s[k], prevState[k]); });
    if (NOTIFY_KEYS.some(k => s[k] !== prevState[k])) this.replan();
    if (s.layout !== prevState.layout) native.lockOrientation(s.layout || 'portrait');
    if (s.layout !== prevState.layout || s.screen !== prevState.screen) this.syncBars();
  }

  syncBars() { native.navBarOnDark(this.state.screen === 'welcome' && (this.state.layout || 'portrait') === 'portrait'); }

  /* Android back button: close the open form, then return to Home, then leave the app. */
  back() {
    const s = this.state;
    if (s.naOpen) this.setState({ naOpen: false });
    else if (s.screen === 'welcome' && s.onbStep === 2) this.setState({ onbStep: 1 });
    else if (s.screen !== 'dash' && s.screen !== 'welcome') this.setState({ screen: 'dash' });
    else { this.saveNow(); native.exitApp(); }
  }

  /* ---------- persistence ---------- */
  async saveNow() {
    clearTimeout(this._saveT);
    const err = await store.save(this.state);
    if (err && !this._warned) {
      this._warned = true;
      this.notify(err === 'full' ? 'Storage is full. Recent changes are not saved' : 'Could not save your data', true);
    } else if (!err) this._warned = false;
  }

  async persistPhoto(which, url, previous) {
    const err = await store.savePhoto(which, url);
    if (err) {
      const p = {}; p[which] = previous; this.setState(p);
      this.notify(err === 'full' ? 'Not enough space to keep that photo' : 'Could not save that photo', true);
    }
  }

  /* label is English text; it is shown in the current language. */
  notify(label, bad, vars) {
    this.setState({ toast: { amt: 0, label: t(label, vars), c: bad ? '#E05A4E' : '#0F9488' } });
    this.ping();
  }

  /* ---------- prayer times ---------- */
  /* Keeps this month cached (and next month during its last week). force re-downloads. */
  async ensurePrayerTimes(force) {
    const s = this.state, cfg = s.prayerCfg;
    if (!prayer.isSet(cfg) || this._pBusy) return;
    const key = prayer.cfgKey(cfg), t = D.today(), d = D.parse(t);
    const months = [[d.getFullYear(), d.getMonth() + 1]];
    if (d.getDate() > new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - 7) {
      const n = new Date(d.getFullYear(), d.getMonth() + 1, 1);
      months.push([n.getFullYear(), n.getMonth() + 1]);
    }
    const have = key === s.prayerKey ? s.prayerTimes : {};
    const need = months.filter(([y, m]) => force || !have[y + '-' + D.pad(m) + '-01']);
    if (!need.length) return;
    this._pBusy = true;
    this.setState({ prayerStatus: Object.assign({}, s.prayerStatus, { state: 'loading' }) });
    try {
      const times = Object.assign({}, have);
      for (const [y, m] of need) Object.assign(times, await prayer.fetchMonth(cfg, y, m));
      const keep = D.addDays(t, -40), pruned = {};
      Object.keys(times).forEach(k => { if (k >= keep) pruned[k] = times[k]; });
      this.setState({ prayerTimes: pruned, prayerKey: key, prayerStatus: { state: 'ok', error: '', at: Date.now() } });
    } catch (e) {
      this.setState({ prayerStatus: { state: 'error', error: prayer.errorText(e.kind), at: (s.prayerStatus || {}).at || null } });
    } finally {
      this._pBusy = false;
    }
  }

  /* ---------- reminders ---------- */
  replan() {
    clearTimeout(this._planT);
    this._planT = setTimeout(() => {
      const s = this.state, t = D.today();
      const nick = id => { const a = s.accounts.find(x => x.id === id); return a ? a.nick : ''; };
      const list = planNotifications({
        today: t, prayerTimes: s.prayerTimes, prayers: s.prayers, notif: s.notif, quests: s.quests,
        streak: this.streak(), loggedToday: this.dayXp(t) > 0,
        planned: s.planned.map(p => Object.assign({}, p, { acctNick: nick(p.acct) }))
      }, new Date(), n => this.money(n));
      platform.schedule(list).then(r => {
        if (r === 'denied' && !this._deniedSaid) {
          this._deniedSaid = true;
          this.notify('Notifications are off for Major in Android settings', true);
        }
      }).catch(() => { /* a failed reschedule is retried on the next change */ });
    }, 600);
  }

  /* ---------- photos, import, export ---------- */
  /* Photos are downscaled before storing: background 1600px, avatar 512px, JPEG 85%. */
  readImage(e, key) {
    const input = e.target, f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    this.loadPhoto(URL.createObjectURL(f), key, true);
  }

  /* On Android the Background/Photo buttons open the system Photo Picker instead of a file input. */
  pickPhoto(key) {
    if (!native.isNative) return false;
    native.pickPhoto().then(url => { if (url) this.loadPhoto(url, key, false); });
    return true;
  }

  loadPhoto(url, key, revoke) {
    const max = key === 'avatar' ? 512 : 1600;
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      if (revoke) URL.revokeObjectURL(url);
      const p = {}; p[key] = c.toDataURL('image/jpeg', 0.85); this.setState(p);
    };
    img.onerror = () => { if (revoke) URL.revokeObjectURL(url); this.notify('That file is not an image this device can read', true); };
    img.src = url;
  }

  onImport(e) {
    const input = e.target, f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const patch = store.parseImport(r.result);
        patch.seq = Math.max(patch.seq, this.state.seq);
        patch.resetArm = false;
        this.setState(patch);
        this.notify('Data imported');
      } catch (err) { this.notify(err.message || 'Could not read that file', true, err.vars); }
    };
    r.readAsText(f);
  }

  /* Android: save into Documents/Major, then offer the share sheet. */
  async keepFile(name, base64) {
    try {
      const where = await native.exportFile(name, base64);
      this.notify(where ? 'Saved to {where}' : 'Ready to share {name}', false, { where: where, name: name });
    } catch (e) { this.notify('Could not save {name}', true, { name: name }); }
  }

  renderVals() {
    const v = super.renderVals();
    const s = this.state, cfg = s.prayerCfg;
    v.onImport = e => this.onImport(e);
    /* Files are built when tapped, not on every render. */
    v.onExport = e => {
      const json = JSON.stringify(store.exportDoc(this.state), null, 2), name = 'major-data-' + D.today() + '.json';
      if (native.isNative) { e.preventDefault(); this.keepFile(name, btoa(unescape(encodeURIComponent(json)))); return; }
      platform.saveFile(name, new Blob([json], { type: 'application/json' }), e.currentTarget);
    };
    v.onWeekPdf = e => {
      e.preventDefault();
      if (this._pdfBusy) return;
      this._pdfBusy = true;
      const name = this.weekFile();
      reportPdf(this.weekReport()).then(pdf => {
        if (native.isNative) return this.keepFile(name, btoa(pdf));
        const bytes = new Uint8Array(pdf.length);
        for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 255;
        platform.download(name, new Blob([bytes], { type: 'application/pdf' }));
      }).catch(() => this.notify('Could not save {name}', true, { name: name }))
        .then(() => { this._pdfBusy = false; });
    };
    v.pickBg = () => this.pickPhoto('bg');
    v.pickAvatar = () => this.pickPhoto('avatar');
    v.pcUpdate = () => this.ensurePrayerTimes(true);
    if (prayer.isSet(cfg) && s.prayerKey && prayer.cfgKey(cfg) !== s.prayerKey && !v.pcBusy && !v.pcStatusBad) {
      v.pcStatus = t('Location or method changed. Tap Update times to apply it.');
      v.pcStatusBad = false;
    }
    return v;
  }
}

/* Development aid, standing in for the design tool's Tweaks panel:
 * ?start=dash|calendar|...   ?layout=portrait|landscape */
const q = new URLSearchParams(location.search);
if (native.isNative) store.useNative(native.backend, native.photoFiles);
const saved = await store.load();
render(h(App, { saved, start: q.get('start') || undefined, accent: q.get('accent') || undefined, layout: q.get('layout') || undefined, lang: q.get('lang') || undefined }), document.getElementById('app'));
