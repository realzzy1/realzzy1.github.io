"""Update the version of each changed photo or illustration before publishing."""
import hashlib
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
MEDIA = re.compile(r'(?<![\w./-])([\w.-]+\.(?:jpg|png|webp|svg))\?v=([a-f0-9]{12})(?!\w)')
checksums = {}

def refresh(match):
    filename = match[1]
    if filename not in checksums:
        checksums[filename] = hashlib.sha256((ROOT / filename).read_bytes()).hexdigest()[:12]
    return filename + '?v=' + checksums[filename]

if __name__ == '__main__':
    pending = {}
    for name in ('index.html', 'style.css'):
        path = ROOT / name
        original = path.read_text(encoding='utf8')
        result = MEDIA.sub(refresh, original)
        if original != result:
            pending[path] = result
    for path, result in pending.items():
        path.write_text(result, encoding='utf8')
    print('Media checked:', len(checksums), '| Updated:', ', '.join(p.name for p in pending) or 'none')
