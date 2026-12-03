/* Major — Android platform bridge (Capacitor 8).
 *
 * Capacitor injects every installed native plugin as window.Capacitor.Plugins.<Name>,
 * so no bundler is needed. In a desktop browser isNative is false and app.js uses
 * its browser fallbacks instead; nothing here runs.
 */
import { t } from './i18n.js';
const Cap = window.Capacitor;
export const isNative = !!(Cap && typeof Cap.isNativePlatform === 'function' && Cap.isNativePlatform());
const plug = name => (isNative && Cap.Plugins && Cap.Plugins[name]) || null;

/* ---------- storage: Preferences (Android SharedPreferences) + app-private files ---------- */
export const backend = {
  get: async k => (await plug('Preferences').get({ key: k })).value,
  set: async (k, v) => { await plug('Preferences').set({ key: k, value: v }); },
  remove: async k => { await plug('Preferences').remove({ key: k }); }
};

/* Photos live as files in the app's private data folder, not in Preferences. */
export const photoFiles = {
  async read(which) {
    try { return (await plug('Filesystem').readFile({ path: 'photos/' + which + '.txt', directory: 'DATA', encoding: 'utf8' })).data || null; }
    catch (e) { return null; }
  },
  async write(which, dataUrl) {
    if (dataUrl) await plug('Filesystem').writeFile({ path: 'photos/' + which + '.txt', data: dataUrl, directory: 'DATA', encoding: 'utf8', recursive: true });
    else { try { await plug('Filesystem').deleteFile({ path: 'photos/' + which + '.txt', directory: 'DATA' }); } catch (e) { /* already gone */ } }
  }
};

/* ---------- files the user keeps: Documents/Major, then the share sheet ---------- */
export async function exportFile(name, base64, mime) {
  const FS = plug('Filesystem');
  let saved = null;
  try {
    await FS.writeFile({ path: 'Major/' + name, data: base64, directory: 'DOCUMENTS', recursive: true });
    saved = 'Documents/Major/' + name;
  } catch (e) { /* no storage access (Android 7-10 without permission): sharing still works */ }
  const tmp = await FS.writeFile({ path: name, data: base64, directory: 'CACHE' });
  try { await plug('Share').share({ title: name, files: [tmp.uri], dialogTitle: t('Send {name}', { name: name }) }); }
  catch (e) { /* the user closed the share sheet */ }
  return saved;
}

/* ---------- photo picker (Android Photo Picker, no permission needed) ---------- */
export async function pickPhoto() {
  try {
    const r = await plug('Camera').chooseFromGallery({ mediaType: 0, allowMultipleSelection: false, quality: 90, correctOrientation: true });
    const first = r && r.results && r.results[0];
    return first ? first.webPath : null;
  } catch (e) { return null; }                   // cancelled
}

/* ---------- local notifications ---------- */
let channelsReady = false;
async function channels(LN) {
  if (channelsReady) return;
  await LN.createChannel({ id: 'prayer', name: 'Prayer times', description: 'A reminder at each prayer time', importance: 4, visibility: 1, vibration: true });
  await LN.createChannel({ id: 'reminders', name: 'Reminders', description: 'Quests, streak and planned payments', importance: 3, visibility: 1 });
  channelsReady = true;
}

/* Replaces every pending reminder with `list`. Returns 'ok', 'denied' or 'unavailable'. */
export async function scheduleAll(list) {
  const LN = plug('LocalNotifications');
  if (!LN) return 'unavailable';
  await channels(LN);
  let perm = (await LN.checkPermissions()).display;
  if (perm !== 'granted' && list.length && perm.indexOf('prompt') === 0) perm = (await LN.requestPermissions()).display;
  const pending = (await LN.getPending()).notifications || [];
  if (pending.length) await LN.cancel({ notifications: pending.map(n => ({ id: n.id })) });
  if (perm !== 'granted') return list.length ? 'denied' : 'ok';
  if (!list.length) return 'ok';
  /* Exact timing only for prayers, and only if Android already allows it: asking would open
   * the system settings screen on every reschedule. Otherwise Android may deliver a few minutes late. */
  const exact = (await LN.checkExactNotificationSetting()).exact_alarm === 'granted';
  await LN.schedule({
    notifications: list.map(n => ({
      id: n.id, title: n.title, body: n.body,
      schedule: { at: n.at.toISOString(), allowWhileIdle: n.kind === 'prayer' },
      channelId: n.kind === 'prayer' ? 'prayer' : 'reminders',
      smallIcon: 'ic_stat_major', iconColor: '#1E90D2',
      isExactNotification: n.kind === 'prayer' && exact
    }))
  });
  return 'ok';
}

/* ---------- screen, system bars, splash, lifecycle ---------- */
export async function lockOrientation(layout) {
  const SO = plug('ScreenOrientation');
  if (SO) { try { await SO.lock({ orientation: layout === 'landscape' ? 'landscape' : 'portrait' }); } catch (e) { /* ignore */ } }
}
/* Light icons over the dark onboarding panel, dark icons everywhere else. */
export async function navBarOnDark(dark) {
  const SB = plug('SystemBars');
  if (SB) { try { await SB.setStyle({ bar: 'NavigationBar', style: dark ? 'DARK' : 'LIGHT' }); } catch (e) { /* ignore */ } }
}
export async function hideSplash() {
  const S = plug('SplashScreen');
  if (S) { try { await S.hide(); } catch (e) { /* ignore */ } }
}
export function onBack(handler) {
  const A = plug('App');
  if (A) A.addListener('backButton', handler);
}
export function onAppState(handler) {
  const A = plug('App');
  if (A) A.addListener('appStateChange', s => handler(!!s.isActive));
}
export function exitApp() { const A = plug('App'); if (A) A.exitApp(); }
