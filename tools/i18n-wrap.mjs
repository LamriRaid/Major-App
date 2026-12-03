// One-off: wraps visible text inside html`...` templates with ${t('...')}.
// Handles nested ${ } expressions and nested html`` templates, JS strings,
// comments and regex literals. Usage: node i18n-wrap.mjs <file>
import fs from 'node:fs';

const file = process.argv[2];
const src = fs.readFileSync(file, 'utf8');
let i = 0, out = '', wrappedText = 0, wrappedAttr = 0;

const q = (s) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const hasWords = (s) => /[A-Za-z]{2,}|^[A-Za-z]$/.test(s.trim());

function prevSignificant(str) {
  for (let k = str.length - 1; k >= 0; k--) if (!/\s/.test(str[k])) return str[k];
  return '';
}

/* JS mode. Stops after the unmatched closing brace when depth goes below 0 (if stopAtBrace). */
function js(stopAtBrace) {
  let depth = 0, buf = '';
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (c === '/' && n === '/') { const e = src.indexOf('\n', i); const end = e < 0 ? src.length : e; buf += src.slice(i, end); i = end; continue; }
    if (c === '/' && n === '*') { const e = src.indexOf('*/', i + 2) + 2; buf += src.slice(i, e); i = e; continue; }
    if (c === "'" || c === '"') {
      let j = i + 1;
      while (j < src.length && src[j] !== c) { if (src[j] === '\\') j++; j++; }
      buf += src.slice(i, j + 1); i = j + 1; continue;
    }
    if (c === '/' && '(,=:[!&|?{};+'.includes(prevSignificant(out + buf)) ) {
      // regex literal
      let j = i + 1, cls = false;
      while (j < src.length) {
        if (src[j] === '\\') { j += 2; continue; }
        if (src[j] === '[') cls = true; else if (src[j] === ']') cls = false;
        else if (src[j] === '/' && !cls) break;
        j++;
      }
      j++; while (/[a-z]/.test(src[j])) j++;
      buf += src.slice(i, j); i = j; continue;
    }
    if (c === '`') {
      const tagged = /html\s*$/.test(buf.slice(-12)) || /html\s*$/.test((out + buf).slice(-12));
      out += buf; buf = '';
      i++;
      out += '`';
      template(tagged);
      continue;
    }
    if (c === '{') depth++;
    if (c === '}') {
      if (stopAtBrace && depth === 0) { out += buf; i++; out += '}'; return; }
      depth--;
    }
    buf += c; i++;
  }
  out += buf;
}

/* Template literal. When tagged (html``), visible text is wrapped. Tag state persists across ${} chunks. */
function template(tagged) {
  const st = { inTag: false, quote: null };
  let chunk = '';
  const flush = () => { out += tagged ? transform(chunk, st) : chunk; chunk = ''; };
  while (i < src.length) {
    const c = src[i];
    if (c === '\\') { chunk += src.slice(i, i + 2); i += 2; continue; }
    if (c === '`') { flush(); out += '`'; i++; return; }
    if (c === '$' && src[i + 1] === '{') { flush(); out += '${'; i += 2; js(true); continue; }
    chunk += c; i++;
  }
  flush();
}

function transform(text, st) {
  let res = '', node = '', tag = '';
  const flushNode = () => {
    if (node && hasWords(node)) {
      const lead = node.match(/^\s*/)[0], trail = node.match(/\s*$/)[0];
      res += lead + '${t(' + q(node.trim()) + ')}' + trail; wrappedText++;
    } else res += node;
    node = '';
  };
  const flushTag = () => {
    res += tag.replace(/\b(placeholder|aria-label|title)="([^"$`]*)"/g, (m, a, v) => {
      if (!hasWords(v)) return m;
      wrappedAttr++;
      return a + '=${t(' + q(v) + ')}';
    });
    tag = '';
  };
  for (let k = 0; k < text.length; k++) {
    const c = text[k];
    if (!st.inTag) {
      if (c === '<' && /[A-Za-z\/!]/.test(text[k + 1] || '')) { flushNode(); st.inTag = true; tag = '<'; continue; }
      node += c;
    } else {
      tag += c;
      if (st.quote) { if (c === st.quote) st.quote = null; }
      else if (c === '"' || c === "'") st.quote = c;
      else if (c === '>') { st.inTag = false; flushTag(); }
    }
  }
  flushNode();
  if (st.inTag) flushTag();
  return res;
}

js(false);
fs.writeFileSync(file, out);
console.log(file, 'text wrapped:', wrappedText, 'attributes wrapped:', wrappedAttr);
