/* Major — portrait views.
 * Every value comes from renderVals() in app.js (unchanged prototype logic).
 * Colours, type, radii, meters, hexagons and brackets are the prototype's; only the
 * arrangement is new: one scrolling column per screen, bottom tab bar, 44px targets.
 */
import { h } from './vendor/preact.mjs';
import htm from './vendor/htm.mjs';
import { t, ltr } from './i18n.js';
export const html = htm.bind(h);

/* ---------- icons (inline stroke SVG, as in the prototype) ---------- */
const P = {
  check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  body: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  mind: '<path d="M5 4a2 2 0 012-2h12v18H7a2 2 0 00-2 2z"/><path d="M5 20a2 2 0 012-2h12"/>',
  spirit: '<path d="M6 21V11a6 6 0 0112 0v10"/><path d="M4 21h16"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 12h18"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  shield: '<path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6l7-3z"/><path d="M8.8 13.2L12 9.8l3.2 3.4"/>',
  chev2: '<path d="M6 13l6-6 6 6M6 19l6-6 6 6"/>',
  mark: '<path d="M4 20l8-7 8 7M4 12l8-7 8 7"/>',
  arrow: '<path d="M5 12h13m-5-6l6 6-6 6"/>',
  upload: '<path d="M12 16V5m0 0L8 9m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>',
  download: '<path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"/>',
  importIc: '<path d="M12 19V8m0 0l-4 4m4-4l4 4M4 5h16"/>',
  left: '<path d="M14 6l-6 6 6 6"/>',
  right: '<path d="M10 6l6 6-6 6"/>',
  person: '<circle cx="12" cy="8.6" r="3.6"/><path d="M5.5 19.5c1.4-3.2 4-4.8 6.5-4.8s5.1 1.6 6.5 4.8"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 017 0v3"/>',
  bell: '<path d="M18 9a6 6 0 10-12 0c0 6-2 7-2 7h16s-2-1-2-7z"/><path d="M10.4 20a2 2 0 003.2 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  home: '<rect x="3" y="3" width="7" height="9" rx="1.6"/><rect x="3" y="15" width="7" height="6" rx="1.6"/><rect x="14" y="3" width="7" height="6" rx="1.6"/><rect x="14" y="12" width="7" height="9" rx="1.6"/>',
  quests: '<path d="M4 7l2 2 3-3M4 17l2 2 3-3M12 8h8M12 18h8"/>',
  chart: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 14l3-3 2.5 2.5L17 9"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  sliders: '<path d="M4 7h9M18 7h2M4 17h4M13 17h7"/><circle cx="15.5" cy="7" r="2.3"/><circle cx="10.5" cy="17" r="2.3"/>',
  phoneP: '<rect x="7" y="3" width="10" height="18" rx="2"/>',
  phoneL: '<rect x="3" y="7" width="18" height="10" rx="2"/>',
  star: '<path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"/>'
};
/* cls 'flip' mirrors directional icons (arrows, chevrons) in right-to-left languages. */
const I = (name, size, stroke, sw, style, cls) => h('svg', {
  class: cls || undefined, width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke, 'stroke-width': sw,
  'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: style || '',
  'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: P[name] }
});
const Star = (fill) => h('svg', {
  width: 13, height: 13, viewBox: '0 0 24 24', fill, stroke: fill, 'stroke-width': 1.4,
  'stroke-linejoin': 'round', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: P.star }
});

/* ---------- shared pieces ---------- */
const Meter = ({ pct, c, h: ht, seg, cut = '#fff', track = '#EDF1F7', r, mt = 0 }) => html`
  <div class="meter" style="height:${ht}px;border-radius:${r}px;background:${track};margin-top:${mt}px;">
    <i style="width:${pct}%;background:${c};"></i>
    <b style="background:repeating-linear-gradient(90deg,transparent 0 ${seg}px,${cut} ${seg}px ${seg + 2}px);"></b>
  </div>`;

const Sec = (color, label, right) => html`
  <div class="sec">
    <span class="sec-l"><span class="tick" style="background:${color};"></span><span class="lbl">${t(label)}</span></span>
    ${right || null}
  </div>`;

const Header = (title, kick, right) => html`
  <header class="hdr">
    <div><div class="h-title">${t(title)}</div><div class="h-kick">${t(kick)}</div></div>
    ${right || null}
  </header>`;

const Check = (o, size, rad, ic, sw) => html`
  <span style="flex-shrink:0;width:${size}px;height:${size}px;border-radius:${rad}px;background:${o.ckBg};border:1.5px solid ${o.ckBd};display:flex;align-items:center;justify-content:center;">
    ${I('check', ic, '#fff', sw, 'opacity:' + o.ck + ';')}
  </span>`;

const QuestRow = (q, preview) => html`
  <button class="tap" onClick=${q.toggle} style="display:flex;align-items:center;gap:8px;min-height:${preview ? 44 : 46}px;flex-shrink:0;padding:5px 9px;border-radius:10px;background:${q.bg};border:1px solid ${q.bd};text-align:left;width:100%;">
    ${Check(q, 21, 7, 12, 3.6)}
    <span class="grow">
      <span class=${preview ? 'ell' : ''} style="display:block;font-size:11px;font-weight:600;line-height:${preview ? 1.1 : 1.25};color:${q.fg};text-decoration:${q.dec};">${q.title}</span>
      <span class="mono" style="display:block;font-size:8px;letter-spacing:.1em;color:${q.ci};margin-top:2px;">${q.code}</span>
    </span>
    <span class="mono" style="font-size:9px;font-weight:600;color:${q.ci};background:${q.cs};padding:3px 5px;border-radius:5px;flex-shrink:0;">+${q.xp}</span>
  </button>`;

/* onPick: on Android returns true and opens the system Photo Picker instead of the file input. */
const FileButton = (cls, style, children, accept, onChange, onPick) => html`
  <label class=${'tap ' + cls} style=${'position:relative;cursor:pointer;' + style} onClick=${e => { if (onPick && onPick()) e.preventDefault(); }}>
    ${children}
    <input class="file-in" type="file" accept=${accept} onChange=${onChange} />
  </label>`;

/* =================================================================== */
/* WELCOME / ONBOARDING                                                 */
/* =================================================================== */
const feature = (icon, color, title, sub) => html`
  <div style="display:flex;gap:8px;align-items:flex-start;">
    ${I(icon, 17, color, 1.7, 'flex-shrink:0;margin-top:1px;')}
    <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t(title)}</span><span style="display:block;font-size:10px;color:#5A6678;">${t(sub)}</span></span>
  </div>`;

const field = (id, label, type, ph, value, onInput) => html`
  <div>
    <label for=${id} class="mono" style="display:block;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:#5A6678;margin-bottom:4px;">${t(label)}</label>
    <input id=${id} class="fld fld-lg" type=${type} placeholder=${t(ph)} value=${value} onInput=${onInput} />
  </div>`;

export function Welcome(v) {
  return html`
  <div style="min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;background:#F4F7FB;">
    <div style="padding:calc(var(--safe-area-inset-top, env(safe-area-inset-top, 0px)) + 26px) 22px 22px;display:flex;flex-direction:column;">
      ${v.onb1 ? html`
        <div class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.16em;color:var(--aci);">${t('PERSONAL DEVELOPMENT · RPG SYSTEM')}</div>
        <h1 style="margin:6px 0 0;font-family:Archivo,sans-serif;font-stretch:118%;font-weight:800;font-size:52px;line-height:.88;letter-spacing:-.02em;color:#131A26;">${t('MAJOR')}</h1>
        <p style="margin:10px 0 0;font-size:12.5px;line-height:1.45;color:#4B5768;max-width:380px;text-wrap:pretty;">${t('Every workout, prayer, page and focused hour is experience. Log your real life, watch your character climb Body, Mind, Spirit and Work.')}</p>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin-top:18px;">
          ${feature('body', '#C1372C', 'Workouts', 'Log sets and minutes')}
          ${feature('spirit', '#5B3FCB', 'Five daily prayers', 'Fajr through Isha')}
          ${feature('mind', '#0B7268', 'Books', 'Pages, shelves, ratings')}
          ${feature('work', '#2C48AA', 'Work & study', 'Hours and focus blocks')}
          ${feature('cal', '#146BA0', 'One calendar', 'Every category, one month')}
          ${feature('shield', '#131A26', 'Character sheet', 'Levels, streaks, badges')}
        </div>
        <button class="tap btn btn-ac" onClick=${v.toStep2} style="height:48px;border-radius:12px;gap:9px;font-size:13px;letter-spacing:.01em;box-shadow:0 2px 10px rgba(19,26,38,.16);margin-top:22px;">
          ${t('Create your character')} ${I('arrow', 16, '#fff', 2.2, '', 'flip')}
        </button>` : null}
      ${v.onb2 ? html`
        <div class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.16em;color:var(--aci);">${t('STEP 2 OF 2 · CHARACTER SHEET')}</div>
        <h2 style="margin:6px 0 0;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:27px;line-height:1;letter-spacing:-.015em;">${t('Who is ascending?')}</h2>
        <p style="margin:6px 0 0;font-size:11.5px;color:#5A6678;">${t('Used for your greeting, age and body metrics. Nothing leaves the device.')}</p>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;margin-top:16px;">
          ${field('f-name', 'NAME', 'text', 'Your name', v.fName, v.onName)}
          ${field('f-birth', 'BIRTH DATE', 'date', '', v.fBirth, v.onBirth)}
          ${field('f-weight', 'WEIGHT · KG', 'number', '72', v.fWeight, v.onWeight)}
          ${field('f-height', 'HEIGHT · CM', 'number', '178', v.fHeight, v.onHeight)}
        </div>
        <div style="display:flex;gap:10px;margin-top:22px;">
          <button class="tap" onClick=${v.toStep1} style="height:48px;width:92px;border-radius:12px;border:1px solid #D5DEEA;background:#fff;font-size:12.5px;font-weight:600;color:#3C4658;">${t('Back')}</button>
          <button class="tap btn btn-ac" onClick=${v.beginApp} style="height:48px;flex-grow:1;border-radius:12px;gap:9px;font-size:13px;box-shadow:0 2px 10px rgba(19,26,38,.16);">
            ${t('Begin the ascent')} ${I('arrow', 16, '#fff', 2.2, '', 'flip')}
          </button>
        </div>` : null}
    </div>

    <div class="dark" style="flex-grow:1;background-size:22px 22px;padding:22px 22px calc(var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)) + 22px);display:flex;flex-direction:column;">
      <div class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.16em;color:#7E8DA3;">${t('CHARACTER PREVIEW')}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:16px;">
        <div class="hex" style="width:76px;height:84px;flex-shrink:0;background:${v.acs};display:flex;align-items:center;justify-content:center;">
          ${I('person', 34, v.ac, 1.6)}
        </div>
        <div style="min-width:0;">
          <div class="ell" style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:21px;line-height:1.05;color:#F2F5FA;">${v.previewName}</div>
          <div class="mono" style="font-size:9.5px;letter-spacing:.1em;color:var(--ac);margin-top:4px;">${t('LV 1 · NOVICE')}</div>
          <div style="font-size:10.5px;color:#93A1B5;margin-top:4px;">${v.previewMeta}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:11px;margin-top:20px;">
        ${v.previewStats.map(s => html`
        <div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px;">
            <span class="mono" style="font-size:9px;font-weight:600;letter-spacing:.12em;color:#B7C2D2;">${s.code} · ${s.label}</span>
            <span class="mono" style="font-size:9px;color:#7E8DA3;">${t('LV 1')}</span>
          </div>
          ${Meter({ pct: s.pct, c: s.c, h: 7, r: 4, seg: 8, cut: '#131A26', track: '#232D3E' })}
        </div>`)}
      </div>
      <div style="flex-grow:1;min-height:20px;"></div>
      <div style="display:flex;align-items:center;gap:8px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);">
        ${I('chev2', 15, 'var(--ac)', 2)}
        <span class="mono" style="font-size:9px;letter-spacing:.1em;color:#93A1B5;">${t('DAY 1 · YOUR STREAK STARTS TOMORROW')}</span>
      </div>
    </div>
  </div>`;
}

/* =================================================================== */
/* DASHBOARD                                                            */
/* =================================================================== */
export function Dash(v) {
  return html`
  <div class="dash-bg" style="display:${v.bgShow === 'none' ? 'none' : 'block'};">
    <img src=${v.bgSrc} alt="" style="display:${v.bgShow};" />
    <div style="opacity:${v.bgVeil};"></div>
  </div>
  <div class="screen">
    <div style="display:flex;align-items:center;gap:6px;">
      ${I('mark', 16, 'var(--ac)', 2.3)}
      <span style="font-family:Archivo,sans-serif;font-stretch:118%;font-weight:800;font-size:10px;letter-spacing:.06em;">${t('MAJOR')}</span>
    </div>
    <header class="hdr">
      <div class="grow">
        <div class="h-title" style="line-height:1.1;">${v.greetLine}</div>
        <div class="h-kick">${v.dateLine} · ${v.streakLine}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center;">
        ${FileButton('btn btn-ghost', 'height:44px;', html`${I('upload', 13, '#4E5A6C', 1.9)} ${t('Background')}`, 'image/*', v.onBgPhoto, v.pickBg)}
        <button class="tap btn btn-ghost" onClick=${v.clearBg} aria-label=${t('Remove background photo')} style="width:44px;padding:0;display:${v.bgClearShow};">
          ${I('x', 13, '#C1372C', 2.1)}
        </button>
      </div>
    </header>

    <button class="tap card card-glass" onClick=${v.goChar} aria-label=${t('Open character sheet')} style="position:relative;text-align:left;overflow:hidden;padding:14px 14px 13px;">
      <span style="position:absolute;top:9px;left:9px;width:11px;height:11px;border-top:1.6px solid var(--ac);border-left:1.6px solid var(--ac);"></span>
      <span style="position:absolute;bottom:9px;right:9px;width:11px;height:11px;border-bottom:1.6px solid var(--ac);border-right:1.6px solid var(--ac);"></span>
      <span style="display:flex;align-items:baseline;gap:7px;margin-top:6px;">
        <span class="mono" style="font-size:9px;font-weight:600;letter-spacing:.14em;color:#5A6678;">${t('LEVEL')}</span>
        <span class="mono" style="font-size:30px;font-weight:700;line-height:1;letter-spacing:-.02em;">${v.level}</span>
        <span style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;color:var(--aci);letter-spacing:.01em;">${v.title}</span>
      </span>
      <span style="display:block;width:100%;">${Meter({ pct: v.levelPct, c: 'var(--ac)', h: 9, r: 5, seg: 9, mt: 11 })}</span>
      <span class="mono" style="display:flex;justify-content:space-between;margin-top:7px;font-size:9px;color:#5A6678;width:100%;">
        <span>${ltr(v.xpInto + ' / ' + v.xpNeed + ' XP')}</span>
        <span style="color:var(--aci);font-weight:600;">${t('CHARACTER ›')}</span>
      </span>
    </button>

    <div class="card card-glass">
      ${Sec('#7C5CF0', 'PRAYERS', v.prayerNeedsSetup
        ? html`<button class="tap mono" onClick=${v.goSet} style="font-size:9px;font-weight:600;color:var(--aci);min-height:44px;margin:-14px -6px -14px 0;padding:0 6px;">${t('SET LOCATION ›')}</button>`
        : html`<span class="mono" style="font-size:9px;color:#5A6678;">${v.prayerPlace} · ${v.dateShort}</span>`)}
      <div style="display:flex;gap:5px;margin-top:9px;">
        ${v.prayers.map(p => html`
        <button class="tap" onClick=${p.toggle} aria-label=${p.aria} style="flex-grow:1;flex-basis:0;min-width:0;height:88px;border-radius:11px;background:${p.bg};border:1.5px solid ${p.bd};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:4px 2px;">
          ${Check(p, 23, 8, 13, 3.6)}
          <span style="font-size:9.5px;font-weight:700;color:${p.fg};line-height:1;">${p.n}</span>
          <span class="mono" style="font-size:8.5px;color:${p.tfg};line-height:1;">${p.t}</span>
        </button>`)}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px;">
        <span class="mono" style="font-size:9px;color:#5A6678;">${v.prayerDone} ${t('/ 5 COMPLETED TODAY')}</span>
        <span class="mono" style="font-size:9px;font-weight:600;color:#5B3FCB;background:#EFEBFE;padding:2px 6px;border-radius:5px;">+${v.prayerXp} ${t('XP')}</span>
      </div>
    </div>

    <div class="card card-glass">
      ${Sec('var(--ac)', 'QUESTS', html`<button class="tap mono" onClick=${v.goQuest} style="font-size:9px;font-weight:600;color:var(--aci);min-height:44px;margin:-14px -6px -14px 0;padding:0 6px;">${t('ALL')} ${v.questCount} ›</button>`)}
      <div class="list">
        ${v.questPreview.map(q => QuestRow(q, true))}
        ${v.questPreview.length ? null : html`<div class="empty">${t('No quests for today.')}</div>`}
      </div>
    </div>

    <div class="card card-glass">
      ${Sec('#E05A4E', "TODAY'S WORKOUT")}
      <div style="display:flex;align-items:center;gap:9px;margin-top:9px;">
        <span style="width:34px;height:34px;border-radius:10px;background:#FCEDEB;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${I('body', 19, '#C1372C', 1.8)}</span>
        <span style="min-width:0;">
          <span class="ell" style="display:block;font-size:12.5px;font-weight:700;line-height:1.15;">${v.wkTitle}</span>
          <span class="mono" style="display:block;font-size:9px;color:#5A6678;margin-top:2px;">${v.wkSub}</span>
        </span>
      </div>
      <button class="tap btn" onClick=${v.toggleWorkout} style="margin-top:12px;background:${v.wkBg};border:1.5px solid ${v.wkBd};color:${v.wkFg};">
        ${I('check', 16, v.wkFg, 2.6)} ${v.wkLabel}
      </button>
    </div>

    <div class="card card-glass">
      ${Sec('#0F9488', 'READING')}
      <div style="margin-top:8px;">
        <div class="ell" style="font-size:12.5px;font-weight:700;line-height:1.15;">${v.book.title}</div>
        <div style="font-size:10px;color:#5A6678;margin-top:1px;">${v.book.author}</div>
      </div>
      ${v.hasBook ? html`
      ${Meter({ pct: v.book.pct, c: '#0F9488', h: 8, r: 4, seg: 8, mt: 9 })}
      <div class="mono" style="display:flex;justify-content:space-between;margin-top:6px;font-size:9px;color:#5A6678;">
        <span>${t('{page} / {pages} PAGES', { page: v.book.page, pages: v.book.pages })}</span>
        <span style="color:#0B7268;font-weight:600;">${v.book.pct}%</span>
      </div>` : null}
      <button class="tap btn" onClick=${v.addPages} style="margin-top:12px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;font-size:12px;gap:7px;">
        ${I('plus', 15, '#0B7268', 2.4)} ${v.bookBtn}
      </button>
    </div>

    <div class="card card-glass">
      ${Sec('var(--ac)', 'ATTRIBUTES')}
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:9px;">
        ${v.stats.map(s => html`
        <div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;font-weight:700;color:${s.i};">${s.label}</span>
            <span class="mono" style="font-size:9px;color:#5A6678;">${t('LV')} ${s.lvl}</span>
          </div>
          ${Meter({ pct: s.pct, c: s.c, h: 7, r: 4, seg: 7, mt: 4 })}
        </div>`)}
      </div>
    </div>
  </div>`;
}

/* =================================================================== */
/* CALENDAR                                                             */
/* =================================================================== */
export function Cal(v) {
  const navBtn = (fn, label, icon) => html`
    <button class="tap" onClick=${fn} aria-label=${t(label)} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;margin:-9px;">
      <span style="width:28px;height:28px;border-radius:8px;border:1px solid #E2E8F1;display:flex;align-items:center;justify-content:center;">${I(icon, 13, '#3C4658', 2.2, '', 'flip')}</span>
    </button>`;
  return html`
  <div class="screen">
    ${Header('Calendar', 'EVERY CATEGORY, ONE MONTH')}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:-2px;">
      ${v.legend.map(l => html`
      <span style="display:flex;align-items:center;gap:4px;">
        <span style="width:6px;height:6px;border-radius:2px;background:${l.c};"></span>
        <span class="mono" style="font-size:8.5px;letter-spacing:.08em;color:#4E5A6C;">${l.label}</span>
      </span>`)}
    </div>

    <div class="card" style="padding:12px 10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;height:28px;padding:0 2px;">
        ${navBtn(v.prevMonth, 'Previous month', 'left')}
        <span style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:15px;letter-spacing:.04em;text-transform:uppercase;">${v.monthLabel}</span>
        ${navBtn(v.nextMonth, 'Next month', 'right')}
      </div>
      <div class="cal-grid" style="margin-top:10px;">
        ${v.weekdays.map(w => html`<div class="mono" style="text-align:center;font-size:8.5px;font-weight:600;letter-spacing:.1em;color:#6B7686;">${w.l}</div>`)}
      </div>
      <div class="cal-grid" style="margin-top:4px;">
        ${v.cells.map(d => html`
        <button class="tap cal-cell" onClick=${d.pick} disabled=${d.dis} aria-label=${d.aria} style="opacity:${d.op};cursor:${d.cur};">
          <span style="background:${d.bg};border:1.5px solid ${d.bd};">
            <span class="mono" style="font-size:11px;font-weight:${d.fw};color:${d.fg};line-height:1;">${d.n}</span>
            <span style="display:flex;gap:2.5px;height:5px;align-items:center;">
              ${[d.k1, d.k2, d.k3, d.k4, d.k5].map(k => html`<span style="width:5px;height:5px;border-radius:1.5px;background:${k.c};display:${k.d};"></span>`)}
            </span>
          </span>
        </button>`)}
      </div>
    </div>

    <div class="card">
      <div class="lbl" style="color:#5A6678;">${v.selKicker}</div>
      <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:22px;line-height:1.05;margin-top:3px;">${v.selTitle}</div>
      <div style="display:flex;align-items:baseline;gap:7px;margin-top:9px;padding-bottom:10px;border-bottom:1px solid #EDF1F7;">
        <span class="mono" style="font-size:26px;font-weight:700;line-height:1;color:var(--aci);">${v.selXp}</span>
        <span class="mono" style="font-size:9px;font-weight:600;letter-spacing:.12em;color:#5A6678;">${t('XP EARNED')}</span>
      </div>
      <div style="margin-top:9px;display:flex;flex-direction:column;gap:6px;">
        ${v.selItems.map(it => html`
        <div style="display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 9px;border-radius:10px;background:${it.bg};border:1px solid ${it.bd};">
          ${Check(it, 19, 6, 11, 3.8)}
          <span class="grow">
            <span class="mono" style="display:block;font-size:8px;font-weight:600;letter-spacing:.11em;color:${it.ci};">${it.code}</span>
            <span style="display:block;font-size:11px;font-weight:600;line-height:1.2;margin-top:1px;color:${it.fg};">${it.label}</span>
          </span>
        </div>`)}
      </div>
    </div>
  </div>`;
}

/* =================================================================== */
/* CHARACTER                                                            */
/* =================================================================== */
export function Char(v) {
  const glassBtn = 'height:44px;border-radius:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:11px;font-weight:600;color:#E4EAF2;display:flex;align-items:center;justify-content:center;gap:6px;';
  return html`
  <div class="screen">
    ${Header('Character sheet', t('{xp} TOTAL XP · {n} OF 8 BADGES', { xp: v.totalXp, n: v.achieveCount }), html`
      <div style="display:flex;align-items:center;gap:6px;padding:0 10px;height:30px;border-radius:9px;background:#fff;border:1px solid #DCE3EE;">
        ${I('chev2', 14, 'var(--ac)', 2.1)}
        <span class="mono" style="font-size:10px;font-weight:600;">${t('{n}-DAY STREAK', { n: v.streak })}</span>
      </div>`)}

    <div class="dark" style="position:relative;border-radius:14px;overflow:hidden;background-size:20px 20px;padding:18px 14px 14px;display:flex;flex-direction:column;align-items:center;">
      <div style="position:relative;width:104px;height:104px;flex-shrink:0;">
        <svg width="104" height="104" viewBox="0 0 104 104" style="position:absolute;inset:0;transform:rotate(-90deg);">
          <circle cx="52" cy="52" r="48" fill="none" stroke="#28323F" stroke-width="5"></circle>
          <circle cx="52" cy="52" r="48" fill="none" stroke=${v.ac} stroke-width="5" stroke-linecap="round" stroke-dasharray=${v.ringLen + ' 302'}></circle>
        </svg>
        <div class="hex" style="position:absolute;top:14px;left:14px;width:76px;height:76px;overflow:hidden;background:${v.acs};display:flex;align-items:center;justify-content:center;">
          <img src=${v.avSrc} alt="" style="width:100%;height:100%;object-fit:cover;display:${v.avShow};" />
          ${I('person', 34, v.ac, 1.6, 'position:absolute;display:' + v.avIcon + ';')}
        </div>
      </div>
      <div class="ell" style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1.1;color:#F2F5FA;margin-top:9px;text-align:center;max-width:100%;">${v.name}</div>
      <div class="mono" style="font-size:9.5px;letter-spacing:.12em;color:var(--ac);margin-top:3px;">${t('LV')} ${v.level} · ${v.titleUpper}</div>
      <div style="width:100%;">${Meter({ pct: v.levelPct, c: 'var(--ac)', h: 9, r: 5, seg: 9, cut: '#131A26', track: '#232D3E', mt: 12 })}</div>
      <div class="mono" style="width:100%;display:flex;justify-content:space-between;margin-top:6px;font-size:9px;color:#93A1B5;">
        <span>${ltr(v.xpInto + ' / ' + v.xpNeed + ' XP')}</span>
        <span>${v.xpLeft} ${t('TO LV')} ${v.nextLevel}</span>
      </div>
      <div style="display:flex;gap:6px;width:100%;margin-top:14px;">
        ${FileButton('', 'flex-grow:1;' + glassBtn, html`${I('upload', 13, '#E4EAF2', 1.9)} ${t('Photo')}`, 'image/*', v.onAvatar, v.pickAvatar)}
        <button class="tap" onClick=${v.resetAvatar} style=${glassBtn + 'padding:0 14px;'}>${t('Reset')}</button>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
      ${v.stats.map(s => html`
      <div class="card" style="position:relative;padding:11px;overflow:hidden;min-height:128px;">
        <span style="position:absolute;top:0;left:0;right:0;height:3px;background:${s.c};"></span>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="width:28px;height:28px;border-radius:9px;background:${s.s};display:flex;align-items:center;justify-content:center;">
            ${I('body', 16, s.i, 1.8, 'display:' + s.icoBody + ';')}
            ${I('mind', 16, s.i, 1.8, 'display:' + s.icoMind + ';')}
            ${I('spirit', 16, s.i, 1.8, 'display:' + s.icoSpirit + ';')}
            ${I('work', 16, s.i, 1.8, 'display:' + s.icoWork + ';')}
          </span>
          <span class="mono" style="font-size:9px;font-weight:600;letter-spacing:.12em;color:#6B7686;">${s.code}</span>
        </div>
        <div style="display:flex;align-items:baseline;gap:6px;margin-top:8px;">
          <span class="mono" style="font-size:24px;font-weight:700;line-height:1;color:${s.i};">${s.lvl}</span>
          <span style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;">${s.label}</span>
        </div>
        ${Meter({ pct: s.pct, c: s.c, h: 7, r: 4, seg: 8, mt: 8 })}
        <div style="flex-grow:1;min-height:8px;"></div>
        <div style="font-size:10px;color:#4E5A6C;line-height:1.25;">${s.metric}</div>
      </div>`)}
    </div>

    <div class="card">
      ${Sec('var(--ac)', 'BADGES')}
      <div style="margin-top:9px;display:flex;flex-direction:column;gap:6px;">
        ${v.badges.map(b => html`
        <div style="display:flex;align-items:center;gap:10px;min-height:44px;">
          <span class="hex" style="flex-shrink:0;width:30px;height:34px;background:${b.bg};display:flex;align-items:center;justify-content:center;">
            ${I('check', 15, b.stroke, 2, 'display:' + b.showOn + ';')}
            ${I('lock', 13, b.stroke, 2, 'display:' + b.showOff + ';')}
          </span>
          <span style="min-width:0;">
            <span style="display:block;font-size:11px;font-weight:700;line-height:1.1;color:${b.fg};">${b.name}</span>
            <span style="display:block;font-size:9.5px;color:#6B7686;line-height:1.2;margin-top:1px;">${b.desc}</span>
          </span>
        </div>`)}
      </div>
    </div>
  </div>`;
}

/* =================================================================== */
/* QUESTS                                                               */
/* =================================================================== */
export function Quests(v) {
  const groups = [
    [v.g1, 'TODAY', 'Nothing here yet.'],
    [v.g2, 'THIS WEEK', 'Nothing scheduled.'],
    [v.g3, 'LATER', 'Nothing parked.']
  ];
  return html`
  <div class="screen">
    ${Header('Quests', t('{open} OPEN · {xp} XP ON THE TABLE', { open: v.questOpen, xp: v.questPool }))}
    <div class="chips">
      ${v.filters.map(f => html`
      <button class="tap" onClick=${f.pick} style="height:44px;min-width:44px;flex-shrink:0;padding:0 14px;border-radius:9px;background:${f.bg};border:1px solid ${f.bd};color:${f.fg};font-size:11px;font-weight:600;">${f.label}</button>`)}
    </div>

    <div class="card" style="gap:8px;">
      <label for="nq-title" class="sr">${t('Quest title')}</label>
      <input id="nq-title" class="fld" type="text" placeholder=${t('Name your next quest…')} value=${v.nqTitle} onInput=${v.onNqTitle} style="height:46px;" />
      <div class="row">
        <label for="nq-cat" class="sr">${t('Category')}</label>
        <select id="nq-cat" class="fld" value=${v.nqCat} onChange=${v.onNqCat} style="height:46px;flex:1 1 0;">
          <option value="body">${t('Body')}</option><option value="mind">${t('Mind')}</option><option value="spirit">${t('Spirit')}</option><option value="work">${t('Work')}</option>
        </select>
        <label for="nq-when" class="sr">${t('When')}</label>
        <select id="nq-when" class="fld" value=${v.nqWhen} onChange=${v.onNqWhen} style="height:46px;flex:1 1 0;">
          <option value="today">${t('Today')}</option><option value="week">${t('This week')}</option><option value="later">${t('Later')}</option>
        </select>
        <button class="tap btn btn-ac" onClick=${v.addQuest} style="height:46px;width:88px;flex-shrink:0;border-radius:9px;gap:6px;">
          ${I('plus', 15, '#fff', 2.6)} ${t('Add')}
        </button>
      </div>
    </div>

    ${groups.map(([g, label, empty]) => html`
    <div class="card" style="padding:11px;">
      ${Sec(g.c, label, html`<span class="meta">${g.count}</span>`)}
      <div style="margin-top:8px;display:flex;flex-direction:column;gap:5px;">
        ${g.items.map(q => QuestRow(q, false))}
        <div class="empty" style="display:${g.emptyShow};">${t(empty)}<br />${t('Add a quest above.')}</div>
      </div>
    </div>`)}
  </div>`;
}

/* =================================================================== */
/* TRACKERS                                                             */
/* =================================================================== */
const LogRow = (icon, soft, ink, name, min, date) => html`
  <div class="item">
    <span style="width:26px;height:26px;border-radius:8px;background:${soft};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${I(icon, 14, ink, 1.9)}</span>
    <span class="grow" style="font-size:11.5px;font-weight:600;">${name}</span>
    <span class="mono" style="font-size:10px;color:#4E5A6C;flex-shrink:0;">${min} ${t('MIN')}</span>
    <span class="mono" style="font-size:9px;color:#6B7686;width:48px;text-align:right;flex-shrink:0;">${date}</span>
  </div>`;

const LogForm = (title, l1, id1, ph1, val1, on1, id2, val2, on2, btn) => html`
  <div class="card">
    <div class="lbl">${t(title)}</div>
    <label for=${id1} class="flabel">${t(l1)}</label>
    <input id=${id1} class="fld" type="text" placeholder=${t(ph1)} value=${val1} onInput=${on1} />
    <label for=${id2} class="flabel" style="margin-top:9px;">${t('DURATION · MIN')}</label>
    <input id=${id2} class="fld" type="number" inputmode="numeric" placeholder="45" value=${val2} onInput=${on2} />
    ${btn}
  </div>`;

function TrackWorkouts(v) {
  return html`
    ${LogForm('LOG AN EXERCISE', 'EXERCISE', 'w-name', 'Bench press', v.wName, v.onWName, 'w-min', v.wMin, v.onWMin,
      html`<button class="tap btn" onClick=${v.addWorkout} style="margin-top:14px;background:#FCEDEB;border:1.5px solid #F2BDB7;color:#C1372C;">${t('Log workout · +{xp} XP', { xp: v.rateWorkout })}</button>`)}
    <div class="card">
      <div class="sec"><span class="lbl">${t('HISTORY')}</span><span class="meta">${v.workoutCount} ${t('SESSIONS ·')} ${v.workoutMins} ${t('MIN')}</span></div>
      <div class="list">${v.workouts.map(w => LogRow('body', '#FCEDEB', '#C1372C', w.name, w.min, w.date))}
        <div class="empty" style="display:${v.workoutsEmpty};">${t('No workouts yet.')}<br />${t('Log your first one above.')}</div></div>
    </div>`;
}

function TrackBooks(v) {
  return html`
    <div class="card">
      <div class="sec"><span class="lbl">${t('CURRENTLY READING')}</span><span class="meta">${v.readingCount} ${t('ON THE SHELF')}</span></div>
      <div class="hscroll">
        ${v.reading.map(b => html`
        <div style="width:min(240px,76vw);flex-shrink:0;border-radius:12px;background:#F8FAFD;border:1px solid #E7EDF5;padding:11px;display:flex;flex-direction:column;">
          <div style="display:flex;gap:9px;align-items:flex-start;">
            <span style="width:34px;height:46px;flex-shrink:0;border-radius:3px;background:#0F9488;display:flex;align-items:flex-end;padding:4px;">
              <span style="width:100%;height:3px;border-radius:2px;background:rgba(255,255,255,.5);"></span>
            </span>
            <span style="min-width:0;">
              <span style="display:block;font-size:12px;font-weight:700;line-height:1.2;">${b.title}</span>
              <span style="display:block;font-size:9.5px;color:#5A6678;margin-top:2px;">${b.author}</span>
            </span>
          </div>
          <div style="flex-grow:1;"></div>
          ${Meter({ pct: b.pct, c: '#0F9488', h: 7, r: 4, seg: 8, cut: '#F8FAFD', track: '#E7EDF5', mt: 9 })}
          <div class="mono" style="display:flex;justify-content:space-between;margin-top:5px;font-size:9px;color:#5A6678;">
            <span>${ltr(b.page + ' / ' + b.pages)}</span><span style="color:#0B7268;font-weight:600;">${b.pct}%</span>
          </div>
          <button class="tap btn" onClick=${b.act} style="border-radius:10px;background:${b.btnBg};border:1.5px solid ${b.btnBd};color:${b.btnFg};font-size:11.5px;margin-top:9px;">${b.btnLabel}</button>
        </div>`)}
        <div style="display:${v.readingEmpty};align-items:center;justify-content:center;width:min(240px,76vw);min-height:120px;flex-shrink:0;border-radius:12px;border:1.5px dashed #D3DBE6;padding:14px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Shelf is empty.')}<br />${t('Add a book below.')}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">
        <label for="bk-title" class="sr">${t('Book title')}</label>
        <input id="bk-title" class="fld" type="text" placeholder=${t('Book title')} value=${v.bTitle} onInput=${v.onBTitle} />
        <div style="display:flex;gap:6px;">
          <label for="bk-author" class="sr">${t('Author')}</label>
          <input id="bk-author" class="fld" type="text" placeholder=${t('Author')} value=${v.bAuthor} onInput=${v.onBAuthor} style="flex:1 1 0;" />
          <label for="bk-pages" class="sr">${t('Total pages')}</label>
          <input id="bk-pages" class="fld" type="number" inputmode="numeric" placeholder=${t('Pages')} value=${v.bPages} onInput=${v.onBPages} style="width:76px;flex-shrink:0;" />
          <button class="tap btn" onClick=${v.addBook} style="width:74px;flex-shrink:0;border-radius:9px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;font-size:12px;gap:5px;">
            ${I('plus', 14, '#0B7268', 2.5)} ${t('Add')}
          </button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="lbl">${t('FINISHED ·')} ${v.finishedCount}</div>
      <div class="list">
        ${v.finished.map(b => html`
        <div style="padding:8px 10px 2px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
          <div style="font-size:11.5px;font-weight:700;line-height:1.15;">${b.title}</div>
          <div class="ell" style="font-size:9.5px;color:#5A6678;margin-top:2px;">${b.author}</div>
          <div style="display:flex;margin-left:-13px;">
            ${[1, 2, 3, 4, 5].map(n => html`
            <button class="tap" onClick=${b['r' + n]} aria-label=${b['a' + n]} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;">${Star(b['s' + n])}</button>`)}
          </div>
        </div>`)}
      </div>
    </div>`;
}

function TrackWork(v) {
  return html`
    <div class="card">
      <div class="sec"><span class="lbl">${t('HOURS THIS WEEK')}</span><span class="mono" style="font-size:11px;font-weight:700;color:#2C48AA;">${v.weekHours} ${t('H')}</span></div>
      <div style="display:flex;align-items:flex-end;gap:9px;height:110px;margin-top:11px;">
        ${v.workBars.map(b => html`
        <div style="flex-grow:1;flex-basis:0;display:flex;flex-direction:column;align-items:center;gap:5px;">
          <span class="mono" style="font-size:8.5px;color:#6B7686;">${b.v}</span>
          <span style="width:100%;height:${b.h}px;border-radius:4px 4px 2px 2px;background:${b.c};"></span>
          <span class="mono" style="font-size:8.5px;letter-spacing:.06em;color:${b.lc};">${b.d}</span>
        </div>`)}
      </div>
      <div class="row" style="margin-top:12px;">
        <label for="j-name" class="sr">${t('Task')}</label>
        <input id="j-name" class="fld" type="text" placeholder=${t('What did you work on?')} value=${v.jName} onInput=${v.onJName} style="flex:1 1 0;" />
        <label for="j-hours" class="sr">${t('Hours')}</label>
        <input id="j-hours" class="fld" type="number" inputmode="decimal" placeholder="2.5" value=${v.jHours} onInput=${v.onJHours} style="width:70px;flex-shrink:0;" />
        <button class="tap btn" onClick=${v.addWork} style="width:68px;flex-shrink:0;border-radius:9px;background:#E9EEFB;border:1.5px solid #BDCBF0;color:#2C48AA;font-size:12px;">${t('Log')}</button>
      </div>
    </div>
    <div class="card">
      <div class="lbl">${t('SESSIONS')}</div>
      <div class="list">
        ${v.workLog.map(j => html`
        <div class="item" style="gap:8px;padding:0 10px;">
          <span class="grow">
            <span class="ell" style="display:block;font-size:11px;font-weight:600;line-height:1.15;">${j.name}</span>
            <span class="mono" style="display:block;font-size:8.5px;color:#6B7686;margin-top:2px;">${j.date}</span>
          </span>
          <span class="mono" style="font-size:10px;font-weight:600;color:#2C48AA;">${j.hours}${t('H')}</span>
        </div>`)}
        <div class="empty" style="display:${v.workEmpty};">${t('No sessions yet.')}<br />${t('Log your hours above.')}</div>
      </div>
    </div>`;
}

function TrackStudy(v) {
  return html`
    ${LogForm('FOCUS SESSION', 'SUBJECT', 's-subj', 'Arabic grammar', v.sSubj, v.onSSubj, 's-min', v.sMin, v.onSMin,
      html`<button class="tap btn" onClick=${v.addStudy} style="margin-top:14px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;">${t('Log session · +{xp} XP', { xp: v.rateStudy })}</button>`)}
    <div class="card">
      <div class="sec"><span class="lbl">${t('STUDY LOG')}</span><span class="meta">${v.studyMins} ${t('MIN TOTAL')}</span></div>
      <div class="list">${v.studyLog.map(s => LogRow('clock', '#E6F5F3', '#0B7268', s.name, s.min, s.date))}
        <div class="empty" style="display:${v.studyEmpty};">${t('No focus sessions yet.')}<br />${t('Log one above.')}</div></div>
    </div>`;
}

/* Prayer week: the prototype's 5 rows x 7 days, transposed to 7 rows x 5 prayers so every
 * cell is at least 44px wide on a 360px screen. Same cells, same toggles, same counts. */
function TrackPrayers(v) {
  const rows = v.prayerRows;
  return html`
    <div class="card">
      <div class="sec"><span class="lbl">${t('THIS WEEK · MON TO SUN')}</span><span class="meta">${v.weekPrayerPct}${t('% COMPLETION')}</span></div>
      <div style="display:grid;grid-template-columns:40px repeat(5,minmax(0,1fr));gap:5px;margin-top:10px;align-items:center;">
        <span></span>
        ${rows.map(r => html`<span style="text-align:center;font-size:10.5px;font-weight:700;">${r.n}</span>`)}
        ${v.weekdays.map((w, i) => html`
          <span class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.08em;color:${w.c};">${w.l}</span>
          ${rows.map(r => { const c = r['d' + i]; return html`
          <button class="tap" onClick=${c.t} disabled=${c.dis} aria-label=${c.a} style="height:44px;border-radius:8px;background:${c.bg};border:1.5px solid ${c.bd};cursor:${c.dis ? 'default' : 'pointer'};"></button>`; })}
        `)}
        <span></span>
        ${rows.map(r => html`<span class="mono" style="text-align:center;font-size:11px;font-weight:700;color:#5B3FCB;padding-top:4px;">${r.count}/7</span>`)}
      </div>
    </div>`;
}

function TrackWeek(v) {
  return html`
    <div class="card">
      ${Sec('var(--ac)', 'WEEK IN REVIEW', html`<span class="meta">${v.weekRange}</span>`)}
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px;">
        ${v.weekTiles.map(k => html`
        <div style="border-radius:11px;background:${k.bg};border:1px solid ${k.bd};padding:8px 9px;">
          <div class="mono" style="font-size:20px;font-weight:700;line-height:1;color:${k.fg};">${k.v}</div>
          <div class="mono" style="font-size:8px;font-weight:600;letter-spacing:.1em;color:${k.fg};margin-top:5px;">${k.code}</div>
          <div style="font-size:9.5px;color:#5A6678;margin-top:2px;line-height:1.1;">${k.label}</div>
        </div>`)}
      </div>
      <div style="display:flex;align-items:flex-end;gap:8px;height:110px;margin-top:14px;">
        ${v.weekBars.map(d => html`
        <div style="flex-grow:1;flex-basis:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:100%;">
          <span class="mono" style="font-size:8.5px;color:#6B7686;">${d.xp}</span>
          <span style="width:100%;height:${d.h}px;border-radius:4px 4px 2px 2px;background:${d.c};"></span>
          <span class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.06em;color:${d.lc};">${d.l}</span>
        </div>`)}
      </div>
    </div>
    <div class="card">
      ${Sec('#6B7686', 'WEEKLY REPORT')}
      <p style="margin:9px 0 0;font-size:10.5px;line-height:1.4;color:#4B5768;">${t('One page listing everything you completed between')} ${v.weekRange}.</p>
      <div style="margin-top:8px;display:flex;flex-direction:column;gap:3px;">
        ${v.weekContents.map(c => html`
        <div style="display:flex;align-items:center;gap:7px;">
          <span style="width:5px;height:5px;border-radius:2px;background:${c.c};flex-shrink:0;"></span>
          <span style="font-size:10.5px;color:#2A3446;">${c.t}</span>
        </div>`)}
      </div>
      <a class="tap btn btn-ac" href=${v.weekHref} onClick=${v.onWeekPdf} download=${v.weekFile} style="height:48px;font-size:13px;text-decoration:none;margin-top:12px;box-shadow:0 2px 10px rgba(19,26,38,.14);">
        ${I('download', 16, '#fff', 2.1)} ${t('Export PDF')}
      </a>
      <div class="mono" style="font-size:8px;letter-spacing:.09em;color:#6B7686;margin-top:6px;text-align:center;">${t('A4 · ONE PAGE ·')} ${v.weekFile}</div>
    </div>`;
}

export function Track(v) {
  return html`
  <div class="screen">
    ${Header('Trackers', v.trackKicker)}
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
      ${v.tabs.map(tb => html`
      <button class="tap" onClick=${tb.pick} style="height:44px;border-radius:10px;background:${tb.bg};border:1px solid ${tb.bd};color:${tb.fg};display:flex;align-items:center;justify-content:center;gap:6px;font-size:11.5px;font-weight:700;">
        <span style="width:5px;height:5px;border-radius:2px;background:${tb.dot};"></span>${tb.label}
      </button>`)}
    </div>
    ${v.tabWorkouts ? TrackWorkouts(v) : null}
    ${v.tabBooks ? TrackBooks(v) : null}
    ${v.tabWork ? TrackWork(v) : null}
    ${v.tabStudy ? TrackStudy(v) : null}
    ${v.tabPrayers ? TrackPrayers(v) : null}
    ${v.tabWeek ? TrackWeek(v) : null}
  </div>`;
}

/* =================================================================== */
/* MONEY                                                                */
/* =================================================================== */
/* Account card, shared by the list and the live preview in the add form. */
const AcctCard = (a, preview) => html`
  <button class="tap" onClick=${a.pick} aria-label=${a.aria} disabled=${!!preview} style="position:relative;height:96px;width:100%;border-radius:12px;background:${a.c};border:2px solid ${a.ring};padding:12px 14px;text-align:left;overflow:hidden;box-shadow:${a.shadow};cursor:${preview ? 'default' : 'pointer'};">
    <span style="position:absolute;top:-24px;right:-24px;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.07);"></span>
    <span style="display:flex;align-items:center;justify-content:space-between;">
      <span class="ell" style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;color:#fff;letter-spacing:.01em;">${a.nick}</span>
      <span style="width:22px;height:16px;border-radius:3px;background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.4);flex-shrink:0;"></span>
    </span>
    <span class="mono" style="display:block;font-size:10px;letter-spacing:.14em;color:rgba(255,255,255,.72);margin-top:9px;">${a.num}</span>
    <span style="display:flex;align-items:baseline;gap:4px;margin-top:7px;">
      <span class="mono" style="font-size:18px;font-weight:700;color:#fff;line-height:1;">${a.bal}</span>
      <span class="mono" style="font-size:9px;color:rgba(255,255,255,.7);">${a.state}</span>
    </span>
  </button>`;

function AddAccount(v) {
  if (!v.canAddAccount) return null;
  if (!v.naOpen) return html`
    <button class="tap" onClick=${v.openAccount} style="min-height:${v.noAccounts ? 96 : 52}px;border-radius:12px;border:1.5px dashed #C9D3E0;background:rgba(255,255,255,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:10px;color:#3C4658;">
      <span style="display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:700;">${I('plus', 15, '#3C4658', 2.4)} ${t('Add account')}</span>
      ${v.noAccounts ? html`<span style="font-size:10.5px;color:#6B7686;">${t('Track balances, transactions and planned payments.')}</span>` : null}
    </button>`;
  return html`
    <div class="card">
      ${Sec('var(--ac)', 'NEW ACCOUNT', html`<span class="meta">${v.accountCount + 1} ${t('OF 3')}</span>`)}
      <div style="margin-top:10px;">${AcctCard({ nick: v.naPreviewNick, num: v.naPreviewNum, bal: v.naPreviewBal, c: v.naColor, ring: 'rgba(0,0,0,0)', shadow: '0 2px 6px rgba(19,26,38,.1)', state: '', aria: 'Preview' }, true)}</div>
      <label for="na-nick" class="flabel">${t('NICKNAME')}</label>
      <input id="na-nick" class="fld" type="text" maxlength="18" placeholder=${t('Everyday')} value=${v.naNick} onInput=${v.onNaNick} />
      <div class="row" style="gap:6px;">
        <div style="flex:1 1 0;min-width:0;">
          <label for="na-num" class="flabel">${t('LAST 4 DIGITS')}</label>
          <input id="na-num" class="fld" type="text" inputmode="numeric" maxlength="4" placeholder="4821" value=${v.naNum} onInput=${v.onNaNum} />
        </div>
        <div style="flex:1 1 0;min-width:0;">
          <label for="na-bal" class="flabel">${t('BALANCE · DA')}</label>
          <input id="na-bal" class="fld" type="number" inputmode="decimal" placeholder="0" value=${v.naBal} onInput=${v.onNaBal} />
        </div>
      </div>
      <div class="flabel">${t('CARD COLOUR')}</div>
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
        ${v.naColors.map(c => html`
        <button class="tap" onClick=${c.pick} aria-label=${c.aria} aria-pressed=${c.on ? 'true' : 'false'} style="height:44px;display:flex;align-items:center;justify-content:center;">
          <span style="width:40px;height:30px;border-radius:7px;background:${c.c};border:2.5px solid ${c.ring};"></span>
        </button>`)}
      </div>
      <div class="row" style="margin-top:12px;">
        <button class="tap btn" onClick=${v.closeAccount} style="width:92px;flex-shrink:0;border:1px solid #D5DEEA;background:#fff;color:#3C4658;font-weight:600;">${t('Cancel')}</button>
        <button class="tap btn btn-ac" onClick=${v.addAccount} style="flex:1 1 0;">${t('Add account')}</button>
      </div>
    </div>`;
}

export function Money(v) {
  const needAcct = text => html`<div class="empty" style="margin-top:6px;">${text}</div>`;
  return html`
  <div class="screen">
    ${Header('Money', t('{n} PLANNED PAYMENTS · {total} DUE', { n: v.plannedCount, total: v.plannedTotal }))}

    ${v.accounts.map(a => AcctCard(a))}
    ${AddAccount(v)}
    ${v.hasAccounts ? html`
    <div style="min-height:26px;display:flex;align-items:center;justify-content:space-between;padding:0 2px;">
      <span class="mono" style="font-size:9px;font-weight:600;letter-spacing:.12em;color:#4E5A6C;">${t('NET WORTH')}</span>
      <span class="mono" style="font-size:13px;font-weight:700;">${v.netWorth}</span>
    </div>` : null}

    <div class="card">
      <div class="sec"><span class="lbl">${t('TRANSACTIONS')}</span><span class="meta">${v.selAcctNick}</span></div>
      ${v.noAccounts ? needAcct('Add an account to record income and expenses.') : html`
      <div class="row" style="gap:6px;margin-top:9px;">
        <button class="tap" onClick=${v.pickExpense} style="flex:1 1 0;height:44px;border-radius:9px;background:${v.expBg};border:1px solid ${v.expBd};color:${v.expFg};font-size:11.5px;font-weight:700;">${t('Expense')}</button>
        <button class="tap" onClick=${v.pickIncome} style="flex:1 1 0;height:44px;border-radius:9px;background:${v.incBg};border:1px solid ${v.incBd};color:${v.incFg};font-size:11.5px;font-weight:700;">${t('Income')}</button>
      </div>
      <div class="row" style="gap:6px;margin-top:8px;">
        <label for="tx-label" class="sr">${t('Description')}</label>
        <input id="tx-label" class="fld" type="text" placeholder=${t('Groceries')} value=${v.txLabel} onInput=${v.onTxLabel} style="flex:1 1 0;" />
        <label for="tx-amt" class="sr">${t('Amount in dinars')}</label>
        <input id="tx-amt" class="fld" type="number" inputmode="decimal" placeholder=${t('2 500 DA')} value=${v.txAmt} onInput=${v.onTxAmt} style="width:104px;flex-shrink:0;" />
      </div>
      <button class="tap btn btn-ac" onClick=${v.addTxn} style="border-radius:10px;font-size:12px;margin-top:8px;">${t('Add transaction')}</button>
      <div class="list" style="gap:4px;">
        ${v.txns.map(tb => html`
        <div style="display:flex;align-items:center;gap:8px;min-height:38px;padding:5px 9px;border-radius:9px;background:#F8FAFD;border:1px solid #E7EDF5;">
          <span class="grow">
            <span class="ell" style="display:block;font-size:11px;font-weight:600;line-height:1.15;">${tb.label}</span>
            <span class="mono" style="display:block;font-size:8.5px;color:#6B7686;margin-top:1px;">${tb.date}</span>
          </span>
          <span class="mono" style="font-size:11px;font-weight:700;color:${tb.c};">${tb.amt}</span>
        </div>`)}
        <div class="empty" style="display:${v.txEmpty};">${t('No transactions on this account yet.')}</div>
      </div>`}
    </div>

    <div class="card">
      ${Sec('#D98A12', 'PLANNED PAYMENTS')}
      ${v.noAccounts ? needAcct('Add an account to schedule payments. They appear on the calendar.') : html`
      <div class="row" style="gap:6px;margin-top:9px;">
        <label for="pp-name" class="sr">${t('Payment name')}</label>
        <input id="pp-name" class="fld" type="text" placeholder=${t('Rent')} value=${v.ppName} onInput=${v.onPpName} style="flex:1 1 0;" />
        <label for="pp-amt" class="sr">${t('Amount in dinars')}</label>
        <input id="pp-amt" class="fld" type="number" inputmode="decimal" placeholder=${t('35 000 DA')} value=${v.ppAmt} onInput=${v.onPpAmt} style="width:104px;flex-shrink:0;" />
      </div>
      <div class="row" style="gap:6px;margin-top:7px;">
        <label for="pp-due" class="sr">${t('Due date')}</label>
        <input id="pp-due" class="fld" type="date" min=${v.ppMinDate} value=${v.ppDue} onInput=${v.onPpDue} style="flex:1 1 0;" />
        <label for="pp-acct" class="sr">${t('Account')}</label>
        <select id="pp-acct" class="fld" value=${v.ppAcct} onChange=${v.onPpAcct} style="width:120px;flex-shrink:0;">
          ${v.accountOpts.map(o => html`<option value=${o.id}>${o.nick}</option>`)}
        </select>
      </div>
      <button class="tap btn" onClick=${v.addPlanned} style="border-radius:10px;background:#FBF1E2;border:1.5px solid #EBCF9B;color:#96620A;font-size:12px;margin-top:8px;">${t('Schedule payment')}</button>
      <div class="list">
        ${v.planned.map(p => html`
        <div style="display:flex;align-items:center;gap:7px;min-height:52px;padding:4px 4px 4px 9px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
          <span class="grow">
            <span class="ell" style="display:block;font-size:11px;font-weight:700;line-height:1.15;">${p.name}</span>
            <span class="mono" style="display:block;font-size:8.5px;color:#6B7686;margin-top:2px;">${p.due} · ${p.acct}</span>
          </span>
          <span class="mono" style="font-size:11px;font-weight:700;color:#96620A;">${p.amt}</span>
          <button class="tap" onClick=${p.bell} aria-label=${p.aria} style="width:44px;height:44px;flex-shrink:0;border-radius:9px;background:${p.bBg};border:1px solid ${p.bBd};display:flex;align-items:center;justify-content:center;">
            ${I('bell', 14, p.bFg, 1.9)}
          </button>
        </div>`)}
        <div class="empty" style="display:${v.plannedEmpty};">${t('No payments scheduled.')}</div>
      </div>`}
    </div>
  </div>`;
}

/* =================================================================== */
/* SETTINGS                                                             */
/* =================================================================== */
/* Prayer-time settings: location (city or coordinates), calculation method, madhab. */
export function PrayerSettings(v, compact) {
  const seg = (o) => html`
    <button class="tap" onClick=${o.pick} aria-pressed=${o.on ? 'true' : 'false'} style="flex:1 1 0;min-height:${compact ? 30 : 44}px;border-radius:9px;background:${o.bg};border:1px solid ${o.bd};color:${o.fg};font-size:11.5px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3px 4px;">
      ${o.label || o.name}${o.sub ? html`<span style="font-size:8.5px;font-weight:500;opacity:.8;">${o.sub}</span>` : null}
    </button>`;
  const lab = (id, txt) => html`<label for=${id} class="flabel" style=${compact ? 'margin:7px 0 3px;' : ''}>${t(txt)}</label>`;
  const fld = compact ? 'height:34px;' : '';
  return html`
  <div class=${compact ? '' : 'card'}>
    ${compact ? null : Sec('#7C5CF0', 'PRAYER TIMES', html`<span class="meta">${t('ALADHAN.COM')}</span>`)}
    <div class="row" style="gap:6px;margin-top:${compact ? 0 : 10}px;">${v.whereOpts.map(seg)}</div>
    ${v.pcUseCoords ? html`
    <div class="row" style="gap:6px;">
      <div style="flex:1 1 0;min-width:0;">${lab('pc-lat', 'LATITUDE')}<input id="pc-lat" class="fld" type="number" inputmode="decimal" step="any" placeholder="36.7538" value=${v.pcLat} onInput=${v.onPcLat} style=${fld} /></div>
      <div style="flex:1 1 0;min-width:0;">${lab('pc-lon', 'LONGITUDE')}<input id="pc-lon" class="fld" type="number" inputmode="decimal" step="any" placeholder="3.0588" value=${v.pcLon} onInput=${v.onPcLon} style=${fld} /></div>
    </div>` : html`
    <div class="row" style="gap:6px;">
      <div style="flex:1 1 0;min-width:0;">${lab('pc-city', 'CITY')}<input id="pc-city" class="fld" type="text" placeholder=${t('Algiers')} value=${v.pcCity} onInput=${v.onPcCity} style=${fld} /></div>
      <div style="flex:1 1 0;min-width:0;">${lab('pc-country', 'COUNTRY')}<input id="pc-country" class="fld" type="text" placeholder=${t('Algeria')} value=${v.pcCountry} onInput=${v.onPcCountry} style=${fld} /></div>
    </div>`}
    ${lab('pc-method', 'CALCULATION METHOD')}
    <select id="pc-method" class="fld" value=${v.pcMethod} onChange=${v.onPcMethod} style=${fld}>
      ${v.methods.map(m => html`<option value=${m.id}>${m.name}</option>`)}
    </select>
    <div class="flabel" style=${compact ? 'margin:7px 0 3px;' : ''}>${t('ASR · MADHAB')}</div>
    <div class="row" style="gap:6px;">${v.schools.map(seg)}</div>
    <button class="tap btn btn-ac" onClick=${v.pcUpdate} disabled=${v.pcBusy} style="width:100%;margin-top:${compact ? 8 : 12}px;${compact ? 'height:36px;' : ''}border-radius:10px;font-size:12px;opacity:${v.pcBusy ? 0.6 : 1};">${v.pcBusy ? 'Updating…' : 'Update times'}</button>
    <p role="status" style="margin:7px 0 0;font-size:10.5px;line-height:1.35;color:${v.pcStatusBad ? '#C1372C' : '#5A6678'};">${v.pcStatus}</p>
  </div>`;
}

export function Settings(v) {
  const stepBtn = (fn, aria, icon) => html`
    <button class="tap" onClick=${fn} aria-label=${aria} style="width:44px;height:44px;border-radius:9px;background:#F2F6FB;border:1px solid #DDE4EF;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
      ${I(icon, 13, '#2A3446', 2.6)}
    </button>`;
  return html`
  <div class="screen">
    ${Header('Settings', 'PROFILE · THEME · XP RATES · DATA')}

    <div class="card">
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="hex" style="width:44px;height:50px;flex-shrink:0;background:${v.acs};display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;">
          <img src=${v.avSrc} alt="" style="width:100%;height:100%;object-fit:cover;display:${v.avShow};" />
          ${I('person', 20, v.ac, 1.7, 'position:absolute;display:' + v.avIcon + ';')}
        </span>
        <span style="min-width:0;">
          <span class="ell" style="display:block;font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:15px;line-height:1.1;">${v.name}</span>
          <span class="mono" style="display:block;font-size:9px;letter-spacing:.1em;color:var(--aci);margin-top:3px;">${t('LV')} ${v.level} · ${v.titleUpper}</span>
          <span style="display:block;font-size:10px;color:#5A6678;margin-top:3px;">${v.profileMeta}</span>
        </span>
      </div>
    </div>

    <div class="card">
      ${Sec('var(--ac)', 'THEME ACCENT', html`<span class="mono" style="font-size:9px;color:#5A6678;">${v.accentName} · ${v.ac}</span>`)}
      <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-top:10px;">
        ${v.swatches.map(s => html`
        <button class="tap" onClick=${s.pick} aria-label=${s.aria} style="height:44px;display:flex;align-items:center;justify-content:center;">
          <span style="width:36px;height:36px;border-radius:11px;background:${s.c};border:2.5px solid ${s.ring};box-shadow:${s.shadow};"></span>
        </button>`)}
      </div>
      <div class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#5A6678;margin-top:12px;">${t('LAYOUT')}</div>
      <div class="row" style="gap:6px;margin-top:6px;">
        ${v.layoutOpts.map(o => html`
        <button class="tap" onClick=${o.pick} aria-pressed=${o.on ? 'true' : 'false'} style="flex:1 1 0;height:44px;border-radius:9px;background:${o.bg};border:1px solid ${o.bd};color:${o.fg};display:flex;align-items:center;justify-content:center;gap:7px;font-size:11.5px;font-weight:700;">
          ${I(o.id === 'portrait' ? 'phoneP' : 'phoneL', 14, o.fg, 1.9)} ${o.label}
        </button>`)}
      </div>
      <div class="mono" style="font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#5A6678;margin-top:12px;">${t('LANGUAGE')}</div>
      <div class="row" style="gap:6px;margin-top:6px;">
        ${(v.langOpts || []).map(o => html`
        <button class="tap" onClick=${o.pick} aria-pressed=${o.on ? 'true' : 'false'} lang=${o.id} style="flex:1 1 0;height:44px;border-radius:9px;background:${o.bg};border:1px solid ${o.bd};color:${o.fg};font-size:12px;font-weight:700;">${o.label}</button>`)}
      </div>
    </div>

    <div class="card" style="padding:11px;">
      ${Sec('#6B7686', 'NOTIFICATIONS')}
      <div class="list">
        ${v.notifs.map(n => html`
        <button class="tap" onClick=${n.toggle} aria-label=${n.aria} style="display:flex;align-items:center;gap:9px;min-height:48px;padding:0 10px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;text-align:left;">
          <span class="grow">
            <span style="display:block;font-size:11.5px;font-weight:600;line-height:1.1;">${n.label}</span>
            <span class="mono" style="display:block;font-size:8.5px;color:#6B7686;margin-top:2px;">${n.sub}</span>
          </span>
          <span style="width:38px;height:22px;flex-shrink:0;border-radius:11px;background:${n.track};position:relative;transition:background-color .18s ease;">
            <span style="position:absolute;top:2.5px;left:${n.knob}px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(19,26,38,.3);transition:left .18s ease;"></span>
          </span>
        </button>`)}
      </div>
    </div>

    ${PrayerSettings(v)}

    <div class="card">
      ${Sec('var(--ac)', 'XP PER ACTIVITY')}
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:9px;">
        ${v.rates.map(r => html`
        <div style="display:flex;align-items:center;gap:7px;">
          <span class="grow">
            <span style="display:block;font-size:11.5px;font-weight:600;line-height:1.1;">${r.label}</span>
            <span class="mono" style="display:block;font-size:8px;letter-spacing:.1em;color:${r.ci};margin-top:2px;">${r.code}</span>
          </span>
          ${stepBtn(r.dec, r.decAria, 'minus')}
          <span class="mono" style="width:38px;text-align:center;font-size:13px;font-weight:700;">${r.v}</span>
          ${stepBtn(r.inc, r.incAria, 'plus')}
        </div>`)}
      </div>
    </div>

    <div class="card">
      ${Sec('#6B7686', 'DATA')}
      <p style="margin:8px 0 0;font-size:10.5px;line-height:1.35;color:#5A6678;">${t('Your log lives on this device. Export a JSON snapshot before switching phones.')}</p>
      <a class="tap btn btn-soft" href=${v.exportHref} onClick=${v.onExport} download="major-data.json" style="margin-top:12px;gap:7px;">
        ${I('download', 15, '#2A3446', 2)} ${t('Export')}
      </a>
      ${FileButton('btn btn-soft', 'margin-top:7px;gap:7px;', html`${I('importIc', 15, '#2A3446', 2)} ${t('Import')}`, '.json,application/json,text/plain,application/octet-stream', v.onImport)}
      <button class="tap btn" onClick=${v.resetAll} style="border-radius:10px;background:${v.resetBg};border:1.5px solid ${v.resetBd};color:${v.resetFg};font-size:12px;margin-top:7px;">${v.resetLabel}</button>
    </div>
  </div>`;
}

/* =================================================================== */
/* BOTTOM TAB BAR + TOAST                                               */
/* =================================================================== */
const NAV = [
  ['dash', 'goDash', 'home', 'HOME'], ['cal', 'goCal', 'cal', 'CALENDAR'], ['char', 'goChar', 'shield', 'CHARACTER'],
  ['quest', 'goQuest', 'quests', 'QUESTS'], ['track', 'goTrack', 'chart', 'TRACKERS'], ['money', 'goMoney', 'card', 'MONEY'],
  ['set', 'goSet', 'sliders', 'SETTINGS']
];
export function TabBar(v) {
  return html`
  <nav class="tabbar" aria-label=${t('Main')}>
    <div class="tabbar-in">
      ${NAV.map(([k, go, icon, label]) => { const n = v.nav[k]; return html`
      <button class="tap tab" onClick=${v[go]} aria-current=${n.cur} style="background:${n.bg};">
        <i style="background:${n.bar};"></i>
        ${I(icon, 19, n.fg, 1.7)}
        <span style="color:${n.fg};">${t(label)}</span>
      </button>`; })}
    </div>
  </nav>`;
}

export function Toast(v) {
  if (!v.hasToast) return null;
  return html`
  <div class="toast" role="status" style="position:fixed;top:calc(var(--safe-area-inset-top, env(safe-area-inset-top, 0px)) + 12px);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:9px;height:38px;max-width:calc(100% - 24px);padding:0 14px 0 11px;border-radius:12px;background:#131A26;box-shadow:0 6px 20px rgba(19,26,38,.28);z-index:40;white-space:nowrap;">
    <span style="width:22px;height:22px;border-radius:7px;background:${v.toast.c};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${I('chev2', 13, '#fff', 2.6)}</span>
    <span class="mono" style="font-size:13px;font-weight:700;color:#fff;display:${v.toast.headShow};">${v.toast.head}</span>
    <span class="ell" style="font-size:11.5px;font-weight:500;color:#AEBACB;">${v.toast.label}</span>
  </div>`;
}
