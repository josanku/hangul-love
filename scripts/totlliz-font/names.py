"""토틀리즈 글꼴 네 벌에 저작권 표시를 넣는다. 글자 모양과 폭은 건드리지 않는다.

문구는 위홈 정음글꼴 2.11판과 같다. 바탕 Tinos의 저작권 표시와 OFL 1.1은 지우지 않는다.
쓰기: python names.py <지난 판 ttf 폴더> <새 판 폴더> <새 판 번호>
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from patch import NAMES, WEB

TINOS = 'Copyright 2026 The Tinos Project Authors (https://github.com/googlefonts/tinos)'
EN = 'Copyright © 2026 Jo, SanKu. All rights reserved. Contact: @josanku'
KO = '© 2026 조산구. 모든 권리 보유. 연락처: @josanku'

src, dst, ver = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
dst.mkdir(parents=True, exist_ok=True)
for ps, web in NAMES.items():
    f = TTFont(src / f'{ps}.ttf')
    n = f['name']
    prev = n.getDebugName(5).split()[-1]
    old = n.getName(0, 3, 1, 0x409).toUnicode()
    assert old.startswith(TINOS), old
    assert 'Open Font License' in n.getDebugName(13)
    n.setName(f'{EN}\nLatin outlines: {TINOS}', 0, 3, 1, 0x409)
    n.setName(f'{KO}\n영문 바탕: {TINOS}', 0, 3, 1, 0x412)
    for r in n.names:
        if r.nameID in (3, 5):
            r.string = r.toUnicode().replace(prev, ver)
    f['head'].fontRevision = float(ver)
    f.save(dst / f'{ps}.ttf')
    f.flavor = 'woff2'
    f.save(WEB / f'{web}.woff2')
    a, b = TTFont(src / f'{ps}.ttf'), TTFont(dst / f'{ps}.ttf')
    for t in a.keys():
        if t not in ('GlyphOrder', 'name', 'head'):
            assert a.getTableData(t) == b.getTableData(t), t
    print(ps, prev, '->', ver, '글자 모양 같음')
