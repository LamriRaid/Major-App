/* Major — weekly report as a PDF.
 *
 * Each A4 page is drawn on a canvas, so the browser lays out Arabic (letter joining,
 * right-to-left order) exactly as it does on screen, with the app's own fonts. The
 * pages are then stored in a small hand-written PDF as JPEG images. Nothing is sent
 * anywhere: the whole file is made on the device.
 *
 * report = {
 *   title, kicker, who,                      // header lines
 *   sections: [{ title, meta, color, cols: [{ w, align, mono }], rows: [[cell...]], empty }],
 *   footer                                   // last line of the report
 * }
 * cols[].w are fractions of the text width; align is 'start' or 'end' (follows the
 * reading direction, so the same report works in English, French and Arabic).
 */
import { t, isRtl } from './i18n.js';

const PT_W = 595, PT_H = 842;          // A4 in PDF points
const SCALE = 2.5;                      // canvas pixels per point (about 180 dpi)
const M = 52;                           // page margin, points
const INK = '#131A26', MUTED = '#5A6678', RULE = '#DCE3EE';
const DISPLAY = "Archivo, 'Noto Kufi Arabic', sans-serif";
const BODY = "'Hanken Grotesk', 'Noto Sans Arabic', sans-serif";
const MONO = "'JetBrains Mono', 'Noto Sans Arabic', monospace";

async function fontsReady() {
  if (!document.fonts || !document.fonts.load) return;
  const sample = 'Major مجلة 0123';
  try {
    await Promise.all([
      document.fonts.load('800 26px Archivo', sample), document.fonts.load('700 12px Archivo', sample),
      document.fonts.load('400 10px "Hanken Grotesk"', sample), document.fonts.load('600 10px "Hanken Grotesk"', sample),
      document.fonts.load('500 9px "JetBrains Mono"', sample)
    ]);
  } catch (e) { /* draw with whatever is available */ }
}

function fit(ctx, text, max) {
  text = String(text);
  if (ctx.measureText(text).width <= max) return text;
  const ell = '…';
  let lo = 0, hi = text.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(text.slice(0, mid) + ell).width <= max) lo = mid; else hi = mid - 1;
  }
  return text.slice(0, lo).trimEnd() + ell;
}

/* Lays the report out on as many pages as it needs. Returns the canvases. */
function draw(report) {
  const rtl = isRtl(), pages = [];
  let ctx = null, y = 0;
  const innerW = PT_W - 2 * M;
  /* x measured from the start edge (left in LTR, right in RTL) */
  const X = (x) => (rtl ? PT_W - M - x : M + x);

  const newPage = () => {
    const c = document.createElement('canvas');
    c.width = Math.round(PT_W * SCALE); c.height = Math.round(PT_H * SCALE);
    ctx = c.getContext('2d');
    ctx.scale(SCALE, SCALE);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, PT_W, PT_H);
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textBaseline = 'alphabetic';
    pages.push(c);
    y = M;
  };
  const room = (h) => { if (y + h > PT_H - M - 18) newPage(); };
  const text = (s, x, yy, font, color, align, max) => {
    s = String(s);
    ctx.font = font; ctx.fillStyle = color;
    /* In an Arabic report, a cell with no Arabic letters (an English title, '+25 XP')
       is still written left to right, at the same edge. */
    if (rtl && !/[\u0600-\u06FF]/.test(s)) {
      ctx.direction = 'ltr'; ctx.textAlign = (align || 'start') === 'start' ? 'right' : 'left';
    } else {
      ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = align || 'start';
    }
    ctx.fillText(max ? fit(ctx, s, max) : s, x, yy);
  };

  newPage();
  /* header */
  y += 22;
  text(report.title, X(0), y, '800 26px ' + DISPLAY, INK);
  y += 18;
  text(report.kicker, X(0), y, '500 9px ' + MONO, MUTED, 'start', innerW);
  y += 20;
  text(report.who, X(0), y, '600 11px ' + BODY, INK, 'start', innerW);
  y += 10;

  for (const sec of report.sections) {
    const rows = sec.rows.length ? sec.rows : null;
    room(28 + 16 * Math.min(2, rows ? rows.length : 1));
    y += 20;
    /* section title with a colour mark */
    ctx.fillStyle = sec.color || INK;
    ctx.fillRect(rtl ? PT_W - M - 3 : M, y - 9, 3, 11);
    text(sec.title, X(9), y, '700 11px ' + DISPLAY, INK);
    if (sec.meta) text(sec.meta, X(innerW), y, '500 9px ' + MONO, MUTED, 'end');
    y += 6;
    ctx.fillStyle = RULE; ctx.fillRect(M, y, innerW, 0.8);
    y += 4;
    if (!rows) {
      y += 13;
      text(sec.empty || '', X(0), y, '400 9.5px ' + BODY, MUTED, 'start', innerW);
      continue;
    }
    for (const r of rows) {
      room(16);
      y += 15;
      let x = 0;
      sec.cols.forEach((col, i) => {
        const w = col.w * innerW, cell = r[i] === undefined || r[i] === null ? '' : r[i];
        const font = (col.mono ? '500 8.5px ' + MONO : (col.bold ? '600 9.5px ' : '400 9.5px ') + BODY);
        const color = col.muted ? MUTED : INK;
        if (col.align === 'end') text(cell, X(x + w), y, font, color, 'end', w - 6);
        else text(cell, X(x), y, font, color, 'start', w - 6);
        x += w;
      });
      if (r.line !== false) { ctx.fillStyle = '#EEF2F7'; ctx.fillRect(M, y + 4.5, innerW, 0.5); }
    }
  }

  room(30);
  y += 30;
  text(report.footer, X(0), y, '400 8px ' + BODY, MUTED, 'start', innerW);

  /* page numbers */
  pages.forEach((c, i) => {
    const g = c.getContext('2d');
    g.direction = rtl ? 'rtl' : 'ltr';
    g.font = '500 7.5px ' + MONO; g.fillStyle = MUTED; g.textAlign = rtl ? 'left' : 'right';
    g.fillText(t('MAJOR · PAGE {n} OF {total}', { n: i + 1, total: pages.length }), X(innerW), PT_H - M + 14);
  });
  return pages;
}

/* PDF with one full-page JPEG per page. Returns a binary string (one char per byte). */
function pdfFromJpegs(jpegs) {
  const objs = [];
  const kids = [];
  const n = jpegs.length;
  /* 1 catalog, 2 pages, then per page: page, content, image */
  objs[1] = '<</Type/Catalog/Pages 2 0 R>>';
  for (let i = 0; i < n; i++) {
    const p = 3 + i * 3, c = p + 1, im = p + 2, jp = jpegs[i];
    kids.push(p + ' 0 R');
    objs[p] = '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + PT_W + ' ' + PT_H + ']/Resources<</XObject<</Im0 ' + im + ' 0 R>>>>/Contents ' + c + ' 0 R>>';
    const content = 'q ' + PT_W + ' 0 0 ' + PT_H + ' 0 0 cm /Im0 Do Q';
    objs[c] = '<</Length ' + content.length + '>>\nstream\n' + content + '\nendstream';
    objs[im] = '<</Type/XObject/Subtype/Image/Width ' + jp.w + '/Height ' + jp.h +
      '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jp.data.length + '>>\nstream\n' + jp.data + '\nendstream';
  }
  objs[2] = '<</Type/Pages/Kids[' + kids.join(' ') + ']/Count ' + n + '>>';
  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const off = [];
  for (let k = 1; k < objs.length; k++) { off[k] = pdf.length; pdf += k + ' 0 obj\n' + objs[k] + '\nendobj\n'; }
  const start = pdf.length;
  pdf += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n';
  for (let k = 1; k < objs.length; k++) pdf += String(off[k]).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<</Size ' + objs.length + '/Root 1 0 R>>\nstartxref\n' + start + '\n%%EOF';
  return pdf;
}

/* report -> PDF as a binary string */
export async function reportPdf(report) {
  await fontsReady();
  const pages = draw(report);
  const jpegs = pages.map(c => {
    const url = c.toDataURL('image/jpeg', 0.9);
    return { w: c.width, h: c.height, data: atob(url.slice(url.indexOf(',') + 1)) };
  });
  return pdfFromJpegs(jpegs);
}
