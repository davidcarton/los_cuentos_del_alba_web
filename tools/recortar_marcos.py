"""Recorta el croma magenta de los marcos generados con ChatGPT y prepara los PNG de botón.
Entrada: docs/arte-chatgpt/chatgpt-marco-boton.png (principal) y -2.png (secundario).
Salida:  src/assets/ui/boton-{principal,secundario}-{normal,hover}.png
Uso: python3 tools/recortar_marcos.py   (requiere pillow, numpy)
"""
import os
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(RAIZ, "docs", "arte-chatgpt") + os.sep
OUT = os.path.join(RAIZ, "src", "assets", "ui") + os.sep
TMP = {}


def key(name):
    im = np.asarray(Image.open(SRC + name).convert("RGB"), dtype=np.float32)
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    m = np.minimum(R, B) - G
    a = 1 - np.clip((m - 60) / (150 - 60), 0, 1)
    spill = np.clip(m, 0, None)
    Rn = R - np.minimum(spill * 0.85, np.clip(R - G, 0, None))
    Bn = B - np.minimum(spill * 0.85, np.clip(B - G, 0, None))
    out = np.stack([np.where(m > 0, np.minimum(R, Rn), R), G, np.where(m > 0, np.minimum(B, Bn), B)], -1)
    img = Image.fromarray(np.dstack([np.clip(out, 0, 255), a * 255]).astype(np.uint8), "RGBA")
    alpha = np.asarray(img.getchannel("A"))
    return img.crop(Image.fromarray((alpha > 8).astype(np.uint8) * 255).getbbox())


def despill(img):
    a = img.getchannel("A")
    er = a.filter(ImageFilter.MinFilter(41))
    band = (np.asarray(a) > 20) & (np.asarray(er) < 255 * 0.9)
    arr = np.asarray(img).astype(np.float32)
    R, G, B = arr[..., 0], arr[..., 1], arr[..., 2]
    arr[..., 2] = np.where(band, np.minimum(B, G * 0.8), B)
    arr[..., 0] = np.where(band, np.minimum(R, G * 1.35 + 25), R)
    return Image.fromarray(arr.clip(0, 255).astype(np.uint8), "RGBA")


for nombre, t in (("chatgpt-marco-boton.png", "principal"), ("chatgpt-marco-boton-2.png", "secundario")):
    img = despill(key(nombre))
    W = 1040
    H = round(img.height * W / img.width)
    small = img.convert("RGBa").resize((W, H), Image.LANCZOS).convert("RGBA")
    small.save(OUT + f"boton-{t}-normal.png", optimize=True)
    rgb = small.convert("RGB")
    al = small.getchannel("A")
    h = ImageEnhance.Brightness(rgb).enhance(1.22)
    h = ImageEnhance.Color(h).enhance(1.15)
    h = ImageEnhance.Contrast(h).enhance(1.05).convert("RGBA")
    h.putalpha(al)
    h.save(OUT + f"boton-{t}-hover.png", optimize=True)
    print("ok", t, small.size)
