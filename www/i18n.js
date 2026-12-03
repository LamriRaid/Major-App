/* Major — languages.
 *
 * t('English text', { n: 3 }) returns the text in the current language, with {n}
 * style placeholders filled in. English text is the key, so anything without a
 * translation simply shows in English. The dictionaries live in i18n-fr.js and
 * i18n-ar.js.
 *
 * The language only changes labels. Saved data is never translated or rewritten,
 * so switching language back and forth loses nothing.
 */
import FR from './i18n-fr.js';
import AR from './i18n-ar.js';

export const LANGS = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'fr', label: 'Français', short: 'FR' },
  { id: 'ar', label: 'العربية', short: 'ع' }
];
const DICT = { fr: FR, ar: AR };

let current = 'en';
const missing = new Set();

/* 'en' | 'fr' | 'ar', or null to follow the phone's language. */
export function resolve(pref) {
  if (pref === 'en' || pref === 'fr' || pref === 'ar') return pref;
  const list = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
  for (const l of list) {
    const c = String(l || '').slice(0, 2).toLowerCase();
    if (c === 'ar' || c === 'fr' || c === 'en') return c;
  }
  return 'en';
}
export function setLang(l) { current = resolve(l); }
export function lang() { return current; }
export const isRtl = () => current === 'ar';
export const dir = () => (current === 'ar' ? 'rtl' : 'ltr');

export function t(key, vars) {
  if (key === null || key === undefined) return '';
  let s = String(key);
  const d = DICT[current];
  if (d) {
    if (Object.prototype.hasOwnProperty.call(d, s)) s = d[s];
    else if (s.trim() && /[A-Za-z]/.test(s) && !alreadyDone(s)) missing.add(s);
  }
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : String(vars[k])));
  return s;
}
/* Text that went through t() once already (a filled-in template, in English or
   translated) is not reported as missing when a helper passes it through again. */
const patCache = {};
function patterns() {
  if (patCache[current]) return patCache[current];
  const d = DICT[current] || {}, esc = (x) => x.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
  const list = [];
  for (const k of Object.keys(d)) for (const x of [k, d[k]]) {
    if (/\{\w+\}/.test(x)) list.push(new RegExp('^' + esc(x).replace(/\\?\{\w+\\?\}/g, '.+') + '$'));
  }
  return (patCache[current] = { values: new Set(Object.values(d)), list });
}
function alreadyDone(s) {
  const p = patterns();
  return p.values.has(s) || p.list.some((r) => r.test(s));
}
/* Used by the test suite to list text that still has no translation. */
export function missingKeys() { return Array.from(missing).sort(); }
if (typeof window !== 'undefined') window.__i18nMissing = missingKeys;

/* Numbers and Latin text shown inside Arabic ('90 / 500 XP') keep their order. */
export const ltr = (s) => (current === 'ar' ? '\u2066' + s + '\u2069' : String(s));

/* ---------- dates ---------- */
const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  /* Month names as used in Algeria */
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
};
const MON3 = {
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  fr: ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'],
  ar: MONTHS.ar
};
const DAYNAMES = {
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  fr: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  ar: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
};
const DAY3 = {
  en: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
  fr: ['LUN.', 'MAR.', 'MER.', 'JEU.', 'VEN.', 'SAM.', 'DIM.'],
  ar: DAYNAMES.ar
};
const DAY1 = {
  en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  fr: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  ar: ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح']
};
const up = (s) => (current === 'ar' ? s : s.toUpperCase());
export const monthName = (m) => MONTHS[current][m];
export const monthShort = (m) => MON3[current][m];
export const dayName = (wd) => DAYNAMES[current][wd];          // 0 = Monday
export const dayShort = (wd) => DAY3[current][wd];
export const dayLetter = (wd) => DAY1[current][wd];
export const upper = up;

/* '17 SEP' / '17 SEPT.' / '17 سبتمبر' */
export function shortDate(y, m, d) { return d + ' ' + monthShort(m); }

/* Currency: '12 345 DA' / '12 345 DA' / '12 345 دج' */
export const currency = () => (current === 'ar' ? 'دج' : 'DA');
