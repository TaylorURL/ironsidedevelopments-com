"""Draws the concrete of the light sections and the logo pressed into it for the footer.

Run from the repo root with numpy, scipy and pillow installed: python3 scripts/press-stamp.py
Writes public/concrete/tile.webp, which repeats, and the footer's stamp cuts.
"""

from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

OUT = Path("public/concrete")
SLAB = np.array([0xD6, 0xD7, 0xD2])  # --slab in src/styles/index.css
LIGHT = np.array([-0.5, -0.62, 0.6]) / np.linalg.norm([-0.5, -0.62, 0.6])

rng = np.random.default_rng(7)
logo = np.asarray(Image.open("public/brand/logo-light.webp").convert("RGBA"))[..., 3] / 255


def noise(shape, sigma):
    field = gaussian_filter(rng.normal(size=shape), sigma, mode="wrap")
    return field / field.std()


def surface(shape, scale, pinholes=True):
    """Height of a finished slab: sand, a faint broom drag, and a few pinholes."""
    height = noise(shape, 0.8 * scale) * 0.085 + noise(shape, (1.0, 14 * scale)) * 0.04
    pits = np.clip(noise(shape, 1.5 * scale) - 3.1, 0, None)
    return height - pits * 1.6 if pinholes else height


def shade(height):
    gy, gx = np.gradient(np.pad(height, 1, mode="wrap"))
    gy, gx = gy[1:-1, 1:-1], gx[1:-1, 1:-1]
    facing = (-gx * LIGHT[0] - gy * LIGHT[1] + LIGHT[2]) / np.sqrt(gx**2 + gy**2 + 1)
    return facing / LIGHT[2]


def tile(size=384):
    """Near-white, multiplied over a section's own color in CSS, so that color can change.

    No pinholes: a mark the eye can find would show the repeat.
    """
    value = 0.965 + (shade(surface((size, size), 1, pinholes=False)) - 1) * 0.2
    save(np.clip(value, 0, 1)[..., None].repeat(3, 2) * 255, "tile", 45)


def stamp(width, height, logo_width):
    scale = logo_width / logo.shape[1]
    # Enlarged, softened and cut again, which rounds the pixels of the small original into clean edges.
    mark = gaussian_filter(np.clip(zoom(logo, scale, order=3), 0, 1), scale * 0.55)
    mark = np.clip((mark - 0.5) * 2.2 * scale + 0.5, 0, 1)
    top, left = (height - mark.shape[0]) // 2, (width - mark.shape[1]) // 2
    pressed = np.zeros((height, width))
    pressed[top : top + mark.shape[0], left : left + mark.shape[1]] = mark

    k = logo_width / 2000
    soft = gaussian_filter(pressed, 3.0 * k)
    lip = np.clip(gaussian_filter(pressed, 10 * k) - soft, 0, None)
    facing = shade(surface(pressed.shape, max(k, 0.7)) - soft * 9 * k + lip * 6 * k)
    drop = int(10 * k)
    shifted = np.roll(np.roll(pressed, drop, 0), int(drop * 0.8), 1)
    cast = gaussian_filter(pressed * (1 - shifted), 2.6 * k)
    value = 0.965 + np.clip((facing - 1) * 0.42, -0.6, 0.16)
    value *= (1 - 0.45 * cast) * (1 - 0.13 * soft) * (1 + 0.009 * noise(pressed.shape, 90 * k))
    save(np.clip(value[..., None] * SLAB, 0, 255), f"stamp-{width}", 50)


def save(pixels, name, quality):
    path = OUT / f"{name}.webp"
    Image.fromarray(pixels.astype("uint8")).save(path, quality=quality, method=6)
    print(path, path.stat().st_size // 1024, "KB")


OUT.mkdir(exist_ok=True)
tile()
stamp(2400, 800, 2190)
stamp(1440, 480, 1314)
stamp(900, 380, 816)
