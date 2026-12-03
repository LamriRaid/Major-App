/* Major — date helpers. All dates are local calendar days as 'YYYY-MM-DD' strings.
 * Names (months, weekdays) come from i18n.js in the current language. */
import { monthShort, lang } from './i18n.js';


export const pad = n => (n < 10 ? '0' : '') + n;
export const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const today = () => ymd(new Date());
export function parse(s) { const p = String(s).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
export function addDays(s, n) { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); }
export const weekday = s => (parse(s).getDay() + 6) % 7;          // 0 = Monday
export const monday = s => addDays(s, -weekday(s));
export function weekOf(s) { const m = monday(s); return [0, 1, 2, 3, 4, 5, 6].map(i => addDays(m, i)); }
export const isValid = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s)) && !isNaN(parse(s).getTime());

/* '17 SEP' — the prototype's log-entry label */
export function short(s) { const d = parse(s); return d.getDate() + ' ' + monthShort(d.getMonth()); }

/* '14-20 SEP 2026', or '28 SEP - 4 OCT 2026' across a month boundary */
export function range(days) {
  const a = parse(days[0]), b = parse(days[days.length - 1]);
  /* Arabic: keep '14-20' in reading order next to Arabic words */
  const span = (x) => (lang() === 'ar' ? '\u2066' + x + '\u2069' : x);
  if (a.getMonth() === b.getMonth()) return span(a.getDate() + '-' + b.getDate()) + ' ' + monthShort(b.getMonth()) + ' ' + b.getFullYear();
  return a.getDate() + ' ' + monthShort(a.getMonth()) + ' - ' + b.getDate() + ' ' + monthShort(b.getMonth()) + ' ' + b.getFullYear();
}

/* ISO-8601 week number, for the weekly report file name */
export function isoWeek(s) {
  const d = parse(s);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const jan4 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - jan4) / 864e5 - 3 + ((jan4.getDay() + 6) % 7)) / 7);
}

/* 'HH:MM' on a given day -> Date */
export function at(day, hhmm) { const d = parse(day); const t = String(hhmm).split(':').map(Number); d.setHours(t[0], t[1], 0, 0); return d; }
