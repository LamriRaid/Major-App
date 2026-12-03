/* Major — on-device persistence.
 *
 * One JSON document holds the data model (SPEC.md §5) plus device preferences.
 * Photos are stored under their own keys so the main document stays small and
 * quick to write on every change.
 *
 * In a browser everything goes to localStorage. On Android (useNative) the document
 * goes to Capacitor Preferences (SharedPreferences) and photos to private files.
 */

const KEY = 'major.data';
const KEY_BAK = 'major.data.unreadable';
const KEY_IMG = { bg: 'major.photo.bg', avatar: 'major.photo.avatar' };
export const VERSION = 2;

/* Everything that must survive a restart. Form drafts, toasts and the
 * selected tab/day are deliberately left out. */
export const PERSIST = [
  // profile
  'name', 'birth', 'weight', 'height',
  // progression: stats plus a per-day ledger (drives calendar, week chart, streak, badges)
  'xp', 'xpLog',
  // trackers, every entry dated 'YYYY-MM-DD'
  'prayers', 'pagesLog', 'quests', 'workouts', 'books', 'workLog', 'studyLog',
  // money
  'accounts', 'acct', 'txns', 'planned',
  // settings
  'rates', 'notif', 'accent', 'layout', 'lang',
  // prayer times: location/method, and the cached month(s) of times
  'prayerCfg', 'prayerTimes', 'prayerKey', 'prayerStatus',
  // id counter shared by every list
  'seq'
];

/* Browser backend. On Android, useNative() swaps in Capacitor Preferences for the data
 * document and app-private files for the photos. */
let backend = {
  get: async (k) => localStorage.getItem(k),
  set: async (k, v) => localStorage.setItem(k, v),
  remove: async (k) => localStorage.removeItem(k)
};
let photos = {
  read: async (which) => backend.get(KEY_IMG[which]),
  write: async (which, url) => { if (url) await backend.set(KEY_IMG[which], url); else await backend.remove(KEY_IMG[which]); }
};
export function useNative(prefs, photoFiles) { backend = prefs; photos = photoFiles; }

/* Returns { data, onboarded, bg, avatar } or null on first run.
 * An unreadable document is moved aside (never silently deleted) and treated as a first run. */
export async function load() {
  let raw;
  try { raw = await backend.get(KEY); } catch (e) { return null; }
  if (!raw) return null;
  let doc;
  try { doc = JSON.parse(raw); } catch (e) {
    try { await backend.set(KEY_BAK, raw); } catch (e2) { /* nothing more we can do */ }
    await backend.remove(KEY);
    return { data: {}, onboarded: false, recovered: true };
  }
  doc = migrate(doc);
  const out = { data: pick(doc.data || {}), onboarded: !!doc.onboarded };
  try {
    out.bg = (await photos.read('bg')) || null;
    out.avatar = (await photos.read('avatar')) || null;
  } catch (e) { /* photos are optional */ }
  return out;
}

/* Writes the data document. Returns null on success or an error string. */
export async function save(state) {
  const doc = { version: VERSION, savedAt: new Date().toISOString(), onboarded: state.screen !== 'welcome', data: pick(state) };
  try { await backend.set(KEY, JSON.stringify(doc)); return null; }
  catch (e) { return quota(e) ? 'full' : 'failed'; }
}

/* Writes or clears one photo ('bg' | 'avatar'). Returns null or an error string. */
export async function savePhoto(which, dataUrl) {
  try {
    await photos.write(which, dataUrl);
    return null;
  } catch (e) { return quota(e) ? 'full' : 'failed'; }
}

function pick(src) {
  const o = {};
  PERSIST.forEach(k => { if (src[k] !== undefined) o[k] = src[k]; });
  return o;
}

/* Schema changes, one step per version.
 * v1 (stages 1-3) held the prototype's demo character on a fake calendar. Its logs have
 * no real dates, so only the profile and preferences are carried forward. */
function migrate(doc) {
  if (!doc || typeof doc !== 'object') return { version: VERSION, data: {} };
  if ((doc.version || 1) < 2) {
    const keep = {}, d = doc.data || {};
    ['name', 'birth', 'weight', 'height', 'rates', 'notif', 'accent', 'layout', 'lang'].forEach(k => { if (d[k] !== undefined) keep[k] = d[k]; });
    doc = { version: 2, onboarded: doc.onboarded, data: keep };
  }
  if (doc.data && doc.data.prayerStatus && doc.data.prayerStatus.state === 'loading') doc.data.prayerStatus.state = 'idle';
  return doc;
}

function quota(e) {
  return e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014);
}

/* ---------- import / export (the Settings > Data card) ---------- */

export function exportDoc(state) {
  const d = pick(state);
  d.bg = state.bg || null;
  d.avatar = state.avatar || null;
  return { app: 'Major', version: VERSION, exportedOn: new Date().toISOString(), data: d };
}

/* Accepts this app's export format (version 2 and later).
 * Returns a state patch, or throws with a readable message. */
export function parseImport(text) {
  let doc;
  try { doc = JSON.parse(text); } catch (e) { throw new Error('That file is not valid JSON'); }
  if (!doc || typeof doc !== 'object') throw new Error('That file is not a Major export');
  const d = doc.data && typeof doc.data === 'object' ? doc.data : doc;
  if (doc.app !== 'Major' && !d.xp) throw new Error('That file is not a Major export');
  if (!doc.version || doc.version < 2 || d.prayerWeek) throw new Error('That file was made by an earlier test build and has no real dates');

  const patch = {};
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const shape = {
    xp: isObj, xpLog: isObj, prayers: isObj, pagesLog: isObj, rates: isObj, notif: isObj,
    prayerCfg: isObj, prayerTimes: isObj,
    quests: Array.isArray, workouts: Array.isArray, books: Array.isArray, workLog: Array.isArray,
    studyLog: Array.isArray, accounts: Array.isArray, txns: Array.isArray, planned: Array.isArray
  };
  PERSIST.forEach(k => {
    if (d[k] === undefined) return;
    if (k === 'layout' || k === 'lang') return;     // this phone keeps its own layout and language
    if (shape[k] && !shape[k](d[k])) { const e = new Error('The "{k}" section is damaged'); e.vars = { k: k }; throw e; }
    patch[k] = d[k];
  });
  ['bg', 'avatar'].forEach(k => {
    if (typeof d[k] === 'string' && d[k].indexOf('data:image/') === 0) patch[k] = d[k];
  });

  /* The id counter must stay above every imported id, or new items would collide. */
  let max = typeof patch.seq === 'number' ? patch.seq : 0;
  ['quests', 'workouts', 'books', 'workLog', 'studyLog', 'txns', 'planned'].forEach(k => {
    (patch[k] || []).forEach(it => { if (it && typeof it.id === 'number' && it.id > max) max = it.id; });
  });
  (patch.accounts || []).forEach(a => { const n = Number(String(a && a.id).replace(/\D/g, '')); if (n > max) max = n; });
  patch.seq = Math.max(max, 100);
  return patch;
}
