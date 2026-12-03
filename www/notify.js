/* Major — local-notification planning.
 *
 * plan() turns the current state into the exact list of reminders that should be
 * pending on the device. The app calls it after every change and replaces whatever
 * was scheduled before, so a reminder disappears as soon as it stops being true
 * (a prayer ticked early, a quest cleared, a streak saved, a bill switched off).
 *
 * Delivery is done by the platform layer: Capacitor Local Notifications in the
 * Android build (stage 5). In a browser the plan is computed but not delivered.
 */
import { addDays, at, short } from './dates.js';
import { t } from './i18n.js';

const PR = [['fajr', 'Fajr'], ['dhuhr', 'Dhuhr'], ['asr', 'Asr'], ['maghrib', 'Maghrib'], ['isha', 'Isha']];
const MAX = 60;                 // stay well under Android's per-app alarm limits

/* Stable 32-bit ids, so replanning is idempotent: kind*1e7 + yymmdd*10 + slot (payments: 5e7 + payment id). */
function nid(kind, day, slot) {
  const n = Number(day.replace(/-/g, '').slice(2));   // yymmdd
  return kind * 10000000 + n * 10 + (slot || 0);
}

export function plan(s, now, money) {
  const out = [];
  const t0 = now.getTime();
  const today = s.today;
  const push = (n) => { if (n.at.getTime() > t0 + 30e3) out.push(n); };

  /* prayers: the next three days of times, skipping any already ticked */
  if (s.notif.prayer) {
    for (let i = 0; i < 3; i++) {
      const day = addDays(today, i), times = s.prayerTimes[day];
      if (!times) continue;
      PR.forEach(([id, name], k) => {
        if (s.prayers[day] && s.prayers[day][id]) return;
        push({ id: nid(1, day, k), kind: 'prayer', at: at(day, times[id]), title: t(name) + ' · ' + times[id], body: t('It is time for {name}.', { name: t(name) }) });
      });
    }
  }

  /* quests: 08:00 and 19:00 while anything is open in Today */
  if (s.notif.quest) {
    const open = s.quests.filter(q => q.when === 'today' && !q.done);
    if (open.length) {
      const names = open.slice(0, 3).map(q => q.title).join(', ') + (open.length > 3 ? t(' and more') : '');
      for (let i = 0; i < 2; i++) {
        const day = addDays(today, i);
        push({ id: nid(2, day, 0), kind: 'quest', at: at(day, '08:00'), title: t(open.length === 1 ? '{n} quest for today' : '{n} quests for today', { n: open.length }), body: names });
        push({ id: nid(2, day, 1), kind: 'quest', at: at(day, '19:00'), title: t('{n} still open today', { n: open.length }), body: names });
      }
    }
  }

  /* streak: 21:00 on a day with nothing logged yet (today, and tomorrow in case the app is not opened) */
  if (s.notif.streak && s.streak > 0) {
    if (!s.loggedToday) push({ id: nid(3, today, 0), kind: 'streak', at: at(today, '21:00'), title: t('Streak at risk'), body: t('Your {n}-day streak ends at midnight. Log anything to keep it.', { n: s.streak }) });
    const tm = addDays(today, 1);
    push({ id: nid(3, tm, 0), kind: 'streak', at: at(tm, '21:00'), title: t('Streak at risk'), body: t('Nothing logged today yet. Log anything to keep your streak.') });
  }

  /* planned payments: 09:00, two days before the due date */
  if (s.notif.payment) {
    s.planned.forEach(p => {
      if (!p.remind || p.due < today) return;
      const day = addDays(p.due, -2);
      push({ id: 50000000 + p.id, kind: 'payment', at: at(day, '09:00'), title: t('{name} due {date}', { name: p.name, date: short(p.due) }), body: p.acctNick ? t('{amount} from {account}', { amount: money(p.amt), account: p.acctNick }) : money(p.amt) });
    });
  }

  out.sort((a, b) => a.at - b.at);
  return out.slice(0, MAX);
}
