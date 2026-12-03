"""Genera las texturas tileables (piedra y pergamino). Los botones: tools/recortar_marcos.py.
Salida: src/assets/ui/*.png|jpg  (python3 tools/gen_arte.py; requiere pillow, numpy)
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "assets", "ui")
os.makedirs(OUT, exist_ok=True)

SS = 4            # supersampling
W, H = 330, 138   # tamaño final del marco (px)
CORNER = 16       # chaflán exterior
rng = np.random.default_rng(7)


def octagon(inset, w=W, h=H, c=CORNER):
    """Octógono con chaflán, desplazado hacia dentro `inset` px (coords finales)."""
    k = c + inset * (math.sqrt(2) - 1)
    i = inset
    pts = [
        (k, i), (w - k, i), (w - i, k), (w - i, h - k),
        (w - k, h - i), (k, h - i), (i, h - k), (i, k),
    ]
    return [(x * SS, y * SS) for x, y in pts]


def mask(points, size=(W * SS, H * SS)):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(points, fill=255)
    return np.asarray(m, dtype=np.float32) / 255.0


def lerp(a, b, t):
    return a + (b - a) * t


def ramp(t, stops):
    """t: array 0..1; stops: [(pos, (r,g,b)), ...] -> array HxWx3"""
    t = np.clip(t, 0, 1)
    out = np.zeros(t.shape + (3,), dtype=np.float32)
    for (p0, c0), (p1, c1) in zip(stops[:-1], stops[1:]):
        sel = (t >= p0) & (t <= p1)
        f = ((t - p0) / (p1 - p0 + 1e-9))[sel][:, None]
        out[sel] = np.array(c0) * (1 - f) + np.array(c1) * f
    return out


def make_button(kind, state):
    hs = H * SS
    ws = W * SS
    yy, xx = np.mgrid[0:hs, 0:ws].astype(np.float32)
    canvas = np.zeros((hs, ws, 4), dtype=np.float32)

    def paint(m, rgb):
        """Pinta color `rgb` (HxWx3 o tupla) donde m (0..1)."""
        if isinstance(rgb, tuple):
            rgb = np.broadcast_to(np.array(rgb, dtype=np.float32), (hs, ws, 3))
        a = m[..., None]
        canvas[..., :3] = canvas[..., :3] * (1 - a) + rgb * a
        canvas[..., 3] = np.maximum(canvas[..., 3], m)

    hov = state == "hover"

    # 1. contorno oscuro exterior
    paint(mask(octagon(0)), (7, 5, 3))

    # 2. banda de metal dorado: degradado diagonal con brillos
    diag = (xx / ws * 0.55 + yy / hs * 0.9) / 1.45
    if hov:
        stops = [(0, (255, 236, 175)), (0.28, (232, 183, 82)), (0.5, (255, 224, 140)),
                 (0.72, (190, 138, 52)), (1, (140, 98, 34))]
    else:
        stops = [(0, (236, 200, 125)), (0.28, (196, 146, 58)), (0.5, (226, 182, 96)),
                 (0.72, (148, 104, 38)), (1, (96, 66, 24))]
    metal = ramp(diag, stops)
    metal += rng.normal(0, 4.0, (hs, ws, 1)).astype(np.float32)
    paint(mask(octagon(1.5)), metal)

    # 3. canal oscuro (da relieve a la banda)
    paint(mask(octagon(10.5)), (22, 14, 8))

    # 4. hilo dorado interior
    thread = ramp(diag, [(0, (200, 158, 76)), (1, (110, 76, 28))])
    paint(mask(octagon(13.5)), thread)
    paint(mask(octagon(15.2)), (18, 11, 7))

    # 5. interior
    inner = mask(octagon(16.4))
    t = yy / hs
    if kind == "principal":
        if hov:
            top, bot = np.array((158, 52, 40)), np.array((84, 24, 20))
        else:
            top, bot = np.array((124, 38, 31)), np.array((58, 16, 14))
        fill = (top[None, None, :] * (1 - t[..., None]) + bot[None, None, :] * t[..., None])
        # brillo suave central
        cx = (xx / ws - 0.5) * 2
        glow = np.exp(-(cx ** 2) * 2.2) * np.exp(-((t - 0.3) ** 2) * 14)
        fill = fill + glow[..., None] * (28 if hov else 14)
    else:
        if hov:
            top, bot = np.array((44, 36, 34)), np.array((24, 19, 20))
        else:
            top, bot = np.array((28, 23, 27)), np.array((13, 11, 14))
        fill = (top[None, None, :] * (1 - t[..., None]) + bot[None, None, :] * t[..., None])
    fill = fill + rng.normal(0, 2.2, (hs, ws, 1)).astype(np.float32)
    paint(inner, fill)

    # sombra interior (da profundidad bajo el hilo)
    inner_shadow = mask(octagon(16.4)) - mask(octagon(21))
    inner_shadow = np.clip(inner_shadow, 0, 1) * 0.35
    canvas[..., :3] *= (1 - inner_shadow[..., None])

    # 6. biseles en la banda: luz arriba/izquierda, sombra abajo/derecha
    img = Image.fromarray(np.zeros((hs, ws), dtype=np.uint8))
    d_hi = ImageDraw.Draw(img)
    o = octagon(2.2)
    # tramo superior-izquierdo del octógono: vértices 7,0,1 y 6,7
    d_hi.line([o[6], o[7], o[0], o[1]], fill=255, width=SS * 1)
    hi = np.asarray(img, dtype=np.float32) / 255
    img2 = Image.fromarray(np.zeros((hs, ws), dtype=np.uint8))
    d_lo = ImageDraw.Draw(img2)
    o2 = octagon(9.5)
    d_lo.line([o2[2], o2[3], o2[4], o2[5]], fill=255, width=SS * 1)
    lo = np.asarray(img2, dtype=np.float32) / 255
    band = mask(octagon(1.5)) - mask(octagon(10.5))
    hi *= np.clip(band, 0, 1)
    lo *= np.clip(band, 0, 1)
    canvas[..., :3] = canvas[..., :3] * (1 - hi[..., None] * 0.7) + np.array((255, 244, 205)) * hi[..., None] * 0.7
    canvas[..., :3] *= (1 - lo[..., None] * 0.5)

    # 7. rombos en las esquinas
    gem = (
        (255, 150, 90) if (kind == "principal" and hov) else
        (208, 74, 56) if kind == "principal" else
        (236, 208, 140) if hov else (190, 150, 80)
    )
    for (cx_, cy_, sx, sy) in [(CORNER * 0.62, CORNER * 0.62, 1, 1),
                               (W - CORNER * 0.62, CORNER * 0.62, -1, 1),
                               (CORNER * 0.62, H - CORNER * 0.62, 1, -1),
                               (W - CORNER * 0.62, H - CORNER * 0.62, -1, -1)]:
        r = 9.5

        def diamond(rr):
            return [((cx_) * SS, (cy_ - rr) * SS), ((cx_ + rr) * SS, (cy_) * SS),
                    ((cx_) * SS, (cy_ + rr) * SS), ((cx_ - rr) * SS, (cy_) * SS)]
        paint(mask(diamond(r)), (7, 5, 3))
        g = ramp((xx - (cx_ - r) * SS + yy - (cy_ - r) * SS) / (4 * r * SS), stops)
        paint(mask(diamond(r - 1.4)), g)
        paint(mask(diamond(r - 4.2)), (24, 15, 9))
        paint(mask(diamond(r - 5.4)), np.array(gem, dtype=np.float32))
        # destello puntual
        paint(mask(diamond(1.4)), (255, 250, 230))

    # 8. a imagen final, con alfa premultiplicado
    rgba = np.clip(canvas, 0, 255)
    rgba[..., 3] = np.clip(canvas[..., 3], 0, 1) * 255
    im = Image.fromarray(rgba.astype(np.uint8), "RGBA").convert("RGBa")
    im = im.resize((W, H), Image.LANCZOS).convert("RGBA")
    return im


# Los marcos de botón definitivos vienen de ChatGPT: ver tools/recortar_marcos.py


# ---------- texturas tileables (filtrado en Fourier) ----------
def fractal(n, beta, seed):
    r = np.random.default_rng(seed)
    f = np.fft.fft2(r.normal(size=(n, n)))
    ky = np.fft.fftfreq(n)[:, None]
    kx = np.fft.fftfreq(n)[None, :]
    k = np.sqrt(kx ** 2 + ky ** 2)
    k[0, 0] = 1
    f = f / (k ** (beta / 2))
    f[0, 0] = 0
    a = np.real(np.fft.ifft2(f))
    a = (a - a.mean()) / (a.std() + 1e-9)
    return a


N = 1024
# piedra: oscura, azulada-neutra, manchas cálidas muy sutiles y fisuras finas
base = fractal(N, 2.6, 1) * 0.55 + fractal(N, 1.6, 2) * 0.30 + fractal(N, 0.4, 3) * 0.15
warm = fractal(N, 3.2, 4)
v = np.clip(0.5 + base * 0.34, 0, 1)
r = 11 + v * 26 + np.clip(warm, 0, None) * 7
g = 10 + v * 22 + np.clip(warm, 0, None) * 3.5
b = 12 + v * 23 - np.clip(warm, 0, None) * 2
# fisuras: crestas finas del ruido (tileable)
crest = np.abs(fractal(N, 2.0, 9))
cracks = np.clip(1 - crest * 11, 0, 1) ** 2.2
r -= cracks * 22
g -= cracks * 20
b -= cracks * 20
stone = np.stack([r, g, b], -1)
Image.fromarray(np.clip(stone, 0, 255).astype(np.uint8)).save(
    f"{OUT}/fondo-piedra.jpg", quality=82, optimize=True, progressive=True)

# pergamino: fibras + manchas
fib = fractal(N, 1.2, 21) * 0.5 + fractal(N, 0.2, 22) * 0.5
blot = fractal(N, 3.0, 23)
vp = 0.5 + fib * 0.035 + blot * 0.022
pr = 232 * vp / 0.5 * 0.5 + 118
pg = 221 * vp / 0.5 * 0.5 + 111
pb = 191 * vp / 0.5 * 0.5 + 96
# oscurecer manchas cálidas
stain = np.clip(blot - 0.9, 0, None) * 5
pr -= stain * 1.0
pg -= stain * 1.8
pb -= stain * 3.2
parch = np.stack([pr, pg, pb], -1)
Image.fromarray(np.clip(parch, 0, 255).astype(np.uint8)).save(
    f"{OUT}/fondo-pergamino.jpg", quality=84, optimize=True, progressive=True)
print("texturas ok")
