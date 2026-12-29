"""Pixel art for /explore/can-you-win-against-the-machine/.

    uv run --with numpy --with pillow python scripts/pixel-zeus.py
Needs resvg. Writes img/gambling/{zeus,coin,olympus,floor,clouds,column}.png.
Figures are drawn as vectors, then shrunk to real pixels with a small palette and a one pixel outline.
"""
import subprocess, tempfile
from math import cos, sin, pi
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).parent.parent / 'img/gambling'; OUT.mkdir(exist_ok=True)
TMP = Path(tempfile.mkdtemp())
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 - .47
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)


def ramp(*cols, n=6):
    c = np.array([hx(x) for x in cols]); t = np.linspace(0, len(c) - 1, n); i = np.minimum(t.astype(int), len(c) - 2)
    return c[i] + (c[i + 1] - c[i]) * (t - i)[:, None]


def noise(x, y, seed=0):
    r = np.random.default_rng(seed).random((256, 256)); x, y = np.broadcast_arrays(x, y)
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = x - xi, y - yi
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy); at = lambda a, b: r[b % 256, a % 256]
    top = at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx; low = at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx
    return top * (1 - fy) + low * fy


fbm = lambda x, y, s=0: sum(noise(x * 2 ** i, y * 2 ** i, s + i) * .5 ** (i + 1) for i in range(4)) / .9375


def render(body, w, h, k):
    """SVG at k units per pixel -> RGBA float array of w x h real pixels."""
    (TMP / 'a.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w * k}" height="{h * k}">{body}</svg>')
    subprocess.run(['resvg', str(TMP / 'a.svg'), str(TMP / 'a.png')], check=True)
    a = np.asarray(Image.open(TMP / 'a.png').convert('RGBA')).astype(float); a[..., :3] *= a[..., 3:] / 255
    o = a.reshape(h, k, w, k, 4).mean((1, 3)); o[..., :3] /= np.maximum(o[..., 3:], 1) / 255
    return o


def outline(o, ink=(26, 16, 36)):
    on = o[..., 3] > 0; p = np.pad(on, 1)
    edge = ~on & (p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:])
    o[edge] = (*ink, 255); return o


def sheet(frames, colours, name):
    """One palette for every frame, so nothing flickers between them."""
    a = np.concatenate(frames, 1); on = a[..., 3] > 115
    rgb = Image.fromarray(np.where(on[..., None], a[..., :3], a[on][0, :3]).clip(0, 255).astype(np.uint8), 'RGB')
    q = np.asarray(rgb.quantize(colours, Image.Quantize.MAXCOVERAGE, kmeans=8, dither=Image.Dither.NONE).convert('RGB'))
    out = np.dstack([q, on * 255]).astype(float); w = frames[0].shape[1]
    save(np.concatenate([outline(out[:, i:i + w].copy()) for i in range(0, out.shape[1], w)], 1), name)


def save(o, name): Image.fromarray(o.clip(0, 255).astype(np.uint8), 'RGBA').save(OUT / f'{name}.png', optimize=True)


# ---------------------------------------------------------------- Zeus, 96 x 112
def leaf(x, y, d, s=1.0, c='#5fae3c'):
    return f'<g transform="translate({x} {y}) rotate({d}) scale({s})"><path d="M0 0Q12 -15 32 0Q12 13 0 0Z" fill="{c}"/><path d="M2 0Q14 -13 30 0Z" fill="#a4d85a"/></g>'


BOLT = 'M432 6L352 172L392 176L330 322L366 326L292 520L434 278L396 272L460 142L418 138L470 6Z'


def zeus(mouth='shut', eyes='open', fork=0, lift=0):
    hair = '''<path d="M240 34C150 26 112 84 116 160C104 210 92 250 104 300C130 330 168 322 180 296L306 296C322 324 360 326 380 294C388 250 372 210 364 160C368 84 330 26 240 34Z" fill="#c9cbdc"/>
      <path d="M116 160C104 210 92 250 104 300C130 330 168 322 180 296L170 180Z" fill="#a3a6c2"/><path d="M364 160C372 210 388 250 380 294C360 326 322 324 306 296L316 180Z" fill="#a3a6c2"/>
      <path d="M126 200Q112 250 124 296M150 210Q136 260 148 306M354 200Q368 250 356 296M332 210Q344 260 334 304" stroke="#e9ebf5" stroke-width="8" fill="none"/>
      <path d="M138 206Q124 256 136 304M344 206Q356 256 346 302" stroke="#7a7da0" stroke-width="6" fill="none"/>
      <path d="M150 90Q190 40 240 44Q296 40 330 92L320 70Q280 30 240 32Q180 28 150 90Z" fill="#f4f5fb"/>'''
    body = '''<path d="M186 300h110v70h-110Z" fill="#b06a3e"/><path d="M40 560C36 450 60 390 120 366C160 352 188 356 200 340L282 340C296 356 330 352 368 368C424 392 446 450 446 560Z" fill="#dd955c"/>
      <path d="M40 560C36 450 60 390 120 366L150 360C110 400 92 470 96 560Z" fill="#b56c40"/><path d="M160 376Q200 396 236 392Q280 396 320 372" stroke="#f3b87c" stroke-width="10" fill="none"/>
      <path d="M122 470Q170 500 226 480M240 400V470" stroke="#a65f38" stroke-width="7" fill="none"/>
      <path d="M302 352C350 356 420 380 440 440L450 560H120C170 530 260 460 302 352Z" fill="#f3efe4"/><path d="M302 352C260 460 170 530 120 560H156C220 520 300 450 334 356Z" fill="#7d4bb0"/><path d="M312 354C276 452 190 526 140 560H147C204 524 288 450 322 355Z" fill="#e9b93c"/>
      <path d="M380 380C370 450 330 520 290 560M420 410C416 470 390 520 366 560M346 366C330 450 270 520 226 560" stroke="#bdb5c6" stroke-width="9" fill="none"/>
      <path d="M366 366l30-4 22 26-24 22-28-14Z" fill="#e9b93c"/><path d="M372 370l20-2 10 12-20 8Z" fill="#fff0a0"/>'''
    face = '''<path d="M162 120C162 84 200 74 240 74C282 74 318 84 318 120L320 190C318 240 288 262 240 262C192 262 162 240 160 190Z" fill="#e0985f"/><path d="M162 120L160 190C162 232 182 252 206 258C184 220 186 150 196 88C176 92 162 100 162 120Z" fill="#b87043"/>
      <path d="M200 112h80M206 126h66" stroke="#c07a4a" stroke-width="5"/><path d="M232 146L226 204Q240 216 256 204L250 146Z" fill="#f0b47c"/><path d="M222 200Q240 218 260 200L262 210Q240 222 220 210Z" fill="#a25a36"/><path d="M290 176q18 6 18 24l-18 4Z" fill="#eda972"/>'''
    glow = eyes == 'glow'
    if eyes == 'shut': look = '<path d="M180 172h38M264 172h38" stroke="#5e3020" stroke-width="7"/>'
    else:
        w, p = ('#fdffff', '') if glow else ('#fff8ea', '<path d="M196 162h11v17h-11ZM274 162h11v17h-11Z" fill="#2558a8"/>')
        look = f'<path d="M176 162h44v18h-40ZM262 162h44l-4 18h-40Z" fill="{w}"/>{p}'
        if glow: look = '<path d="M166 154h62v34h-62ZM254 154h62v34h-62Z" fill="#7fd4ff"/>' + look
    brow = '<path d="M164 134L224 152V166L166 150ZM318 134L256 152V166L316 150Z" fill="#eceef8"/><path d="M166 150L224 166V171L166 156ZM316 150L256 166V171L316 156Z" fill="#6e3c2a"/>'
    hole = {'shut': '<path d="M218 246h46v7h-46Z" fill="#6e2f2c"/>', 'talk': '<path d="M212 240h58q0 34-29 34t-29-34Z" fill="#55191f"/><path d="M220 240h42v9h-42Z" fill="#fff6e4"/>',
            'grin': '<path d="M202 236h78q-6 34-39 34t-39-34Z" fill="#55191f"/><path d="M208 238h66l-6 13h-54Z" fill="#fff6e4"/>'}[mouth]
    drop = {'shut': 0, 'talk': 8, 'grin': 5}[mouth]
    beard = f'''<path d="M158 196C164 226 190 226 204 224L280 224C296 226 318 222 322 196C336 260 326 {330 + drop} 294 {366 + drop}C274 {392 + drop} 254 {398 + drop} 242 {416 + drop}C228 {396 + drop} 206 {392 + drop} 188 {366 + drop}C154 {330 + drop} 146 260 158 196Z" fill="#dfe1ee"/>
      <path d="M158 196C146 260 154 {330 + drop} 188 {366 + drop}C206 {392 + drop} 228 {396 + drop} 242 {416 + drop}C222 360 176 320 180 226C168 222 160 212 158 196Z" fill="#a9acc8"/>
      <path d="M200 284Q196 330 222 366M240 290Q234 340 244 {396 + drop}M280 284Q288 326 264 366M304 250Q312 300 292 346" stroke="#8a8db0" stroke-width="7" fill="none"/><path d="M218 288Q216 326 234 356M260 288Q266 326 254 360M292 262Q298 300 284 330" stroke="#ffffff" stroke-width="8" fill="none"/>'''
    tache = f'<path d="M240 218C216 208 196 224 182 246C200 252 222 248 240 236C260 248 282 252 300 246C286 224 264 208 240 218Z" fill="#ffffff"/><path d="M182 246C200 252 222 248 240 236V243C222 256 198 260 182 246ZM300 246C282 252 260 248 240 236V243C258 256 284 260 300 246Z" fill="#8a8db0"/>'
    wreath = '<path d="M140 124Q156 72 240 66Q324 72 342 124" stroke="#2f6b34" stroke-width="12" fill="none"/>' + ''.join(
        leaf(240 + s * x, y, d if s > 0 else 180 - d, z, c) for s in (-1, 1) for x, y, d, z, c in [(96, 122, -62, 1.15, '#3f8a38'), (84, 104, -84, 1.1, '#5fae3c'), (72, 92, -36, 1.2, '#3f8a38'), (52, 80, -64, 1.1, '#5fae3c'), (38, 74, -18, 1.15, '#3f8a38'), (14, 70, -48, 1.0, '#5fae3c')]) + '<circle cx="240" cy="66" r="11" fill="#e9b93c"/><circle cx="237" cy="63" r="5" fill="#fff0a0"/>'
    forks = ['<path d="M356 190L322 214L334 222L300 250M424 262L456 288L446 298L470 326" stroke="#8fe0ff" stroke-width="6" fill="none"/>', '<path d="M396 100L368 104L372 84L340 76M352 360L384 384L372 396L402 424M440 160L466 176L460 190L476 204" stroke="#8fe0ff" stroke-width="6" fill="none"/>'][fork]
    bolt = f'<path d="{BOLT}" fill="#59b8f4" stroke="#59b8f4" stroke-width="{22 if fork else 16}" stroke-linejoin="round"/><path d="{BOLT}" fill="#ffe066"/><path d="M440 14L372 164L408 170L346 314L380 318L330 450L418 284L382 280L444 148L404 146L456 14Z" fill="#fffbe0"/>{forks}'
    arm = '''<path d="M444 560C462 500 452 440 424 404L352 398C346 420 366 440 380 452C392 480 392 520 384 560Z" fill="#dd955c"/><path d="M444 560C462 500 452 440 424 404L408 402C424 450 424 510 414 560Z" fill="#b56c40"/>
      <path d="M390 466l58-8 2 22-56 8Z" fill="#e9b93c"/><path d="M392 468l30-4v8l-28 4Z" fill="#fff0a0"/>
      <path d="M340 346h82q14 4 12 24l-6 40h-80q-16-4-16-26Z" fill="#e8a469"/><path d="M340 362h62M340 378h62M344 394h56" stroke="#a65f38" stroke-width="6"/><path d="M340 348h60v8h-60Z" fill="#ffcf98"/>'''
    return render(f'<g transform="translate(0 {lift * 5})">{hair}{body}{face}{look}{brow}{beard}{hole}{tache}{wreath}{bolt}{arm}</g>', 96, 112, 5)


# idle x2 (the bolt crackles), blink, talk, grin, wrath x2, wrath talking: keep in step with POSE in the page script
sheet([zeus(), zeus(fork=1), zeus(eyes='shut'), zeus('talk'), zeus('grin', fork=1), zeus(eyes='glow'), zeus(eyes='glow', fork=1), zeus('talk', 'glow')], 40, 'zeus')

# ---------------------------------------------------------------- coin, 64 x 64: head, tail
RIM = '''<circle cx="256" cy="256" r="244" fill="#b8741c"/><circle cx="256" cy="256" r="236" fill="#f2b530"/><path d="M89 423A236 236 0 0 1 423 89L400 112A204 204 0 0 0 112 400Z" fill="#ffe27a"/><circle cx="256" cy="256" r="204" fill="#a8641a"/><circle cx="260" cy="260" r="196" fill="#e39d26"/>''' + ''.join(
    f'<circle cx="{256 + 178 * cos(i * pi / 14):.0f}" cy="{256 + 178 * sin(i * pi / 14):.0f}" r="7" fill="#ffd65c"/>' for i in range(28))
HEAD = '''<g transform="translate(-6 6)"><path d="M118 214C118 128 186 82 262 90C312 96 340 126 344 172L342 192L374 240L346 250L344 262C356 300 350 356 316 400C300 420 282 428 262 432C214 424 150 410 146 380C160 360 158 340 150 318C126 290 118 254 118 214Z" fill="#8a4e14" transform="translate(9 9)"/>
  <path d="M118 214C118 128 186 82 262 90C312 96 340 126 344 172L342 192L374 240L346 250L344 262C300 300 250 300 220 260L200 380L146 380C160 360 158 340 150 318C126 290 118 254 118 214Z" fill="#ffd65c"/>
  <path d="M240 208C228 250 214 280 196 304C196 350 214 400 262 432C300 420 346 380 352 320C354 296 350 276 344 262L300 258C276 256 256 238 240 208Z" fill="#b8741c"/><path d="M252 250C240 300 246 370 270 418M288 270C280 320 290 360 304 392M322 276Q328 316 326 350" stroke="#ffe27a" stroke-width="13" fill="none"/>
  <path d="M296 254Q326 238 350 254Q340 274 300 274Z" fill="#fff0a8"/>
  <path d="M118 214C116 262 128 300 150 318C158 340 160 360 146 380L196 384C210 340 214 290 206 236L214 200Z" fill="#c9861f"/><path d="M140 232Q146 290 178 320Q182 350 174 374M172 226Q178 280 198 306" stroke="#ffe27a" stroke-width="12" fill="none"/>
  <path d="M300 176h26v20h-26Z" fill="#6a3a0e"/><path d="M284 152l58 8v12l-58-6Z" fill="#8a4e14"/><path d="M118 212Q220 206 338 140" stroke="#8a4e14" stroke-width="13" fill="none"/>
  <path d="M130 206l22-46 26 40ZM176 200l20-48 30 38ZM222 186l16-46 34 32ZM268 168l10-42 34 24Z" fill="#fff0a8"/><path d="M152 160l26 40h-20ZM196 152l30 38-20 4ZM238 140l34 32-18 6ZM278 126l34 24-16 8Z" fill="#a8641a"/></g>'''
TAIL = '''<path d="M308 84L160 284H236L196 436L364 220H282L340 84Z" fill="#8a4e14" transform="translate(8 8)"/><path d="M308 84L160 284H236L196 436L364 220H282L340 84Z" fill="#fff0a8"/><path d="M340 84L282 220H364L196 436L320 240H252L318 84Z" fill="#ffc83a"/>''' + ''.join(
    f'<path d="M{256 + s * 60} 404Q{256 + s * 150} 360 {256 + s * 148} 226" stroke="#8a4e14" stroke-width="9" fill="none"/>' + ''.join(f'<ellipse cx="{256 + s * x}" cy="{y}" rx="21" ry="9" transform="rotate({s * d} {256 + s * x} {y})" fill="{c}"/>' for x, y, d, c in [(92, 396, -10, '#ffe27a'), (120, 366, -40, '#a8641a'), (104, 350, -70, '#ffe27a'), (146, 320, -60, '#ffe27a'), (120, 296, -80, '#a8641a'), (152, 262, -80, '#ffe27a')]) for s in (-1, 1))
sheet([render(RIM + HEAD, 64, 64, 8), render(RIM + TAIL, 64, 64, 8)], 14, 'coin')


# ---------------------------------------------------------------- places
class Canvas:
    def __init__(self, w, h): self.o = np.zeros((h, w, 4)); self.Y, self.X = np.mgrid[0:h, 0:w]; self.B = np.tile(BAYER, (h // 4 + 1, w // 4 + 1))[:h, :w]

    def paint(self, mask, tone, cols, dither=.8):
        i = np.clip(np.round(np.broadcast_to(tone, mask.shape) * (len(cols) - 1) + self.B * dither), 0, len(cols) - 1).astype(int)
        self.o[mask] = np.dstack([cols[i], np.full(mask.shape, 255.)])[mask]

    def rect(self, x, y, w, h, c): self.o[max(0, y):y + h, max(0, x):x + w] = (*(hx(c) if isinstance(c, str) else c), 255)


# mountains: Olympus stands in the middle so that phones see it too
c = Canvas(960, 170); X, Y = c.X, c.Y; x1 = np.arange(960)
for seed, base, amp, wide, cols in [(3, 62, 80, 60, ('#5a6fae', '#7d92c8', '#a9b9de')), (9, 34, 66, 44, ('#3f4f8e', '#5a70ac', '#8498c8'))]:
    top = 170 - base - (fbm(x1 / wide, np.zeros(960), seed) - .3) * amp
    c.paint(Y >= top, .75 - (Y - top) / 110 + (fbm(X / 9 + Y / 14, Y / 9, seed + 1) - .5) * .8, ramp(*cols, n=5))
q = np.abs(x1 - 520) / 210.; top = 170 - 172 * np.clip(1 - q, 0, 1) ** 1.35 - (fbm(x1 / 9, np.zeros(960), 21) - .5) * 16 * np.clip(1 - q, 0, 1); top = np.where(np.abs(x1 - 520) < 34, 34, top)
m = (Y >= top) & (q < 1); side = (520 - X) / 150 + (fbm(X / 11 + Y / 8, Y / 13, 31) - .5) * 1.5
c.paint(m, .5 + side * .42, ramp('#2f3a70', '#4e5f9c', '#8a96c0', '#d8c8d0'))
snow = m & (Y < 78 + (fbm(X / 6, Y / 30, 41) - .5) * 60); c.paint(snow, .55 + side * .5, ramp('#8a9ad0', '#c8d4f0', '#ffffff', n=4))
# the temple on top
for i, w in enumerate((68, 62)): c.rect(520 - w // 2, 34 - i * 2, w, 2, ['#8d86a8', '#cfc6d8'][i])
c.rect(493, 14, 54, 18, '#4a3f6e')
for i in range(7): c.rect(494 + i * 8, 14, 4, 18, '#fff4dc'); c.rect(497 + i * 8, 14, 1, 18, '#b8a8c0')
c.rect(490, 11, 60, 3, '#fff4dc'); c.rect(490, 13, 60, 1, '#a898b8')
for i in range(9): c.rect(490 + i * 3 + 1, 10 - i, 58 - i * 6, 1, '#f0e0c8' if i % 2 else '#fff4dc')
c.rect(516, 4, 8, 4, '#e9b93c')
save(c.o, 'olympus')

# marble floor
c = Canvas(960, 72); d = c.Y / 72; X, Y = c.X, c.Y
c.paint(Y >= 0, .78 - d * .6 + (fbm(X / 22 + Y / 5, Y / 7, 5) - .5) * .7, ramp('#4a4478', '#8078a4', '#c4b8cc', '#f6ead8'))
c.o[0:2] = (*hx('#fff8e4'), 255); c.o[2] = (*hx('#5a5084'), 255)
for y in (12, 27, 47): c.o[y] = c.o[y] * [.6, .58, .72, 1]; c.o[y + 1] = np.minimum(c.o[y + 1] * [1.15, 1.12, 1.08, 1], 255)
for x0 in range(-60, 61):
    for y in range(3, 72):
        x = int(480 + x0 * (22 + y * .55));
        if 0 <= x < 960: c.o[y, x] = c.o[y, x] * [.68, .66, .8, 1]
save(c.o, 'floor')

# clouds, three cells of 96 x 32
c = Canvas(288, 32)
for i, puffs in enumerate([[(20, 22, 11), (38, 15, 14), (58, 18, 12), (74, 23, 8)], [(26, 22, 9), (44, 18, 12), (62, 22, 9)], [(14, 24, 7), (30, 18, 12), (50, 13, 12), (68, 19, 11), (84, 24, 6)]]):
    for x, y, r in puffs:
        x += i * 96; dist = np.hypot(c.X - x, (c.Y - y) * 1.1) / r + (noise(c.X / 3, c.Y / 3, 7) - .5) * .25
        m = (dist < 1) & (c.Y < 29); c.paint(m, .78 - (c.Y - y) / r * .42 - (c.X - x) / r * .14, ramp('#8d9ad2', '#c4d0f0', '#ffffff', n=4))
save(c.o, 'clouds')

# a column to frame wide screens, 44 x 220
c = Canvas(44, 220); X, Y = c.X, c.Y; shaft = (np.abs(X - 21.5) < 15) & (Y > 26) & (Y < 208)
flute = np.sin((X - 7) / 30 * pi * 6); c.paint(shaft, .72 - (X - 7) / 42 + flute * .2 + (fbm(X / 4, Y / 26, 8) - .5) * .35, ramp('#4a4478', '#8a80ac', '#d8ccd8', '#fff8e8'))
for y, h, w in [(4, 6, 44), (10, 3, 38), (208, 5, 38), (213, 7, 44)]: c.rect(22 - w // 2, y, w, h, '#d8ccd8'); c.rect(22 - w // 2, y, w, 1, '#fff8e8'); c.rect(22 - w // 2, y + h - 1, w, 1, '#6a6094'); c.rect(22 + w // 2 - 6, y, 6, h, '#8a80ac')
for s, x0 in ((1, 7), (-1, 36)):  # scrolls
    for k in range(26):
        a, r = k * .5, 6.5 - k * .22; c.rect(int(round(x0 + s * r * cos(a))), int(round(19 + r * sin(a))), 2, 2, '#fff8e8' if k % 5 else '#8a80ac')
c.rect(12, 14, 20, 12, '#b8acc4'); c.rect(12, 14, 20, 2, '#fff8e8'); c.rect(7, 25, 30, 2, '#e9b93c')
save(outline(c.o), 'column')
