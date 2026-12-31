"""Draws the concrete grain of the light sections.

Run from the repo root with numpy, scipy and pillow installed: python3 scripts/ConcreteDrawingService.py
Writes public/concrete/tile.webp, which repeats.
"""

from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

OUT = Path("public/concrete")
LIGHT = np.array([-0.5, -0.62, 0.6]) / np.linalg.norm([-0.5, -0.62, 0.6])

rng = np.random.default_rng(7)


def noise(shape, sigma):
    field = gaussian_filter(rng.normal(size=shape), sigma, mode="wrap")
    return field / field.std()


def surface(shape):
    """Height of a finished slab: sand and a faint broom drag."""
    return noise(shape, 0.8) * 0.085 + noise(shape, (1.0, 14)) * 0.04


def shade(height):
    gy, gx = np.gradient(np.pad(height, 1, mode="wrap"))
    gy, gx = gy[1:-1, 1:-1], gx[1:-1, 1:-1]
    facing = (-gx * LIGHT[0] - gy * LIGHT[1] + LIGHT[2]) / np.sqrt(gx**2 + gy**2 + 1)
    return facing / LIGHT[2]


def tile(size=384):
    """Near-white, multiplied over a section's own color in CSS, so that color can change.

    No pinholes: a mark the eye can find would show the repeat.
    """
    value = 0.965 + (shade(surface((size, size))) - 1) * 0.2
    save(np.clip(value, 0, 1)[..., None].repeat(3, 2) * 255, "tile", 45)


def save(pixels, name, quality):
    path = OUT / f"{name}.webp"
    Image.fromarray(pixels.astype("uint8")).save(path, quality=quality, method=6)
    print(path, path.stat().st_size // 1024, "KB")


OUT.mkdir(exist_ok=True)
tile()
