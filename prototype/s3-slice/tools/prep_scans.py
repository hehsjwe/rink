"""Prepare the CC0 scan sets for S3 (STEP 3+ P1).

Usage: python3 tools/prep_scans.py <source dir> <out dir> [size]
  source dir: the downloaded 2K sets (see docs/STEP_3PLUS_ASSETS.md for names, URLs and checksums)
  size: per-material resolution, 2048 (High) or 1024 (Low)

Output, all with row 0 = v 0 (load with flipY = false; normals stay in the OpenGL convention):
  wall_c.png  RGBA, size wide and 2*size tall. Lower half (v 0..0.5) = hard beds (ambientCG Rock022),
              upper half (v 0.5..1) = soft beds (Poly Haven Cliff Side). RGB albedo (sRGB), A height.
  wall_n.png  RGBA  same layout. RG normal XY (OpenGL), B roughness, A ambient occlusion.
  floor_c.png / floor_n.png  size x size, Poly Haven Rocks Ground 09, same channel packing.

Colour grading works in linear light: each pixel keeps its own luminance variation and its colour deviation from the
material's mean (reduced), while the mean colour and brightness move to targets measured from KB-03/04/05.
"""
import sys, os
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
N = int(sys.argv[3]) if len(sys.argv) > 3 else 2048
os.makedirs(out, exist_ok=True)
LUM = np.array([0.2126, 0.7152, 0.0722])


def load(path, mode=None):
    im = Image.open(os.path.join(src, path))
    if im.mode in ('I;16', 'I'):
        a = np.asarray(im).astype(np.float64) / 65535.0
        im = Image.fromarray((a * 255).astype(np.uint8))
    if mode:
        im = im.convert(mode)
    if im.size != (N, N):
        im = im.resize((N, N), Image.LANCZOS)
    return np.asarray(im).astype(np.float64) / 255.0


def to_lin(a):
    return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)


def to_srgb(a):
    a = np.clip(a, 0, 1)
    return np.where(a <= 0.0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - 0.055)


def grade(rgb, target_chroma, target_lum, keep_dev, gamma=1.0):
    lin = to_lin(rgb)
    L = np.maximum(lin @ LUM, 1e-5)
    c = lin / L[..., None]
    mc = c.reshape(-1, 3).mean(0)
    c2 = np.array(target_chroma) + (c - mc) * keep_dev
    Lm = L.mean()
    L2 = target_lum * (L / Lm) ** gamma
    return to_srgb(L2[..., None] * c2)


def norm_height(h):
    lo, hi = np.percentile(h, 0.5), np.percentile(h, 99.5)
    return np.clip((h - lo) / max(hi - lo, 1e-4), 0, 1)


def pack(alb, height, nrm, rough, ao):
    c = np.dstack([alb, height])
    n = np.dstack([nrm[..., 0], nrm[..., 1], rough, ao])
    # row 0 = v 0: flip so the image's top sits at high v (OpenGL texture space)
    return np.flipud(c), np.flipud(n)


def save(a, name):
    Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA').save(os.path.join(out, name))
    print(name, a.shape)


# hard beds: Rock022, grey laminated rock, warmed to the KB-03 grey-beige
r = 'Rock022/Rock022_2K-JPG_'
hardC, hardN = pack(
    grade(load(r + 'Color.jpg', 'RGB'), (1.12, 0.99, 0.85), 0.30, 0.8, 0.95),
    norm_height(load(r + 'Displacement.jpg', 'L')),
    load(r + 'NormalGL.jpg', 'RGB'), load(r + 'Roughness.jpg', 'L'), load(r + 'AmbientOcclusion.jpg', 'L'))
# soft beds: Cliff Side, eroded and stained, its orange cut back to a rust-brown that sits under the KB-04 bands
c = 'cliff_side_'
softC, softN = pack(
    grade(load(c + 'diff_2k.jpg', 'RGB'), (1.2, 0.965, 0.76), 0.25, 0.35, 0.95),
    norm_height(load(c + 'disp_2k.png', 'L')),
    load(c + 'nor_gl_2k.jpg', 'RGB'), load(c + 'rough_2k.jpg', 'L'), load(c + 'ao_2k.jpg', 'L'))
save(np.vstack([hardC, softC]), 'wall_c.png')
save(np.vstack([hardN, softN]), 'wall_n.png')

# floor: Rocks Ground 09, dusty gravel, slightly cooled and darkened (the old floor read as snow)
g = 'rocks_ground_09_'
fC, fN = pack(
    grade(load(g + 'diff_2k.jpg', 'RGB'), (1.07, 0.99, 0.89), 0.19, 0.7, 1.0),
    norm_height(load(g + 'disp_2k.png', 'L')),
    load(g + 'nor_gl_2k.jpg', 'RGB'), load(g + 'rough_2k.jpg', 'L'), load(g + 'ao_2k.jpg', 'L'))
save(fC, 'floor_c.png')
save(fN, 'floor_n.png')
