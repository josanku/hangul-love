"""토틀리즈 글꼴에서 낱자 모양이 바뀐 온글자만 새로 짠다.

도구(public/totlliz/tool.html)의 배치 규칙을 그대로 꺼내 쓰고, 글꼴 안의 영문 대문자를 합성한다.
쓰기: python patch.py <지난 판 ttf 폴더> <새 판 폴더> <새 판 번호> <바뀐 낱자> [지난 판을 만든 tool.html]
  마지막 값을 주면 그 도구로 지난 판이 똑같이 나오는지 먼저 확인한다.
필요: node, fonttools, brotli
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
from fontTools.ttLib import TTFont

TOOL = Path(__file__).resolve().parents[2] / 'public/totlliz/tool.html'
WEB = TOOL.parent
NAMES = {'TOTLLIZ-Regular': 'totlliz', 'TOTLLIZColor-Regular': 'totllizcolor',
         'TOTLLIZPureo-Regular': 'totllizpureo', 'TOTLLIZPureoColor-Regular': 'totllizpureocolor'}


def metrics(f):
    cm, gl = f.getBestCmap(), f['glyf']
    H = gl[cm[72]].yMax
    return {c: dict(w=(g.xMax - g.xMin) / H, h=(g.yMax - g.yMin) / H, cx=(g.xMin + g.xMax) / 2, cy=(g.yMin + g.yMax) / 2)
            for c in 'LUCZSDMABHVOQKTIEFPNWY.' for g in [gl[cm[ord(c)]]]}


def layout(tool, G):
    h = Path(tool).read_text(encoding='utf8')
    a, b = h.index('const P=(...p)'), h.index('const G1=')
    c, d = h.index('// 상자: {w,h,a'), h.index('// 반쯤 풀어쓰기: 모아쓴')
    e = h.index('function fit(n,s)')
    root = re.search(r'const root=j=>.*', h).group(0)
    js = ('const HB=0,HG=1,HR=2;let eq=false;const S={alt:{},lay:0,ex:"",ss:false};const G=' + json.dumps(G)
          + ';var pn=0;const mixF=()=>0,glyph=c=>G[c]||{w:1,h:1};\n' + h[a:b] + root + '\n' + h[c:d] + h[e:h.index('\n', e)] + '''
const out={},m=n=>[n.w,n.h,n.a.map(p=>[p.c,p.r,p.s,p.x,p.y,root(p.j)])];
const go=ch=>{const A=syl(ch);out[ch]={q:fit(A,1),A:m(A),B:m(lin(ch))}};
for(let i=0;i<11172;i++)go(String.fromCharCode(0xAC00+i));
for(const j of [...Object.keys(M),...Object.keys(X),...Object.keys(V2)])go(j);
process.stdout.write(JSON.stringify(out))''')
    return json.loads(subprocess.run(['node', '-'], input=js, stdout=subprocess.PIPE, text=True, check=True).stdout)


def place(f, G, d, lin):
    """-> (조각 목록[글자, 행렬, x, y, 색], 너비)"""
    U = f['head'].unitsPerEm
    cap = f['glyf'][f.getBestCmap()[72]].yMax
    w, h, a = d['B' if lin else 'A']
    if lin:
        sx = sy = cap; X, Y, W = .24 * cap, h * cap, w * cap + .48 * cap
    else:
        s = .84 * U; sx, sy = d['q'][0] * s, d['q'][1] * s
        W = U; X, Y = (W - w * sx) / 2, .36 * U + h * sy / 2
    out = []
    for c, r, z, x, y, col in a:
        p, q = [(1, 0), (0, -1), (-1, 0), (0, 1)][r]
        m = [[p * z * sx / cap, q * z * sy / cap], [-q * z * sx / cap, p * z * sy / cap]]
        cx, cy = G[c]['cx'], G[c]['cy']
        out.append((c, m, round(X + x * sx - (m[0][0] * cx + m[1][0] * cy)), round(Y - y * sy - (m[0][1] * cx + m[1][1] * cy)), col))
    return out, round(W)


def same(f, name, ps, W):
    g = f['glyf'][name]
    cm = f.getBestCmap()
    return f['hmtx'][name][0] == W and len(g.components) == len(ps) and all(
        k.glyphName == cm[ord(c)] and abs(k.x - x) <= 1 and abs(k.y - y) <= 1
        and all(abs(k.transform[i][j] - m[i][j]) < 1e-3 for i in (0, 1) for j in (0, 1))
        for k, (c, m, x, y, _) in zip(g.components, ps))


def main(src, dst, ver, jamo, old=None):
    Path(dst).mkdir(parents=True, exist_ok=True)
    for ps_name, web in NAMES.items():
        f = TTFont(Path(src) / f'{ps_name}.ttf')
        lin, color = 'Pureo' in ps_name, 'COLR' in f
        G, cm, gl = metrics(f), f.getBestCmap(), f['glyf']
        if old:
            L0 = layout(old, G)
            bad = [ch for ch, d in L0.items() if not same(f, cm[ord(ch)], *place(f, G, d, lin))]
            print(ps_name, '지난 판과 다른 글자', len(bad), ''.join(bad[:20]))
            assert not bad
        L = layout(TOOL, G)
        dec = {chr(0x1100 + i): c for i, c in enumerate('ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ')}
        dec |= {chr(0x11A8 + i): c for i, c in enumerate('ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ')}
        dec |= {chr(0x1161 + i): chr(0x314F + i) for i in range(21)}
        done = 0
        for ch, d in L.items():
            ps, W = place(f, G, d, lin)
            name = cm[ord(ch)]
            has = any(dec.get(x, x) in jamo for x in unicodedata.normalize('NFD', ch))
            if not has:
                assert same(f, name, ps, W), f'{ch}: 바뀌면 안 되는 글자가 바뀜'
                continue
            targets = [(name, ps)]
            if color:
                layers = [(l.name, l.colorID) for l in f['COLR'].ColorLayers[name]]
                assert {c for _, c in layers} == {p[4] for p in ps}, ch
                targets += [(n, [p for p in ps if p[4] == c]) for n, c in layers if n != name]
            for n, q in targets:
                g = gl[n]
                assert len(g.components) == len(q), ch
                for k, (c, m, x, y, _) in zip(g.components, q):
                    k.glyphName, k.transform, k.x, k.y = cm[ord(c)], m, x, y
            for n, _ in targets:
                gl[n].recalcBounds(gl)
                f['hmtx'].metrics[n] = (W, gl[n].xMin)
            done += 1
        over = [c for c in map(chr, range(0xAC00, 0xD7A4)) if gl[cm[ord(c)]].xMin < 0 or gl[cm[ord(c)]].xMax > f['hmtx'][cm[ord(c)]][0]]
        assert not over, over[:10]
        U = f['head'].unitsPerEm
        hi = max(round(.9 * U), max(gl[cm[ord(c)]].yMax for c in L))
        O = f['OS/2']
        O.sTypoAscender = f['hhea'].ascent = O.usWinAscent = hi
        prev = f['name'].getDebugName(5).split()[-1]
        for r in f['name'].names:
            if r.nameID in (3, 5):
                r.string = r.toUnicode().replace(prev, ver)
        f['head'].fontRevision = float(ver)
        f.save(Path(dst) / f'{ps_name}.ttf')
        f.flavor = 'woff2'
        f.save(WEB / f'{web}.woff2')
        print(ps_name, prev, '->', ver, '바꾼 글자', done, '칸 넘침', len(over), '높이', hi)


if __name__ == '__main__':
    main(*sys.argv[1:])
