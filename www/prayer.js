/* Major — prayer times from the Aladhan API (https://aladhan.com/prayer-times-api).
 * One request fetches a whole month; the app caches it on the device so the times
 * (and the prayer notifications built from them) keep working offline.
 */
import { pad } from './dates.js';

const BASE = 'https://api.aladhan.com/v1/';

/* Method ids as published by GET /v1/methods. Algeria (19) is the default. */
export const METHODS = [
  { id: 19, name: 'Algeria (Ministry of Religious Affairs)' },
  { id: 3, name: 'Muslim World League' },
  { id: 5, name: 'Egyptian General Authority of Survey' },
  { id: 4, name: 'Umm Al-Qura University, Makkah' },
  { id: 21, name: 'Morocco' },
  { id: 18, name: 'Tunisia' },
  { id: 2, name: 'Islamic Society of North America' },
  { id: 1, name: 'University of Islamic Sciences, Karachi' },
  { id: 8, name: 'Gulf Region' },
  { id: 9, name: 'Kuwait' },
  { id: 10, name: 'Qatar' },
  { id: 16, name: 'Dubai' },
  { id: 23, name: 'Jordan' },
  { id: 13, name: 'Diyanet, Turkey' },
  { id: 12, name: 'Union des Organisations Islamiques de France' },
  { id: 22, name: 'Comunidade Islamica de Lisboa' },
  { id: 14, name: 'Spiritual Administration of Muslims of Russia' },
  { id: 11, name: 'Majlis Ugama Islam Singapura' },
  { id: 17, name: 'JAKIM, Malaysia' },
  { id: 20, name: 'Kemenag, Indonesia' },
  { id: 15, name: 'Moonsighting Committee Worldwide' },
  { id: 7, name: 'Institute of Geophysics, University of Tehran' },
  { id: 0, name: 'Shia Ithna-Ashari, Leva Institute, Qum' }
];
export const SCHOOLS = [
  { id: 0, name: 'Standard', sub: "Shafi'i, Maliki, Hanbali" },
  { id: 1, name: 'Hanafi', sub: 'Later Asr' }
];
export const DEFAULT_CFG = { city: '', country: '', lat: '', lon: '', useCoords: false, method: 19, school: 0 };

export function isSet(cfg) {
  if (!cfg) return false;
  if (cfg.useCoords) return cfg.lat !== '' && cfg.lon !== '' && !isNaN(Number(cfg.lat)) && !isNaN(Number(cfg.lon));
  return !!(String(cfg.city).trim() && String(cfg.country).trim());
}

/* Identifies a configuration; cached times are only valid for the key they were fetched with. */
export function cfgKey(cfg) {
  const where = cfg.useCoords ? Number(cfg.lat).toFixed(3) + ',' + Number(cfg.lon).toFixed(3)
    : String(cfg.city).trim().toLowerCase() + '/' + String(cfg.country).trim().toLowerCase();
  return where + '|m' + cfg.method + '|s' + cfg.school;
}

export function placeLabel(cfg) {
  if (!isSet(cfg)) return '';
  return cfg.useCoords ? Number(cfg.lat).toFixed(2) + ', ' + Number(cfg.lon).toFixed(2) : String(cfg.city).trim();
}

export function monthUrl(cfg, y, m) {
  const q = new URLSearchParams();
  if (cfg.useCoords) { q.set('latitude', String(Number(cfg.lat))); q.set('longitude', String(Number(cfg.lon))); }
  else { q.set('city', String(cfg.city).trim()); q.set('country', String(cfg.country).trim()); }
  q.set('method', String(cfg.method)); q.set('school', String(cfg.school));
  q.set('month', String(m)); q.set('year', String(y));
  return BASE + (cfg.useCoords ? 'calendar' : 'calendarByCity') + '?' + q.toString();
}

/* '05:12 (CET)' -> '05:12' */
const hhmm = s => { const m = /(\d{1,2}):(\d{2})/.exec(String(s)); return m ? pad(Number(m[1])) + ':' + m[2] : null; };

/* Aladhan month response -> { 'YYYY-MM-DD': { fajr, dhuhr, asr, maghrib, isha } } */
export function parseMonth(json) {
  if (!json || json.code !== 200 || !Array.isArray(json.data)) {
    const msg = json && typeof json.data === 'string' ? json.data : '';
    const e = new Error(msg || 'Unexpected response'); e.kind = 'bad'; throw e;
  }
  const out = {};
  json.data.forEach(day => {
    const g = day && day.date && day.date.gregorian && day.date.gregorian.date;   // DD-MM-YYYY
    const t = day && day.timings;
    if (!g || !t) return;
    const p = g.split('-');
    const key = p[2] + '-' + p[1] + '-' + p[0];
    const row = { fajr: hhmm(t.Fajr), dhuhr: hhmm(t.Dhuhr), asr: hhmm(t.Asr), maghrib: hhmm(t.Maghrib), isha: hhmm(t.Isha) };
    if (row.fajr && row.dhuhr && row.asr && row.maghrib && row.isha) out[key] = row;
  });
  if (!Object.keys(out).length) { const e = new Error('No times in response'); e.kind = 'bad'; throw e; }
  return out;
}

export async function fetchMonth(cfg, y, m) {
  let res;
  try { res = await fetch(monthUrl(cfg, y, m)); }
  catch (e) { const err = new Error('offline'); err.kind = 'offline'; throw err; }
  let json = null;
  try { json = await res.json(); } catch (e) { /* handled below */ }
  if (!res.ok || !json || json.code !== 200) {
    const err = new Error('not found'); err.kind = res.status === 400 || res.status === 404 ? 'notfound' : 'bad'; throw err;
  }
  return parseMonth(json);
}

export function errorText(kind) {
  if (kind === 'offline') return 'No connection. Times will update when you are back online.';
  if (kind === 'notfound') return 'Location not found. Check the spelling of the city and country.';
  return 'The prayer-time service did not answer correctly. Try again later.';
}
