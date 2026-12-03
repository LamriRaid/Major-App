# Builds www/i18n-fr.js and www/i18n-ar.js from tools/i18n_table.txt
import json, re, sys
rows = []
for n, line in enumerate(open('tools/i18n_table.txt', encoding='utf8').read().split('\n'), 1):
    if not line.strip() or line.startswith('#'): continue
    parts = line.split('|')
    if len(parts) != 3: sys.exit(f'line {n}: expected 3 columns: {line}')
    rows.append(parts)
keys = [r[0] for r in rows]
dup = {k for k in keys if keys.count(k) > 1}
if dup: sys.exit(f'duplicate keys: {dup}')
for k, fr, ar in rows:
    ph = lambda s: sorted(re.findall(r'\{\w+\}', s))
    if not (ph(k) == ph(fr) == ph(ar)): sys.exit(f'placeholder mismatch: {k}')
for i, name in ((1, 'fr'), (2, 'ar')):
    body = ',\n'.join('  ' + json.dumps(r[0], ensure_ascii=False) + ': ' + json.dumps(r[i], ensure_ascii=False) for r in rows)
    open(f'www/i18n-{name}.js', 'w', encoding='utf8').write(
        f'/* Generated from tools/i18n_table.txt by tools/i18n_build.py. Edit the table, not this file. */\nexport default {{\n{body}\n}};\n')
print(len(rows), 'texts')
