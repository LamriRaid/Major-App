/* Major — landscape view: the approved 844 x 390 prototype layout.
 * Generated from Main.dc.html's markup ({{holes}} -> ${v.x}, <sc-for> -> .map(), <sc-if> -> ?:),
 * then edited by hand where noted (search "ADDED"). Reads the same renderVals() as the portrait views.
 */
import { html, PrayerSettings } from './views.js';
import { t, ltr } from './i18n.js';

export function Landscape(v) {
  return html`<div style="position:relative;width:844px;height:390px;overflow:hidden;background-color:#E7ECF4;background-image:linear-gradient(rgba(19,26,38,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(19,26,38,.05) 1px,transparent 1px);background-size:22px 22px;font-family:'Hanken Grotesk',ui-sans-serif,system-ui,sans-serif;color:#131A26;--ac:${v.ac};--aci:${v.aci};--acs:${v.acs};">

<!-- ================= WELCOME / ONBOARDING ================= -->
${v.isWelcome ? html`
<div style="position:absolute;inset:0;display:flex;background:#F4F7FB;">

  <div style="width:470px;height:390px;padding:26px 28px;display:flex;flex-direction:column;">
    ${v.onb1 ? html`
    <div style="display:flex;flex-direction:column;height:100%;">
      <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.16em;color:var(--aci);">${t('PERSONAL DEVELOPMENT · RPG SYSTEM')}</div>
      <h1 style="margin:6px 0 0;font-family:Archivo,sans-serif;font-stretch:118%;font-weight:800;font-size:52px;line-height:.88;letter-spacing:-.02em;color:#131A26;">${t('MAJOR')}</h1>
      <p style="margin:8px 0 0;font-size:12.5px;line-height:1.45;color:#4B5768;max-width:380px;text-wrap:pretty;">${t('Every workout, prayer, page and focused hour is experience. Log your real life, watch your character climb Body, Mind, Spirit and Work.')}</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 14px;margin-top:14px;">
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C1372C" stroke-width="1.7" stroke-linecap="round" style="flex-shrink:0;margin-top:1px;"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('Workouts')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Log sets and minutes')}</span></span>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#5B3FCB" stroke-width="1.7" stroke-linecap="round" style="flex-shrink:0;margin-top:1px;"><path d="M6 21V11a6 6 0 0112 0v10"></path><path d="M4 21h16"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('Five daily prayers')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Fajr through Isha')}</span></span>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0B7268" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px;"><path d="M5 4a2 2 0 012-2h12v18H7a2 2 0 00-2 2z"></path><path d="M5 20a2 2 0 012-2h12"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('Books')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Pages, shelves, ratings')}</span></span>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2C48AA" stroke-width="1.7" stroke-linecap="round" style="flex-shrink:0;margin-top:1px;"><rect x="3" y="7" width="18" height="13" rx="2.5"></rect><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 12h18"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('Work & study')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Hours and focus blocks')}</span></span>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#146BA0" stroke-width="1.7" stroke-linecap="round" style="flex-shrink:0;margin-top:1px;"><rect x="3" y="5" width="18" height="16" rx="2.5"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('One calendar')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Every category, one month')}</span></span>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-start;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#131A26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px;"><path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6l7-3z"></path><path d="M8.8 13.2L12 9.8l3.2 3.4"></path></svg>
          <span><span style="display:block;font-size:11.5px;font-weight:700;line-height:1.1;">${t('Character sheet')}</span><span style="display:block;font-size:10px;color:#5A6678;">${t('Levels, streaks, badges')}</span></span>
        </div>
      </div>
      <div style="flex-grow:1;"></div>
      <button class="tap" onClick="${v.toStep2}" style="height:48px;width:212px;border-radius:12px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;gap:9px;font-size:13px;font-weight:700;letter-spacing:.01em;box-shadow:0 2px 10px rgba(19,26,38,.16);">
        ${t('Create your character')}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13m-5-6l6 6-6 6"></path></svg>
      </button>
    </div>
    ` : null}

    ${v.onb2 ? html`
    <div style="display:flex;flex-direction:column;height:100%;">
      <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.16em;color:var(--aci);">${t('STEP 2 OF 2 · CHARACTER SHEET')}</div>
      <h2 style="margin:6px 0 0;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:27px;line-height:1;letter-spacing:-.015em;">${t('Who is ascending?')}</h2>
      <p style="margin:6px 0 0;font-size:11.5px;color:#5A6678;">${t('Used for your greeting, age and body metrics. Nothing leaves the device.')}</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;margin-top:14px;">
        <div>
          <label for="f-name" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:#5A6678;margin-bottom:4px;">${t('NAME')}</label>
          <input id="f-name" class="fld fld-lg" type="text" placeholder=${t('Your name')} value="${v.fName}" onInput="${v.onName}" />
        </div>
        <div>
          <label for="f-birth" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:#5A6678;margin-bottom:4px;">${t('BIRTH DATE')}</label>
          <input id="f-birth" class="fld fld-lg" type="date" value="${v.fBirth}" onInput="${v.onBirth}" />
        </div>
        <div>
          <label for="f-weight" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:#5A6678;margin-bottom:4px;">${t('WEIGHT · KG')}</label>
          <input id="f-weight" class="fld fld-lg" type="number" placeholder="72" value="${v.fWeight}" onInput="${v.onWeight}" />
        </div>
        <div>
          <label for="f-height" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:#5A6678;margin-bottom:4px;">${t('HEIGHT · CM')}</label>
          <input id="f-height" class="fld fld-lg" type="number" placeholder="178" value="${v.fHeight}" onInput="${v.onHeight}" />
        </div>
      </div>
      <div style="flex-grow:1;"></div>
      <div style="display:flex;gap:10px;">
        <button class="tap" onClick="${v.toStep1}" style="height:48px;width:92px;border-radius:12px;border:1px solid #D5DEEA;background:#fff;font-size:12.5px;font-weight:600;color:#3C4658;">${t('Back')}</button>
        <button class="tap" onClick="${v.beginApp}" style="height:48px;flex-grow:1;border-radius:12px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;gap:9px;font-size:13px;font-weight:700;box-shadow:0 2px 10px rgba(19,26,38,.16);">
          ${t('Begin the ascent')}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13m-5-6l6 6-6 6"></path></svg>
        </button>
      </div>
    </div>
    ` : null}
  </div>

  <div style="width:374px;height:390px;position:relative;overflow:hidden;background-color:#131A26;background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px);background-size:22px 22px;padding:26px;display:flex;flex-direction:column;">
    <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.16em;color:#7E8DA3;">${t('CHARACTER PREVIEW')}</div>
    <div style="display:flex;align-items:center;gap:14px;margin-top:16px;">
      <div style="width:76px;height:84px;flex-shrink:0;background:${v.acs};clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;align-items:center;justify-content:center;">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${v.ac}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.6" r="3.6"></circle><path d="M5.5 19.5c1.4-3.2 4-4.8 6.5-4.8s5.1 1.6 6.5 4.8"></path></svg>
      </div>
      <div style="min-width:0;">
        <div style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:21px;line-height:1.05;color:#F2F5FA;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.previewName}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:.1em;color:var(--ac);margin-top:4px;">${t('LV 1 · NOVICE')}</div>
        <div style="font-size:10.5px;color:#93A1B5;margin-top:4px;">${v.previewMeta}</div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:11px;margin-top:20px;">
      ${(v.previewStats || []).map((s) => html`
      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px;">
          <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.12em;color:#B7C2D2;">${s.code} · ${s.label}</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#7E8DA3;">${t('LV 1')}</span>
        </div>
        <div style="position:relative;height:7px;border-radius:4px;background:#232D3E;overflow:hidden;">
          <div style="position:absolute;top:0;bottom:0;left:0;width:${s.pct}%;background:${s.c};"></div>
          <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 8px,#131A26 8px 10px);"></div>
        </div>
      </div>
      `)}
    </div>
    <div style="flex-grow:1;"></div>
    <div style="display:flex;align-items:center;gap:8px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13l6-6 6 6M6 19l6-6 6 6"></path></svg>
      <span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.1em;color:#93A1B5;">${t('DAY 1 · YOUR STREAK STARTS TOMORROW')}</span>
    </div>
  </div>
</div>
` : null}
<!-- ================= APP SHELL ================= -->
${v.isApp ? html`
<div style="position:absolute;inset:0;display:flex;">

  <main style="position:relative;width:758px;height:390px;overflow:hidden;">

    <!-- ---------- DASHBOARD ---------- -->
    ${v.isDash ? html`
    <div style="position:absolute;inset:0;">
      <div style="position:absolute;inset:0;overflow:hidden;">
        <img src="${v.bgSrc}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:${v.bgShow};" />
        <div style="position:absolute;inset:0;background:#F1F4F9;opacity:${v.bgVeil};"></div>
      </div>
      <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">

        <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
          <div>
            <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${v.greetLine}</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${v.dateLine} · ${v.streakLine}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <label class="tap" onClick=${(e) => { if (v.pickBg && v.pickBg()) e.preventDefault(); }} style="position:relative;display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:9px;background:#fff;border:1px solid #DCE3EE;font-size:10.5px;font-weight:600;color:#3C4658;cursor:pointer;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4E5A6C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5m0 0L8 9m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"></path></svg>
              ${t('Background')}
              <input class="file-in" type="file" accept="image/*" onChange="${v.onBgPhoto}" />
            </label>
            <button class="tap" onClick="${v.clearBg}" aria-label=${t('Remove background photo')} style="width:30px;height:30px;border-radius:9px;background:#fff;border:1px solid #DCE3EE;display:${v.bgClearShow};align-items:center;justify-content:center;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C1372C" stroke-width="2.1" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
            </button>
          </div>
        </header>

        <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">

          <!-- column A -->
          <div style="width:210px;display:flex;flex-direction:column;gap:10px;">
            <button class="tap" onClick="${v.goChar}" aria-label=${t('Open character sheet')} style="position:relative;height:112px;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;text-align:left;overflow:hidden;">
              <span style="position:absolute;top:9px;left:9px;width:11px;height:11px;border-top:1.6px solid var(--ac);border-left:1.6px solid var(--ac);"></span>
              <span style="position:absolute;bottom:9px;right:9px;width:11px;height:11px;border-bottom:1.6px solid var(--ac);border-right:1.6px solid var(--ac);"></span>
              <span style="display:flex;align-items:baseline;gap:7px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.14em;color:#5A6678;">${t('LEVEL')}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:30px;font-weight:700;line-height:1;letter-spacing:-.02em;">${v.level}</span>
                <span style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;color:var(--aci);letter-spacing:.01em;">${v.title}</span>
              </span>
              <span style="display:block;margin-top:11px;position:relative;height:9px;border-radius:5px;background:#EDF1F7;overflow:hidden;">
                <span style="position:absolute;top:0;bottom:0;left:0;width:${v.levelPct}%;background:var(--ac);"></span>
                <span style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 9px,#fff 9px 11px);"></span>
              </span>
              <span style="display:flex;justify-content:space-between;margin-top:7px;font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">
                <span>${ltr(v.xpInto + ' / ' + v.xpNeed + ' XP')}</span>
                <span style="color:var(--aci);font-weight:600;">${t('CHARACTER ›')}</span>
              </span>
            </button>

            <div style="flex-grow:1;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('ATTRIBUTES')}</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px;margin-top:9px;">
                ${(v.stats || []).map((s) => html`
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:baseline;">
                    <span style="font-size:11px;font-weight:700;color:${s.i};">${s.label}</span>
                    <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">${t('LV')} ${s.lvl}</span>
                  </div>
                  <div style="position:relative;height:7px;border-radius:4px;background:#EDF1F7;overflow:hidden;margin-top:4px;">
                    <div style="position:absolute;top:0;bottom:0;left:0;width:${s.pct}%;background:${s.c};"></div>
                    <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 7px,#fff 7px 9px);"></div>
                  </div>
                </div>
                `)}
              </div>
            </div>
          </div>

          <!-- column B -->
          <div style="width:262px;display:flex;flex-direction:column;gap:10px;">
            <div style="height:158px;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="width:3px;height:11px;border-radius:2px;background:#7C5CF0;"></span>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('PRAYERS')}</span>
                </div>
                ${v.prayerNeedsSetup ? html`<button class="tap" onClick=${v.goSet} style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:var(--aci);">${t('SET LOCATION ›')}</button>` : html`<span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">${v.prayerPlace} · ${v.dateShort}</span>`}
              </div>
              <div style="display:flex;gap:5px;margin-top:9px;">
                ${(v.prayers || []).map((p) => html`
                <button class="tap" onClick="${p.toggle}" aria-label="${p.aria}" style="flex-grow:1;flex-basis:0;height:88px;border-radius:11px;background:${p.bg};border:1.5px solid ${p.bd};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:4px 2px;">
                  <span style="width:23px;height:23px;border-radius:8px;background:${p.ckBg};border:1.5px solid ${p.ckBd};display:flex;align-items:center;justify-content:center;">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:${p.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                  </span>
                  <span style="font-size:9.5px;font-weight:700;color:${p.fg};line-height:1;">${p.n}</span>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;color:${p.tfg};line-height:1;">${p.t}</span>
                </button>
                `)}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">${v.prayerDone} ${t('/ 5 COMPLETED TODAY')}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:#5B3FCB;background:#EFEBFE;padding:2px 6px;border-radius:5px;">+${v.prayerXp} ${t('XP')}</span>
              </div>
            </div>

            <div style="flex-grow:1;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:#E05A4E;"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('TODAY\'S WORKOUT')}</span>
              </div>
              <div style="display:flex;align-items:center;gap:9px;margin-top:9px;">
                <span style="width:34px;height:34px;border-radius:10px;background:#FCEDEB;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#C1372C" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"></path></svg>
                </span>
                <span style="min-width:0;">
                  <span style="display:block;font-size:12.5px;font-weight:700;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.wkTitle}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;margin-top:2px;">${v.wkSub}</span>
                </span>
              </div>
              <div style="flex-grow:1;"></div>
              <button class="tap" onClick="${v.toggleWorkout}" style="height:44px;border-radius:11px;background:${v.wkBg};border:1.5px solid ${v.wkBd};color:${v.wkFg};display:flex;align-items:center;justify-content:center;gap:8px;font-size:12.5px;font-weight:700;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${v.wkFg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                ${v.wkLabel}
              </button>
            </div>
          </div>

          <!-- column C -->
          <div style="width:236px;display:flex;flex-direction:column;gap:10px;">
            <div style="flex-grow:1;min-height:0;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('QUESTS')}</span>
                </div>
                <button class="tap" onClick="${v.goQuest}" style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:var(--aci);">${t('ALL')} ${v.questCount} ›</button>
              </div>
              <div class="scroll" style="display:flex;flex-direction:column;gap:5px;margin-top:9px;flex-grow:1;min-height:0;padding-right:3px;">
                ${(v.questPreview || []).map((q) => html`
                <button class="tap" onClick="${q.toggle}" style="display:flex;align-items:center;gap:8px;height:44px;flex-shrink:0;padding:0 9px;border-radius:10px;background:${q.bg};border:1px solid ${q.bd};text-align:left;">
                  <span style="flex-shrink:0;width:21px;height:21px;border-radius:7px;background:${q.ckBg};border:1.5px solid ${q.ckBd};display:flex;align-items:center;justify-content:center;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:${q.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                  </span>
                  <span style="flex-grow:1;min-width:0;">
                    <span style="display:block;font-size:11px;font-weight:600;line-height:1.1;color:${q.fg};text-decoration:${q.dec};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${q.title}</span>
                    <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.1em;color:${q.ci};margin-top:2px;">${q.code}</span>
                  </span>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:${q.ci};background:${q.cs};padding:3px 5px;border-radius:5px;">+${q.xp}</span>
                </button>
                `)}
                ${(v.questPreview || []).length ? null : html`<div style="padding:14px 8px;text-align:center;font-size:10.5px;color:#6B7686;">${t('No quests for today.')}</div>`}
              </div>
            </div>

            <div style="height:150px;flex-shrink:0;border-radius:14px;background:rgba(255,255,255,.96);border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:#0F9488;"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('READING')}</span>
              </div>
              <div style="margin-top:8px;">
                <div style="font-size:12.5px;font-weight:700;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.book.title}</div>
                <div style="font-size:10px;color:#5A6678;margin-top:1px;">${v.book.author}</div>
              </div>
              <div style="position:relative;height:8px;border-radius:4px;background:#EDF1F7;overflow:hidden;margin-top:9px;">
                <div style="position:absolute;top:0;bottom:0;left:0;width:${v.book.pct}%;background:#0F9488;"></div>
                <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 8px,#fff 8px 10px);"></div>
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:6px;font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">
                <span>${v.hasBook ? t('{page} / {pages} PAGES', { page: v.book.page, pages: v.book.pages }) : ''}</span>
                <span style="color:#0B7268;font-weight:600;">${v.hasBook ? v.book.pct + '%' : ''}</span>
              </div>
              <div style="flex-grow:1;"></div>
              <button class="tap" onClick="${v.addPages}" style="height:44px;border-radius:11px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;display:flex;align-items:center;justify-content:center;gap:7px;font-size:12px;font-weight:700;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0B7268" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
                ${v.bookBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    ` : null}
    <!-- ---------- CALENDAR ---------- -->
    ${v.isCal ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Calendar')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${t('EVERY CATEGORY, ONE MONTH')}</div>
        </div>
        <div style="display:flex;gap:9px;align-items:center;">
          ${(v.legend || []).map((l) => html`
          <span style="display:flex;align-items:center;gap:4px;">
            <span style="width:6px;height:6px;border-radius:2px;background:${l.c};"></span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.08em;color:#4E5A6C;">${l.label}</span>
          </span>
          `)}
        </div>
      </header>

      <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">
        <div style="width:466px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;height:26px;flex-shrink:0;">
            <button class="tap" onClick="${v.prevMonth}" aria-label=${t('Previous month')} style="width:26px;height:26px;border-radius:8px;border:1px solid #E2E8F1;display:flex;align-items:center;justify-content:center;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3C4658" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"></path></svg>
            </button>
            <span style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:15px;letter-spacing:.04em;text-transform:uppercase;">${v.monthLabel}</span>
            <button class="tap" onClick="${v.nextMonth}" aria-label=${t('Next month')} style="width:26px;height:26px;border-radius:8px;border:1px solid #E2E8F1;display:flex;align-items:center;justify-content:center;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3C4658" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6l6 6-6 6"></path></svg>
            </button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:8px;flex-shrink:0;">
            ${(v.weekdays || []).map((w) => html`
            <div style="text-align:center;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.1em;color:#6B7686;">${w.l}</div>
            `)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:4px;margin-top:5px;flex-grow:1;">
            ${(v.cells || []).map((d) => html`
            <button class="tap" onClick="${d.pick}" disabled="${d.dis}" aria-label="${d.aria}" style="border-radius:9px;background:${d.bg};border:1.5px solid ${d.bd};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;opacity:${d.op};cursor:${d.cur};">
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:${d.fw};color:${d.fg};line-height:1;">${d.n}</span>
              <span style="display:flex;gap:2.5px;height:5px;align-items:center;">
                <span style="width:5px;height:5px;border-radius:1.5px;background:${d.k1.c};display:${d.k1.d};"></span>
                <span style="width:5px;height:5px;border-radius:1.5px;background:${d.k2.c};display:${d.k2.d};"></span>
                <span style="width:5px;height:5px;border-radius:1.5px;background:${d.k3.c};display:${d.k3.d};"></span>
                <span style="width:5px;height:5px;border-radius:1.5px;background:${d.k4.c};display:${d.k4.d};"></span>
                <span style="width:5px;height:5px;border-radius:1.5px;background:${d.k5.c};display:${d.k5.d};"></span>
              </span>
            </button>
            `)}
          </div>
        </div>

        <div style="width:252px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#5A6678;">${v.selKicker}</div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:22px;line-height:1.05;margin-top:3px;">${v.selTitle}</div>
          <div style="display:flex;align-items:baseline;gap:7px;margin-top:9px;padding-bottom:10px;border-bottom:1px solid #EDF1F7;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:700;line-height:1;color:var(--aci);">${v.selXp}</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.12em;color:#5A6678;">${t('XP EARNED')}</span>
          </div>
          <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:6px;padding-right:3px;">
            ${(v.selItems || []).map((it) => html`
            <div style="display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 9px;border-radius:10px;background:${it.bg};border:1px solid ${it.bd};">
              <span style="flex-shrink:0;width:19px;height:19px;border-radius:6px;background:${it.ckBg};border:1.5px solid ${it.ckBd};display:flex;align-items:center;justify-content:center;">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" style="opacity:${it.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
              </span>
              <span style="flex-grow:1;min-width:0;">
                <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;font-weight:600;letter-spacing:.11em;color:${it.ci};">${it.code}</span>
                <span style="display:block;font-size:11px;font-weight:600;line-height:1.2;margin-top:1px;color:${it.fg};">${it.label}</span>
              </span>
            </div>
            `)}
          </div>
        </div>
      </div>
    </div>
    ` : null}

    <!-- ---------- CHARACTER ---------- -->
    ${v.isChar ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Character sheet')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${t('{xp} TOTAL XP · {n} OF 8 BADGES', { xp: v.totalXp, n: v.achieveCount })}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;padding:0 10px;height:30px;border-radius:9px;background:#fff;border:1px solid #DCE3EE;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13l6-6 6 6M6 19l6-6 6 6"></path></svg>
          <span style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:600;">${t('{n}-DAY STREAK', { n: v.streak })}</span>
        </div>
      </header>

      <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">
        <div style="width:230px;position:relative;border-radius:14px;overflow:hidden;background-color:#131A26;background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px);background-size:20px 20px;padding:14px;display:flex;flex-direction:column;align-items:center;">
          <div style="position:relative;width:104px;height:104px;flex-shrink:0;">
            <svg width="104" height="104" viewBox="0 0 104 104" style="position:absolute;inset:0;transform:rotate(-90deg);">
              <circle cx="52" cy="52" r="48" fill="none" stroke="#28323F" stroke-width="5"></circle>
              <circle cx="52" cy="52" r="48" fill="none" stroke="${v.ac}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${v.ringLen} 302"></circle>
            </svg>
            <div style="position:absolute;top:14px;left:14px;width:76px;height:76px;overflow:hidden;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:${v.acs};display:flex;align-items:center;justify-content:center;">
              <img src="${v.avSrc}" alt="" style="width:100%;height:100%;object-fit:cover;display:${v.avShow};" />
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${v.ac}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;display:${v.avIcon};"><circle cx="12" cy="8.6" r="3.6"></circle><path d="M5.5 19.5c1.4-3.2 4-4.8 6.5-4.8s5.1 1.6 6.5 4.8"></path></svg>
            </div>
          </div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1.1;color:#F2F5FA;margin-top:9px;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.name}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:.12em;color:var(--ac);margin-top:3px;">${t('LV')} ${v.level} · ${v.titleUpper}</div>
          <div style="width:100%;position:relative;height:9px;border-radius:5px;background:#232D3E;overflow:hidden;margin-top:11px;">
            <div style="position:absolute;top:0;bottom:0;left:0;width:${v.levelPct}%;background:var(--ac);"></div>
            <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 9px,#131A26 9px 11px);"></div>
          </div>
          <div style="width:100%;display:flex;justify-content:space-between;margin-top:6px;font-family:'JetBrains Mono',monospace;font-size:9px;color:#93A1B5;">
            <span>${ltr(v.xpInto + ' / ' + v.xpNeed + ' XP')}</span>
            <span>${v.xpLeft} ${t('TO LV')} ${v.nextLevel}</span>
          </div>
          <div style="flex-grow:1;"></div>
          <div style="display:flex;gap:6px;width:100%;">
            <label class="tap" onClick=${(e) => { if (v.pickAvatar && v.pickAvatar()) e.preventDefault(); }} style="position:relative;flex-grow:1;height:36px;border-radius:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;gap:6px;font-size:11px;font-weight:600;color:#E4EAF2;cursor:pointer;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#E4EAF2" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5m0 0L8 9m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"></path></svg>
              ${t('Photo')}
              <input class="file-in" type="file" accept="image/*" onChange="${v.onAvatar}" />
            </label>
            <button class="tap" onClick="${v.resetAvatar}" style="height:36px;padding:0 11px;border-radius:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:11px;font-weight:600;color:#E4EAF2;">${t('Reset')}</button>
          </div>
        </div>

        <div style="width:300px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:10px;">
          ${(v.stats || []).map((s) => html`
          <div style="position:relative;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;overflow:hidden;">
            <span style="position:absolute;top:0;left:0;right:0;height:3px;background:${s.c};"></span>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="width:28px;height:28px;border-radius:9px;background:${s.s};display:flex;align-items:center;justify-content:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${s.i}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:${s.icoBody};"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"></path></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${s.i}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:${s.icoMind};"><path d="M5 4a2 2 0 012-2h12v18H7a2 2 0 00-2 2z"></path><path d="M5 20a2 2 0 012-2h12"></path></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${s.i}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:${s.icoSpirit};"><path d="M6 21V11a6 6 0 0112 0v10"></path><path d="M4 21h16"></path></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${s.i}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:${s.icoWork};"><rect x="3" y="7" width="18" height="13" rx="2.5"></rect><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 12h18"></path></svg>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.12em;color:#6B7686;">${s.code}</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:6px;margin-top:8px;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:700;line-height:1;color:${s.i};">${s.lvl}</span>
              <span style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;">${s.label}</span>
            </div>
            <div style="position:relative;height:7px;border-radius:4px;background:#EDF1F7;overflow:hidden;margin-top:8px;">
              <div style="position:absolute;top:0;bottom:0;left:0;width:${s.pct}%;background:${s.c};"></div>
              <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 8px,#fff 8px 10px);"></div>
            </div>
            <div style="flex-grow:1;"></div>
            <div style="font-size:10px;color:#4E5A6C;line-height:1.25;">${s.metric}</div>
          </div>
          `)}
        </div>

        <div style="width:178px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('BADGES')}</span>
          </div>
          <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:6px;padding-right:3px;">
            ${(v.badges || []).map((b) => html`
            <div style="display:flex;align-items:center;gap:8px;min-height:44px;">
              <span style="flex-shrink:0;width:30px;height:34px;background:${b.bg};clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;align-items:center;justify-content:center;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${b.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:${b.showOn};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${b.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:${b.showOff};"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8.5 11V8a3.5 3.5 0 017 0v3"></path></svg>
              </span>
              <span style="min-width:0;">
                <span style="display:block;font-size:11px;font-weight:700;line-height:1.1;color:${b.fg};">${b.name}</span>
                <span style="display:block;font-size:9.5px;color:#6B7686;line-height:1.2;margin-top:1px;">${b.desc}</span>
              </span>
            </div>
            `)}
          </div>
        </div>
      </div>
    </div>
    ` : null}
    <!-- ---------- QUESTS ---------- -->
    ${v.isQuest ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Quests')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${t('{open} OPEN · {xp} XP ON THE TABLE', { open: v.questOpen, xp: v.questPool })}</div>
        </div>
        <div style="display:flex;gap:5px;">
          ${(v.filters || []).map((f) => html`
          <button class="tap" onClick="${f.pick}" style="height:30px;padding:0 11px;border-radius:9px;background:${f.bg};border:1px solid ${f.bd};color:${f.fg};font-size:11px;font-weight:600;">${f.label}</button>
          `)}
        </div>
      </header>

      <div style="display:flex;flex-direction:column;gap:10px;flex-grow:1;min-height:0;">
        <div style="display:flex;gap:8px;height:46px;flex-shrink:0;padding:0;">
          <input class="fld" type="text" placeholder=${t('Name your next quest…')} value="${v.nqTitle}" onInput="${v.onNqTitle}" style="height:46px;flex-grow:1;" />
          <label for="nq-cat" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Category')}</label>
          <select id="nq-cat" class="fld" value="${v.nqCat}" onChange="${v.onNqCat}" style="height:46px;width:108px;flex-grow:0;">
            <option value="body">${t('Body')}</option>
            <option value="mind">${t('Mind')}</option>
            <option value="spirit">${t('Spirit')}</option>
            <option value="work">${t('Work')}</option>
          </select>
          <label for="nq-when" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('When')}</label>
          <select id="nq-when" class="fld" value="${v.nqWhen}" onChange="${v.onNqWhen}" style="height:46px;width:108px;flex-grow:0;">
            <option value="today">${t('Today')}</option>
            <option value="week">${t('This week')}</option>
            <option value="later">${t('Later')}</option>
          </select>
          <button class="tap" onClick="${v.addQuest}" style="height:46px;width:104px;border-radius:9px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;gap:6px;font-size:12.5px;font-weight:700;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
            ${t('Add')}
          </button>
        </div>

        <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">
          <div style="width:236px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:${v.g1.c};"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('TODAY')}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.g1.count}</span>
            </div>
            <div class="scroll" style="flex-grow:1;margin-top:8px;display:flex;flex-direction:column;gap:5px;padding-right:3px;">
              ${(v.g1.items || []).map((q) => html`
              <button class="tap" onClick="${q.toggle}" style="display:flex;align-items:center;gap:8px;min-height:46px;padding:5px 9px;border-radius:10px;background:${q.bg};border:1px solid ${q.bd};text-align:left;flex-shrink:0;">
                <span style="flex-shrink:0;width:21px;height:21px;border-radius:7px;background:${q.ckBg};border:1.5px solid ${q.ckBd};display:flex;align-items:center;justify-content:center;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:${q.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                </span>
                <span style="flex-grow:1;min-width:0;">
                  <span style="display:block;font-size:11px;font-weight:600;line-height:1.25;color:${q.fg};text-decoration:${q.dec};">${q.title}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.1em;color:${q.ci};margin-top:2px;">${q.code}</span>
                </span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:${q.ci};background:${q.cs};padding:3px 5px;border-radius:5px;flex-shrink:0;">+${q.xp}</span>
              </button>
              `)}
              <div style="display:${v.g1.emptyShow};padding:14px 8px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Nothing here yet.')}<br />${t('Add a quest above.')}</div>
            </div>
          </div>

          <div style="width:236px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:${v.g2.c};"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('THIS WEEK')}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.g2.count}</span>
            </div>
            <div class="scroll" style="flex-grow:1;margin-top:8px;display:flex;flex-direction:column;gap:5px;padding-right:3px;">
              ${(v.g2.items || []).map((q) => html`
              <button class="tap" onClick="${q.toggle}" style="display:flex;align-items:center;gap:8px;min-height:46px;padding:5px 9px;border-radius:10px;background:${q.bg};border:1px solid ${q.bd};text-align:left;flex-shrink:0;">
                <span style="flex-shrink:0;width:21px;height:21px;border-radius:7px;background:${q.ckBg};border:1.5px solid ${q.ckBd};display:flex;align-items:center;justify-content:center;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:${q.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                </span>
                <span style="flex-grow:1;min-width:0;">
                  <span style="display:block;font-size:11px;font-weight:600;line-height:1.25;color:${q.fg};text-decoration:${q.dec};">${q.title}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.1em;color:${q.ci};margin-top:2px;">${q.code}</span>
                </span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:${q.ci};background:${q.cs};padding:3px 5px;border-radius:5px;flex-shrink:0;">+${q.xp}</span>
              </button>
              `)}
              <div style="display:${v.g2.emptyShow};padding:14px 8px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Nothing scheduled.')}<br />${t('Add a quest above.')}</div>
            </div>
          </div>

          <div style="width:236px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:${v.g3.c};"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('LATER')}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.g3.count}</span>
            </div>
            <div class="scroll" style="flex-grow:1;margin-top:8px;display:flex;flex-direction:column;gap:5px;padding-right:3px;">
              ${(v.g3.items || []).map((q) => html`
              <button class="tap" onClick="${q.toggle}" style="display:flex;align-items:center;gap:8px;min-height:46px;padding:5px 9px;border-radius:10px;background:${q.bg};border:1px solid ${q.bd};text-align:left;flex-shrink:0;">
                <span style="flex-shrink:0;width:21px;height:21px;border-radius:7px;background:${q.ckBg};border:1.5px solid ${q.ckBd};display:flex;align-items:center;justify-content:center;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:${q.ck};"><path d="M5 12.5l4.2 4.2L19 7"></path></svg>
                </span>
                <span style="flex-grow:1;min-width:0;">
                  <span style="display:block;font-size:11px;font-weight:600;line-height:1.25;color:${q.fg};text-decoration:${q.dec};">${q.title}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.1em;color:${q.ci};margin-top:2px;">${q.code}</span>
                </span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;color:${q.ci};background:${q.cs};padding:3px 5px;border-radius:5px;flex-shrink:0;">+${q.xp}</span>
              </button>
              `)}
              <div style="display:${v.g3.emptyShow};padding:14px 8px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Nothing parked.')}<br />${t('Add a quest above.')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ` : null}

    <!-- ---------- TRACKERS ---------- -->
    ${v.isTrack ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Trackers')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${v.trackKicker}</div>
        </div>
      </header>

      <div style="display:flex;flex-direction:column;gap:10px;flex-grow:1;min-height:0;">
        <div style="display:flex;gap:6px;height:38px;flex-shrink:0;">
          ${(v.tabs || []).map((tb) => html`
          <button class="tap" onClick="${tb.pick}" style="flex-grow:1;flex-basis:0;height:38px;border-radius:10px;background:${tb.bg};border:1px solid ${tb.bd};color:${tb.fg};display:flex;align-items:center;justify-content:center;gap:6px;font-size:11.5px;font-weight:700;">
            <span style="width:5px;height:5px;border-radius:2px;background:${tb.dot};"></span>
            ${tb.label}
          </button>
          `)}
        </div>

        <div style="flex-grow:1;min-height:0;display:flex;gap:10px;">

          ${v.tabWorkouts ? html`
          <div style="width:240px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('LOG AN EXERCISE')}</div>
            <label for="w-name" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:10px 0 4px;">${t('EXERCISE')}</label>
            <input id="w-name" class="fld" type="text" placeholder=${t('Bench press')} value="${v.wName}" onInput="${v.onWName}" style="height:44px;" />
            <label for="w-min" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:9px 0 4px;">${t('DURATION · MIN')}</label>
            <input id="w-min" class="fld" type="number" placeholder="45" value="${v.wMin}" onInput="${v.onWMin}" style="height:44px;" />
            <div style="flex-grow:1;"></div>
            <button class="tap" onClick="${v.addWorkout}" style="height:44px;border-radius:11px;background:#FCEDEB;border:1.5px solid #F2BDB7;color:#C1372C;font-size:12.5px;font-weight:700;">${t('Log workout · +{xp} XP', { xp: v.rateWorkout })}</button>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('HISTORY')}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.workoutCount} ${t('SESSIONS ·')} ${v.workoutMins} ${t('MIN')}</span>
            </div>
            <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:5px;padding-right:4px;">
              ${(v.workouts || []).map((w) => html`
              <div style="display:flex;align-items:center;gap:10px;min-height:44px;padding:0 11px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
                <span style="width:26px;height:26px;border-radius:8px;background:#FCEDEB;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C1372C" stroke-width="1.9" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"></path></svg>
                </span>
                <span style="flex-grow:1;font-size:11.5px;font-weight:600;">${w.name}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#4E5A6C;">${w.min} ${t('MIN')}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;width:52px;text-align:right;">${w.date}</span>
              </div>
              `)}
            </div>
          </div>
          ` : null}

          ${v.tabBooks ? html`
          <div style="width:468px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('CURRENTLY READING')}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.readingCount} ${t('ON THE SHELF')}</span>
            </div>
            <div class="scroll" style="flex-grow:1;min-height:0;margin-top:9px;display:flex;gap:9px;padding-bottom:3px;">
              ${(v.reading || []).map((b) => html`
              <div style="width:214px;flex-shrink:0;border-radius:12px;background:#F8FAFD;border:1px solid #E7EDF5;padding:11px;display:flex;flex-direction:column;">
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
                <div style="position:relative;height:7px;border-radius:4px;background:#E7EDF5;overflow:hidden;margin-top:9px;">
                  <div style="position:absolute;top:0;bottom:0;left:0;width:${b.pct}%;background:#0F9488;"></div>
                  <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 8px,#F8FAFD 8px 10px);"></div>
                </div>
                <div style="display:flex;justify-content:space-between;margin-top:5px;font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">
                  <span>${ltr(b.page + ' / ' + b.pages)}</span><span style="color:#0B7268;font-weight:600;">${b.pct}%</span>
                </div>
                <button class="tap" onClick="${b.act}" style="height:44px;border-radius:10px;background:${b.btnBg};border:1.5px solid ${b.btnBd};color:${b.btnFg};font-size:11.5px;font-weight:700;margin-top:9px;">${b.btnLabel}</button>
              </div>
              `)}
              <div style="display:${v.readingEmpty};align-items:center;justify-content:center;width:214px;flex-shrink:0;border-radius:12px;border:1.5px dashed #D3DBE6;padding:14px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Shelf is empty.')}<br />${t('Add a book below.')}</div>
            </div>
            <div style="display:flex;gap:6px;margin-top:9px;flex-shrink:0;">
              <label for="bk-title" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Book title')}</label>
              <input id="bk-title" class="fld" type="text" placeholder=${t('Book title')} value="${v.bTitle}" onInput="${v.onBTitle}" style="height:42px;flex-grow:1;" />
              <label for="bk-author" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Author')}</label>
              <input id="bk-author" class="fld" type="text" placeholder=${t('Author')} value="${v.bAuthor}" onInput="${v.onBAuthor}" style="height:42px;width:112px;flex-grow:0;" />
              <label for="bk-pages" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Total pages')}</label>
              <input id="bk-pages" class="fld" type="number" placeholder=${t('Pages')} value="${v.bPages}" onInput="${v.onBPages}" style="height:42px;width:66px;flex-grow:0;" />
              <button class="tap" onClick="${v.addBook}" style="height:42px;width:74px;border-radius:9px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;display:flex;align-items:center;justify-content:center;gap:5px;font-size:12px;font-weight:700;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B7268" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
                ${t('Add')}
              </button>
            </div>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;flex-shrink:0;">${t('FINISHED ·')} ${v.finishedCount}</div>
            <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:5px;padding-right:4px;">
              ${(v.finished || []).map((b) => html`
              <div style="min-height:44px;padding:6px 10px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
                <div style="font-size:11.5px;font-weight:700;line-height:1.15;">${b.title}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <span style="font-size:9.5px;color:#5A6678;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.author}</span>
                  <span style="display:flex;gap:1px;flex-shrink:0;">
                    <button class="tap" onClick="${b.r1}" aria-label="${b.a1}" style="width:24px;height:28px;display:flex;align-items:center;justify-content:center;">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="${b.s1}" stroke="${b.s1}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"></path></svg>
                    </button>
                    <button class="tap" onClick="${b.r2}" aria-label="${b.a2}" style="width:24px;height:28px;display:flex;align-items:center;justify-content:center;">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="${b.s2}" stroke="${b.s2}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"></path></svg>
                    </button>
                    <button class="tap" onClick="${b.r3}" aria-label="${b.a3}" style="width:24px;height:28px;display:flex;align-items:center;justify-content:center;">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="${b.s3}" stroke="${b.s3}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"></path></svg>
                    </button>
                    <button class="tap" onClick="${b.r4}" aria-label="${b.a4}" style="width:24px;height:28px;display:flex;align-items:center;justify-content:center;">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="${b.s4}" stroke="${b.s4}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"></path></svg>
                    </button>
                    <button class="tap" onClick="${b.r5}" aria-label="${b.a5}" style="width:24px;height:28px;display:flex;align-items:center;justify-content:center;">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="${b.s5}" stroke="${b.s5}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"></path></svg>
                    </button>
                  </span>
                </div>
              </div>
              `)}
            </div>
          </div>
          ` : null}

          ${v.tabWork ? html`
          <div style="width:468px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('HOURS THIS WEEK')}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#2C48AA;">${v.weekHours} ${t('H')}</span>
            </div>
            <div style="display:flex;align-items:flex-end;gap:9px;height:96px;margin-top:11px;">
              ${(v.workBars || []).map((b) => html`
              <div style="flex-grow:1;flex-basis:0;display:flex;flex-direction:column;align-items:center;gap:5px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;">${b.v}</span>
                <span style="width:100%;height:${b.h}px;border-radius:4px 4px 2px 2px;background:${b.c};"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.06em;color:${b.lc};">${b.d}</span>
              </div>
              `)}
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <label for="j-name" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Task')}</label>
              <input id="j-name" class="fld" type="text" placeholder=${t('What did you work on?')} value="${v.jName}" onInput="${v.onJName}" style="height:44px;flex-grow:1;" />
              <label for="j-hours" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Hours')}</label>
              <input id="j-hours" class="fld" type="number" placeholder="2.5" value="${v.jHours}" onInput="${v.onJHours}" style="height:44px;width:78px;flex-grow:0;" />
              <button class="tap" onClick="${v.addWork}" style="height:44px;width:96px;border-radius:9px;background:#E9EEFB;border:1.5px solid #BDCBF0;color:#2C48AA;font-size:12px;font-weight:700;">${t('Log')}</button>
            </div>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;flex-shrink:0;">${t('SESSIONS')}</div>
            <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:5px;padding-right:4px;">
              ${(v.workLog || []).map((j) => html`
              <div style="display:flex;align-items:center;gap:8px;min-height:44px;padding:0 10px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
                <span style="flex-grow:1;min-width:0;">
                  <span style="display:block;font-size:11px;font-weight:600;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${j.name}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;margin-top:2px;">${j.date}</span>
                </span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:600;color:#2C48AA;">${j.hours}${t('H')}</span>
              </div>
              `)}
            </div>
          </div>
          ` : null}

          ${v.tabStudy ? html`
          <div style="width:240px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('FOCUS SESSION')}</div>
            <label for="s-subj" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:10px 0 4px;">${t('SUBJECT')}</label>
            <input id="s-subj" class="fld" type="text" placeholder=${t('Arabic grammar')} value="${v.sSubj}" onInput="${v.onSSubj}" style="height:44px;" />
            <label for="s-min" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:9px 0 4px;">${t('DURATION · MIN')}</label>
            <input id="s-min" class="fld" type="number" placeholder="45" value="${v.sMin}" onInput="${v.onSMin}" style="height:44px;" />
            <div style="flex-grow:1;"></div>
            <button class="tap" onClick="${v.addStudy}" style="height:44px;border-radius:11px;background:#E6F5F3;border:1.5px solid #B6E0DA;color:#0B7268;font-size:12.5px;font-weight:700;">${t('Log session · +{xp} XP', { xp: v.rateStudy })}</button>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('STUDY LOG')}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.studyMins} ${t('MIN TOTAL')}</span>
            </div>
            <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:5px;padding-right:4px;">
              ${(v.studyLog || []).map((s) => html`
              <div style="display:flex;align-items:center;gap:10px;min-height:44px;padding:0 11px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
                <span style="width:26px;height:26px;border-radius:8px;background:#E6F5F3;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B7268" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3.2 2"></path></svg>
                </span>
                <span style="flex-grow:1;font-size:11.5px;font-weight:600;">${s.name}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#4E5A6C;">${s.min} ${t('MIN')}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;width:52px;text-align:right;">${s.date}</span>
              </div>
              `)}
            </div>
          </div>
          ` : null}

          ${v.tabPrayers ? html`
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('THIS WEEK · MON TO SUN')}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.weekPrayerPct}${t('% COMPLETION')}</span>
            </div>
            <div style="display:flex;gap:6px;margin-top:9px;padding-left:74px;padding-right:46px;flex-shrink:0;">
              ${(v.weekdays || []).map((w) => html`
              <span style="flex-grow:1;flex-basis:0;text-align:center;font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.08em;color:${w.c};">${w.l}</span>
              `)}
            </div>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:5px;flex-grow:1;">
              ${(v.prayerRows || []).map((r) => html`
              <div style="display:flex;align-items:center;gap:6px;flex-grow:1;flex-basis:0;">
                <span style="width:68px;flex-shrink:0;font-size:11.5px;font-weight:700;">${r.n}</span>
                <button class="tap" onClick="${r.d0.t}" disabled=${r.d0.dis} aria-label="${r.d0.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d0.bg};border:1.5px solid ${r.d0.bd};"></button>
                <button class="tap" onClick="${r.d1.t}" disabled=${r.d1.dis} aria-label="${r.d1.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d1.bg};border:1.5px solid ${r.d1.bd};"></button>
                <button class="tap" onClick="${r.d2.t}" disabled=${r.d2.dis} aria-label="${r.d2.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d2.bg};border:1.5px solid ${r.d2.bd};"></button>
                <button class="tap" onClick="${r.d3.t}" disabled=${r.d3.dis} aria-label="${r.d3.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d3.bg};border:1.5px solid ${r.d3.bd};"></button>
                <button class="tap" onClick="${r.d4.t}" disabled=${r.d4.dis} aria-label="${r.d4.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d4.bg};border:1.5px solid ${r.d4.bd};"></button>
                <button class="tap" onClick="${r.d5.t}" disabled=${r.d5.dis} aria-label="${r.d5.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d5.bg};border:1.5px solid ${r.d5.bd};"></button>
                <button class="tap" onClick="${r.d6.t}" disabled=${r.d6.dis} aria-label="${r.d6.a}" style="flex-grow:1;flex-basis:0;height:100%;border-radius:8px;background:${r.d6.bg};border:1.5px solid ${r.d6.bd};"></button>
                <span style="width:40px;flex-shrink:0;text-align:right;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#5B3FCB;">${r.count}/7</span>
              </div>
              `)}
            </div>
          </div>
          ` : null}

          ${v.tabWeek ? html`
          <div style="width:468px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <span style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('WEEK IN REVIEW')}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.weekRange}</span>
            </div>
            <div style="display:flex;gap:6px;margin-top:10px;flex-shrink:0;">
              ${(v.weekTiles || []).map((k) => html`
              <div style="flex-grow:1;flex-basis:0;border-radius:11px;background:${k.bg};border:1px solid ${k.bd};padding:8px 9px;">
                <div style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:700;line-height:1;color:${k.fg};">${k.v}</div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:8px;font-weight:600;letter-spacing:.1em;color:${k.fg};margin-top:5px;">${k.code}</div>
                <div style="font-size:9.5px;color:#5A6678;margin-top:2px;line-height:1.1;">${k.label}</div>
              </div>
              `)}
            </div>
            <div style="display:flex;align-items:flex-end;gap:8px;flex-grow:1;min-height:0;margin-top:11px;">
              ${(v.weekBars || []).map((d) => html`
              <div style="flex-grow:1;flex-basis:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:100%;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;">${d.xp}</span>
                <span style="width:100%;height:${d.h}px;border-radius:4px 4px 2px 2px;background:${d.c};"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.06em;color:${d.lc};">${d.l}</span>
              </div>
              `)}
            </div>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <span style="width:3px;height:11px;border-radius:2px;background:#6B7686;"></span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('WEEKLY REPORT')}</span>
            </div>
            <p style="margin:9px 0 0;font-size:10.5px;line-height:1.4;color:#4B5768;">${t('One page listing everything you completed between')} ${v.weekRange}.</p>
            <div class="scroll" style="flex-grow:1;min-height:0;margin-top:8px;display:flex;flex-direction:column;gap:3px;padding-right:3px;">
              ${(v.weekContents || []).map((c) => html`
              <div style="display:flex;align-items:center;gap:7px;">
                <span style="width:5px;height:5px;border-radius:2px;background:${c.c};flex-shrink:0;"></span>
                <span style="font-size:10.5px;color:#2A3446;">${c.t}</span>
              </div>
              `)}
            </div>
            <a class="tap" href="${v.weekHref}" onClick=${v.onWeekPdf} download="${v.weekFile}" style="height:48px;flex-shrink:0;border-radius:11px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:700;text-decoration:none;margin-top:9px;box-shadow:0 2px 10px rgba(19,26,38,.14);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"></path></svg>
              ${t('Export PDF')}
            </a>
            <div style="font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.09em;color:#6B7686;margin-top:6px;text-align:center;flex-shrink:0;">${t('A4 · ONE PAGE ·')} ${v.weekFile}</div>
          </div>
          ` : null}

        </div>
      </div>
    </div>
    ` : null}
    <!-- ---------- MONEY ---------- -->
    ${v.isMoney ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Money')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${t('{n} PLANNED PAYMENTS · {total} DUE', { n: v.plannedCount, total: v.plannedTotal })}</div>
        </div>
      </header>

      <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">
        <div style="width:224px;display:flex;flex-direction:column;gap:10px;">
          ${v.naOpen ? html`
          <!-- ADDED: add-account form (compact, replaces the card column while open) -->
          <div style="border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;flex-grow:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="display:flex;align-items:center;gap:6px;"><span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span><span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('NEW ACCOUNT')}</span></span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.accountCount + 1} ${t('OF 3')}</span>
            </div>
            <label for="na-nick" style="font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:9px 0 3px;">${t('NICKNAME')}</label>
            <input id="na-nick" class="fld" type="text" maxlength="18" placeholder=${t('Everyday')} value=${v.naNick} onInput=${v.onNaNick} />
            <div style="display:flex;gap:6px;">
              <div style="flex:1 1 0;min-width:0;"><label for="na-num" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:7px 0 3px;">${t('LAST 4')}</label><input id="na-num" class="fld" type="text" inputmode="numeric" maxlength="4" placeholder="4821" value=${v.naNum} onInput=${v.onNaNum} /></div>
              <div style="flex:1 1 0;min-width:0;"><label for="na-bal" style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:.11em;color:#5A6678;margin:7px 0 3px;">${t('BALANCE · DA')}</label><input id="na-bal" class="fld" type="number" inputmode="decimal" placeholder="0" value=${v.naBal} onInput=${v.onNaBal} style="min-width:0;" /></div>
            </div>
            <div style="display:flex;gap:5px;margin-top:9px;">
              ${v.naColors.map((c) => html`<button class="tap" onClick=${c.pick} aria-label=${c.aria} style="flex:1 1 0;height:28px;border-radius:7px;background:${c.c};border:2.5px solid ${c.ring};"></button>`)}
            </div>
            <div style="flex-grow:1;"></div>
            <div style="display:flex;gap:6px;margin-top:9px;">
              <button class="tap" onClick=${v.closeAccount} style="height:38px;width:70px;border-radius:10px;border:1px solid #D5DEEA;background:#fff;font-size:12px;font-weight:600;color:#3C4658;">${t('Cancel')}</button>
              <button class="tap" onClick=${v.addAccount} style="height:38px;flex-grow:1;border-radius:10px;background:var(--ac);color:#fff;font-size:12px;font-weight:700;">${t('Add account')}</button>
            </div>
          </div>
          ` : html`
          ${(v.accounts || []).map((a) => html`
          <button class="tap" onClick="${a.pick}" aria-label="${a.aria}" style="position:relative;height:92px;border-radius:12px;background:${a.c};border:2px solid ${a.ring};padding:11px 12px;text-align:left;overflow:hidden;box-shadow:${a.shadow};">
            <span style="position:absolute;top:-24px;right:-24px;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.07);"></span>
            <span style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:13px;color:#fff;letter-spacing:.01em;">${a.nick}</span>
              <span style="width:22px;height:16px;border-radius:3px;background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.4);"></span>
            </span>
            <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;color:rgba(255,255,255,.72);margin-top:9px;">${a.num}</span>
            <span style="display:flex;align-items:baseline;gap:4px;margin-top:7px;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#fff;line-height:1;">${a.bal}</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(255,255,255,.7);">${a.state}</span>
            </span>
          </button>
          `)}
          <!-- ADDED: add-account tile -->
          ${v.canAddAccount ? html`<button class="tap" onClick=${v.openAccount} style="height:${v.noAccounts ? 92 : 44}px;flex-shrink:0;border-radius:12px;border:1.5px dashed #C9D3E0;background:rgba(255,255,255,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#3C4658;font-size:12px;font-weight:700;">
            <span style="display:flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3C4658" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>${t('Add account')}</span>
            ${v.noAccounts ? html`<span style="font-size:10px;font-weight:500;color:#6B7686;">${t('Balances, transactions, payments')}</span>` : null}
          </button>` : null}
          ${v.hasAccounts ? html`
          <div style="height:26px;display:flex;align-items:center;justify-content:space-between;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.12em;color:#4E5A6C;">${t('NET WORTH')}</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;">${v.netWorth}</span>
          </div>
          ` : null}
          `}
        </div>

        <div style="width:248px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('TRANSACTIONS')}</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#6B7686;">${v.selAcctNick}</span>
          </div>
          ${v.noAccounts ? html`<div style="padding:18px 8px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Add an account to record')}<br />${t('income and expenses.')}</div>` : html`
          <div style="display:flex;gap:6px;margin-top:9px;flex-shrink:0;">
            <button class="tap" onClick="${v.pickExpense}" style="flex-grow:1;height:32px;border-radius:9px;background:${v.expBg};border:1px solid ${v.expBd};color:${v.expFg};font-size:11.5px;font-weight:700;">${t('Expense')}</button>
            <button class="tap" onClick="${v.pickIncome}" style="flex-grow:1;height:32px;border-radius:9px;background:${v.incBg};border:1px solid ${v.incBd};color:${v.incFg};font-size:11.5px;font-weight:700;">${t('Income')}</button>
          </div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-shrink:0;">
            <label for="tx-label" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Description')}</label>
            <input id="tx-label" class="fld" type="text" placeholder=${t('Groceries')} value="${v.txLabel}" onInput="${v.onTxLabel}" style="flex-grow:1;" />
            <label for="tx-amt" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Amount')}</label>
            <input id="tx-amt" class="fld" type="number" placeholder="2500" value="${v.txAmt}" onInput="${v.onTxAmt}" style="width:78px;flex-grow:0;" />
          </div>
          <button class="tap" onClick="${v.addTxn}" style="height:40px;border-radius:10px;background:var(--ac);color:#fff;font-size:12px;font-weight:700;margin-top:8px;flex-shrink:0;">${t('Add transaction')}</button>
          <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:4px;padding-right:4px;min-height:0;">
            ${(v.txns || []).map((tb) => html`
            <div style="display:flex;align-items:center;gap:8px;min-height:38px;padding:5px 9px;border-radius:9px;background:#F8FAFD;border:1px solid #E7EDF5;">
              <span style="flex-grow:1;min-width:0;">
                <span style="display:block;font-size:11px;font-weight:600;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tb.label}</span>
                <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;margin-top:1px;">${tb.date}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:${tb.c};">${tb.amt}</span>
            </div>
            `)}
          </div>
          `}
        </div>

        <div style="width:236px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span style="width:3px;height:11px;border-radius:2px;background:#D98A12;"></span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('PLANNED PAYMENTS')}</span>
          </div>
          ${v.noAccounts ? html`<div style="padding:18px 8px;text-align:center;font-size:10.5px;color:#6B7686;line-height:1.35;">${t('Add an account to schedule')}<br />${t('payments.')}</div>` : html`
          <div style="display:flex;gap:6px;margin-top:9px;flex-shrink:0;">
            <label for="pp-name" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Payment name')}</label>
            <input id="pp-name" class="fld" type="text" placeholder=${t('Rent')} value="${v.ppName}" onInput="${v.onPpName}" style="flex-grow:1;" />
            <label for="pp-amt" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Amount')}</label>
            <input id="pp-amt" class="fld" type="number" placeholder="35000" value="${v.ppAmt}" onInput="${v.onPpAmt}" style="width:72px;flex-grow:0;" />
          </div>
          <div style="display:flex;gap:6px;margin-top:7px;flex-shrink:0;">
            <label for="pp-due" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Due date')}</label>
            <input id="pp-due" class="fld" type="date" min=${v.ppMinDate} value="${v.ppDue}" onInput="${v.onPpDue}" style="flex-grow:1;" />
            <label for="pp-acct" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">${t('Account')}</label>
            <select id="pp-acct" class="fld" value="${v.ppAcct}" onChange="${v.onPpAcct}" style="width:86px;flex-grow:0;">
              ${(v.accountOpts || []).map((o) => html`
              <option value="${o.id}">${o.nick}</option>
              `)}
            </select>
          </div>
          <button class="tap" onClick="${v.addPlanned}" style="height:40px;border-radius:10px;background:#FBF1E2;border:1.5px solid #EBCF9B;color:#96620A;font-size:12px;font-weight:700;margin-top:8px;flex-shrink:0;">${t('Schedule payment')}</button>
          <div class="scroll" style="flex-grow:1;margin-top:9px;display:flex;flex-direction:column;gap:5px;padding-right:4px;min-height:0;">
            ${(v.planned || []).map((p) => html`
            <div style="display:flex;align-items:center;gap:7px;min-height:46px;padding:5px 8px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;">
              <span style="flex-grow:1;min-width:0;">
                <span style="display:block;font-size:11px;font-weight:700;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.name}</span>
                <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;margin-top:2px;">${p.due} · ${p.acct}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#96620A;">${p.amt}</span>
              <button class="tap" onClick="${p.bell}" aria-label="${p.aria}" style="width:30px;height:30px;flex-shrink:0;border-radius:9px;background:${p.bBg};border:1px solid ${p.bBd};display:flex;align-items:center;justify-content:center;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${p.bFg}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 10-12 0c0 6-2 7-2 7h16s-2-1-2-7z"></path><path d="M10.4 20a2 2 0 003.2 0"></path></svg>
              </button>
            </div>
            `)}
          </div>
          `}
        </div>
      </div>
    </div>
    ` : null}

    <!-- ---------- SETTINGS ---------- -->
    ${v.isSet ? html`
    <div style="position:absolute;top:14px;right:14px;bottom:14px;left:16px;display:flex;flex-direction:column;gap:10px;">
      <header style="display:flex;align-items:flex-end;justify-content:space-between;min-height:30px;flex-shrink:0;">
        <div>
          <div style="font-family:Archivo,sans-serif;font-stretch:112%;font-weight:800;font-size:19px;line-height:1;letter-spacing:-.01em;">${t('Settings')}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#4E5A6C;margin-top:4px;">${t('PROFILE · THEME · XP RATES · DATA')}</div>
        </div>
      </header>

      <div style="display:flex;gap:10px;flex-grow:1;min-height:0;">
        <div style="width:236px;display:flex;flex-direction:column;gap:10px;">
          <div style="border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;flex-shrink:0;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="width:44px;height:50px;flex-shrink:0;background:${v.acs};clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;align-items:center;justify-content:center;overflow:hidden;">
                <img src="${v.avSrc}" alt="" style="width:100%;height:100%;object-fit:cover;display:${v.avShow};" />
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${v.ac}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;display:${v.avIcon};"><circle cx="12" cy="8.6" r="3.6"></circle><path d="M5.5 19.5c1.4-3.2 4-4.8 6.5-4.8s5.1 1.6 6.5 4.8"></path></svg>
              </span>
              <span style="min-width:0;">
                <span style="display:block;font-family:Archivo,sans-serif;font-stretch:110%;font-weight:800;font-size:15px;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.name}</span>
                <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.1em;color:var(--aci);margin-top:3px;">${t('LV')} ${v.level} · ${v.titleUpper}</span>
                <span style="display:block;font-size:10px;color:#5A6678;margin-top:3px;">${v.profileMeta}</span>
              </span>
            </div>
          </div>
          <div style="flex-grow:1;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="width:3px;height:11px;border-radius:2px;background:#6B7686;"></span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('DATA')}</span>
            </div>
            <p style="margin:8px 0 0;font-size:10.5px;line-height:1.35;color:#5A6678;">${t('Your log lives on this device. Export a JSON snapshot before switching phones.')}</p>
            <div style="flex-grow:1;"></div>
            <a class="tap" href="${v.exportHref}" onClick=${v.onExport} download="major-data.json" style="height:44px;border-radius:10px;background:#F2F6FB;border:1px solid #DDE4EF;color:#2A3446;display:flex;align-items:center;justify-content:center;gap:7px;font-size:12px;font-weight:700;text-decoration:none;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2A3446" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"></path></svg>
              ${t('Export')}
            </a>
            <label class="tap" style="position:relative;height:44px;border-radius:10px;background:#F2F6FB;border:1px solid #DDE4EF;color:#2A3446;display:flex;align-items:center;justify-content:center;gap:7px;font-size:12px;font-weight:700;margin-top:7px;cursor:pointer;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2A3446" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V8m0 0l-4 4m4-4l4 4M4 5h16"></path></svg>
              ${t('Import')}
              <input class="file-in" type="file" accept=".json,application/json,text/plain,application/octet-stream" onChange="${v.onImport}" />
            </label>
            <button class="tap" onClick="${v.resetAll}" style="height:44px;border-radius:10px;background:${v.resetBg};border:1.5px solid ${v.resetBd};color:${v.resetFg};font-size:12px;font-weight:700;margin-top:7px;">${v.resetLabel}</button>
          </div>
        </div>

        <div style="width:236px;display:flex;flex-direction:column;gap:10px;">
          <div style="border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;flex-shrink:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="display:flex;align-items:center;gap:6px;">
                <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('THEME ACCENT')}</span>
              </span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#5A6678;">${v.accentName} · ${v.ac}</span>
            </div>
            <div style="display:flex;gap:8px;margin-top:11px;">
              ${(v.swatches || []).map((s) => html`
              <button class="tap" onClick="${s.pick}" aria-label="${s.aria}" style="width:30px;height:30px;border-radius:10px;background:${s.c};border:2.5px solid ${s.ring};box-shadow:${s.shadow};"></button>
              `)}
            </div>
            <!-- ADDED: layout switch (not in the prototype) -->
            <div style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#5A6678;margin-top:11px;">${t('LAYOUT')}</div>
            <div style="display:flex;gap:6px;margin-top:6px;">
              ${v.layoutOpts.map((o) => html`
              <button class="tap" onClick=${o.pick} aria-pressed=${o.on ? 'true' : 'false'} style="flex-grow:1;flex-basis:0;height:32px;border-radius:9px;background:${o.bg};border:1px solid ${o.bd};color:${o.fg};display:flex;align-items:center;justify-content:center;gap:6px;font-size:11.5px;font-weight:700;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke=${o.fg} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${o.id === 'portrait' ? html`<rect x="7" y="3" width="10" height="18" rx="2"></rect>` : html`<rect x="3" y="7" width="18" height="10" rx="2"></rect>`}</svg>
                ${o.label}
              </button>`)}
            </div>
            <!-- ADDED: language switch -->
            <div style="display:flex;gap:6px;margin-top:6px;">
              ${(v.langOpts || []).map((o) => html`
              <button class="tap" onClick=${o.pick} aria-pressed=${o.on ? 'true' : 'false'} lang=${o.id} style="flex-grow:1;flex-basis:0;height:30px;border-radius:9px;background:${o.bg};border:1px solid ${o.bd};color:${o.fg};font-size:11px;font-weight:700;">${o.label}</button>`)}
            </div>
          </div>
          <div style="flex-grow:1;min-height:0;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:11px;display:flex;flex-direction:column;">
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <span style="width:3px;height:11px;border-radius:2px;background:#6B7686;"></span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:#3C4658;">${t('NOTIFICATIONS')}</span>
            </div>
            <div class="scroll" style="display:flex;flex-direction:column;gap:5px;margin-top:9px;flex-grow:1;min-height:0;padding-right:3px;">
              ${(v.notifs || []).map((n) => html`
              <button class="tap" onClick="${n.toggle}" aria-label="${n.aria}" style="display:flex;align-items:center;gap:9px;height:44px;flex-shrink:0;padding:0 10px;border-radius:10px;background:#F8FAFD;border:1px solid #E7EDF5;text-align:left;">
                <span style="flex-grow:1;min-width:0;">
                  <span style="display:block;font-size:11.5px;font-weight:600;line-height:1.1;">${n.label}</span>
                  <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:#6B7686;margin-top:2px;">${n.sub}</span>
                </span>
                <span style="width:38px;height:22px;flex-shrink:0;border-radius:11px;background:${n.track};position:relative;transition:background-color .18s ease;">
                  <span style="position:absolute;top:2.5px;left:${n.knob}px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(19,26,38,.3);transition:left .18s ease;"></span>
                </span>
              </button>
              `)}
            </div>
          </div>
        </div>

        <div style="width:236px;border-radius:14px;background:#fff;border:1px solid #DDE4EF;box-shadow:0 2px 8px rgba(19,26,38,.06);padding:12px;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span style="width:3px;height:11px;border-radius:2px;background:var(--ac);"></span>
            <!-- ADDED: the column switches between XP rates and prayer-time settings -->
            <button class="tap" onClick=${v.showRates} style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:${v.setColRates ? '#131A26' : '#8A94A4'};">${t('XP RATES')}</button>
            <span style="color:#C3CEDD;font-size:9px;">/</span>
            <button class="tap" onClick=${v.showPrayer} style="font-family:'JetBrains Mono',monospace;font-size:8.5px;font-weight:600;letter-spacing:.14em;color:${v.setColPrayer ? '#131A26' : '#8A94A4'};">${t('PRAYER TIMES')}</button>
          </div>
          ${v.setColPrayer ? html`<div class="scroll" style="flex-grow:1;min-height:0;margin-top:8px;padding-right:3px;">${PrayerSettings(v, true)}</div>` : null}
          <div style="display:${v.setColRates ? 'flex' : 'none'};flex-direction:column;gap:6px;margin-top:9px;flex-grow:1;">
            ${(v.rates || []).map((r) => html`
            <div style="display:flex;align-items:center;gap:7px;flex-grow:1;flex-basis:0;">
              <span style="flex-grow:1;min-width:0;">
                <span style="display:block;font-size:11.5px;font-weight:600;line-height:1.1;">${r.label}</span>
                <span style="display:block;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.1em;color:${r.ci};margin-top:2px;">${r.code}</span>
              </span>
              <button class="tap" onClick="${r.dec}" aria-label="${r.decAria}" style="width:30px;height:30px;border-radius:9px;background:#F2F6FB;border:1px solid #DDE4EF;display:flex;align-items:center;justify-content:center;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2A3446" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"></path></svg>
              </button>
              <span style="width:34px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;">${r.v}</span>
              <button class="tap" onClick="${r.inc}" aria-label="${r.incAria}" style="width:30px;height:30px;border-radius:9px;background:#F2F6FB;border:1px solid #DDE4EF;display:flex;align-items:center;justify-content:center;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2A3446" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
              </button>
            </div>
            `)}
          </div>
        </div>
      </div>
    </div>
    ` : null}

  </main>
  <!-- ---------- RIGHT NAV RAIL ---------- -->
  <nav style="width:86px;height:390px;flex-shrink:0;background:#fff;border-left:1px solid #DCE3EE;padding:8px;display:flex;flex-direction:column;align-items:center;box-shadow:-2px 0 10px rgba(19,26,38,.04);">
    <div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:34px;flex-shrink:0;">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l8-7 8 7M4 12l8-7 8 7"></path></svg>
      <span style="font-family:Archivo,sans-serif;font-stretch:118%;font-weight:800;font-size:10px;letter-spacing:.06em;">${t('MAJOR')}</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:1px;margin-top:6px;width:100%;">
      <button class="tap" onClick="${v.goDash}" aria-current="${v.nav.dash.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.dash.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.dash.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.dash.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.6"></rect><rect x="3" y="15" width="7" height="6" rx="1.6"></rect><rect x="14" y="3" width="7" height="6" rx="1.6"></rect><rect x="14" y="12" width="7" height="9" rx="1.6"></rect></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.dash.fg};">${t('HOME')}</span>
      </button>
      <button class="tap" onClick="${v.goCal}" aria-current="${v.nav.cal.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.cal.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.cal.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.cal.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.cal.fg};">${t('CALENDAR')}</span>
      </button>
      <button class="tap" onClick="${v.goChar}" aria-current="${v.nav.char.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.char.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.char.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.char.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6l7-3z"></path><path d="M8.8 13.2L12 9.8l3.2 3.4"></path></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.char.fg};">${t('CHARACTER')}</span>
      </button>
      <button class="tap" onClick="${v.goQuest}" aria-current="${v.nav.quest.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.quest.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.quest.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.quest.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l2 2 3-3M4 17l2 2 3-3M12 8h8M12 18h8"></path></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.quest.fg};">${t('QUESTS')}</span>
      </button>
      <button class="tap" onClick="${v.goTrack}" aria-current="${v.nav.track.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.track.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.track.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.track.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"></rect><path d="M7 14l3-3 2.5 2.5L17 9"></path></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.track.fg};">${t('TRACKERS')}</span>
      </button>
      <button class="tap" onClick="${v.goMoney}" aria-current="${v.nav.money.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.money.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.money.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.money.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"></rect><path d="M2.5 10h19M6 15h4"></path></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.money.fg};">${t('MONEY')}</span>
      </button>
      <button class="tap" onClick="${v.goSet}" aria-current="${v.nav.set.cur}" style="position:relative;width:100%;height:44px;border-radius:11px;background:${v.nav.set.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
        <span style="position:absolute;left:0;top:11px;bottom:11px;width:3px;border-radius:2px;background:${v.nav.set.bar};"></span>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="${v.nav.set.fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h9M18 7h2M4 17h4M13 17h7"></path><circle cx="15.5" cy="7" r="2.3"></circle><circle cx="10.5" cy="17" r="2.3"></circle></svg>
        <span style="font-family:'JetBrains Mono',monospace;font-size:7.5px;font-weight:600;letter-spacing:.09em;color:${v.nav.set.fg};">${t('SETTINGS')}</span>
      </button>
    </div>
  </nav>
</div>
` : null}
<!-- ================= XP TOAST ================= -->
${v.hasToast ? html`
<div class="toast" style="position:absolute;top:12px;left:379px;transform:translateX(-50%);display:flex;align-items:center;gap:9px;height:38px;padding:0 14px 0 11px;border-radius:12px;background:#131A26;box-shadow:0 6px 20px rgba(19,26,38,.28);z-index:20;">
  <span style="width:22px;height:22px;border-radius:7px;background:${v.toast.c};display:flex;align-items:center;justify-content:center;">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13l6-6 6 6M6 19l6-6 6 6"></path></svg>
  </span>
  <span style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;color:#fff;display:${v.toast.headShow};">${v.toast.head}</span>
  <span style="font-size:11.5px;font-weight:500;color:#AEBACB;">${v.toast.label}</span>
</div>
` : null}
</div>`;
}
