from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
errors = []

class Links(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page

    def handle_starttag(self, tag, attrs):
        for attr, value in attrs:
            if attr not in ('href', 'src') or not value:
                continue
            parsed = urlparse(value)
            if parsed.scheme or parsed.netloc or value.startswith('#'):
                continue
            if value.startswith('/'):
                errors.append(f'{self.page.name}: caminho absoluto {value}')
                continue
            target = self.page.parent / unquote(parsed.path)
            if not target.exists():
                errors.append(f'{self.page.name}: arquivo ausente {value}')

for page in dist.glob('*.html'):
    parser = Links(page)
    parser.feed(page.read_text())

for asset in ('models/muscular.glb', 'models/reproductive_female.glb',
              'draco/draco_decoder.wasm', 'data/male.json', 'data/female.json',
              'study.js', 'viewer.js', 'genetics.html', 'genetics.js', 'data/genetics.json',
              'biochemistry.html', 'biochemistry.js', 'data/biochemistry.json'):
    if not (dist / asset).is_file():
        errors.append('Arquivo necessário ausente: ' + asset)

if errors:
    raise SystemExit('\n'.join(errors))
print('Navegação, scripts, dados, Draco e modelos prontos para GitHub Pages.')
