"""페이지에 쓰인 글자로 가변 웹 글꼴을 만든다. 필요 패키지: fonttools brotli"""
import io
import tarfile
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from tempfile import gettempdir

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/fonts'
ARCHIVE = Path(gettempdir()) / 'pretendard-1.3.9.tgz'
URL = 'https://registry.npmjs.org/pretendard/-/pretendard-1.3.9.tgz'


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.chars = set(map(chr, range(32, 127)))

    def handle_data(self, data):
        self.chars.update(data)

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('alt', 'aria-label', 'title') and value:
                self.chars.update(value)


def main():
    page = Text()
    page.feed((ROOT / 'index.html').read_text())
    page.chars.update((ROOT / 'main.js').read_text())
    page.chars.update((ROOT / "explorer.js").read_text())
    if not ARCHIVE.exists():
        urllib.request.urlretrieve(URL, ARCHIVE)
    with tarfile.open(ARCHIVE) as package:
        data = package.extractfile('package/dist/web/variable/woff2/PretendardVariable.woff2').read()
        license_text = package.extractfile('package/dist/LICENSE.txt').read().decode()
        (OUT / 'OFL.txt').write_text(''.join(line.rstrip() + '\n' for line in license_text.splitlines()))
    font = TTFont(io.BytesIO(data), recalcTimestamp=False)
    options = subset.Options()
    options.hinting = False
    options.name_IDs = ['*']
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=''.join(sorted(page.chars)))
    subsetter.subset(font)
    # 원본의 Reserved Font Name을 파생 글꼴에 사용하지 않는다.
    for record in font['name'].names:
        if record.nameID in (1, 3, 4, 6, 16, 21, 25):
            record.string = record.toUnicode().replace('Pretendard', 'SeoulFolio').encode(record.getEncoding())
    font.save(OUT / 'folio.woff2')


if __name__ == '__main__':
    main()
