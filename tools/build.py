"""Construit le catalogue JSON et son équivalent JS pour une ouverture hors ligne."""
from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
categories = ('provocation', 'seduction', 'dark', 'trash', 'doublesens')
catalogue = []
for category in categories:
    level = None
    lines = (root / 'tools' / f'{category}.txt').read_text(encoding='utf-8').splitlines()
    for line in lines:
        if not line.strip():
            continue
        if line.startswith('['):
            level = line.strip('[]').lower()
        else:
            assert level in ('soft', 'spicy', 'savage')
            catalogue.append({'id': f'{category}-{sum(p["category"] == category for p in catalogue)+1:03d}',
                              'category': category, 'intensity': level, 'text': line.strip()})
    assert sum(p['category'] == category for p in catalogue) == 100
assert len(catalogue) == len({p['text'] for p in catalogue}) == 500
data = json.dumps(catalogue, ensure_ascii=False, indent=2)
(root/'phrases.json').write_text(data + '\n', encoding='utf-8')
(root/'assets'/'phrases.js').write_text('window.REAP_PHRASES = ' + data + ';\n', encoding='utf-8')
print(f'{len(catalogue)} phrases uniques générées.')
