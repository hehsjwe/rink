"""
Offline rock texture generator for the S3 slice (our own code, no downloaded or AI images).

Writes tileable texture sets to public/tex/:
  rock_wall_a.webp  RGBA  R = cavity/AO, G = roughness, B = albedo tone (0.5 = mean), A = height (0..1)
  rock_wall_n.webp  RGB   tangent-space normal (x = +u, y = +v), from the height field
  rock_floor_a.webp / rock_floor_n.webp: the same for up-facing surfaces (dust, grit, gravel)

Why offline: the processes that make sedimentary rock read as rock (differential erosion of hard and soft
laminae, pinching laminae, spalled flakes with sharp rims and fresh faces, pitting, joints, multi-radius
cavity) are too slow to run at page load. Everything is periodic (FFT synthesis, wrapped Voronoi,
periodic lamina sequence), so the maps tile without seams.

Coordinates: arrays are [v, u] with v pointing UP the wall; images are flipped on save (WebGL flipY).
Tile size: TILE metres (matches uScale in materials.ts).
Run: python3 tools/gen_rock.py   (about 20 s on 4 CPU cores)
"""
import numpy as np
from PIL import Image
import os, sys

N = 1024
TILE = 2.5                # metres per tile
PX = TILE / N * 1000.0    # millimetres per pixel (~2.44)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'tex')
os.makedirs(OUT, exist_ok=True)

fx = np.fft.fftfreq(N) * N   # integer frequencies -> periodic


def spec(beta, seed, au=1.0, av=1.0, fmin=1.0, fmax=None):
    """Periodic noise by spectral synthesis. au/av stretch: au < 1 -> features elongated along u."""
    r = np.random.default_rng(seed)
    ku, kv = np.meshgrid(fx * au, fx * av)   # [v, u] layout: rows = v
    k = np.sqrt(ku * ku + kv * kv)
    amp = np.where(k >= fmin, 1.0 / np.maximum(k, 1e-6) ** beta, 0.0)
    if fmax is not None:
        amp *= np.exp(-(k / fmax) ** 2)
    ph = r.uniform(0, 2 * np.pi, (N, N))
    F = amp * np.exp(1j * ph)
    a = np.real(np.fft.ifft2(F))
    a -= a.mean()
    return a / (a.std() + 1e-9)


def blur(a, sigma):
    """Periodic gaussian blur via FFT (sigma in pixels)."""
    ku, kv = np.meshgrid(fx, fx)
    g = np.exp(-2 * (np.pi * sigma / N) ** 2 * (ku * ku + kv * kv))
    return np.real(np.fft.ifft2(np.fft.fft2(a) * g))


def blur_v(a, sigma):
    """Blur along v only (rows)."""
    g = np.exp(-2 * (np.pi * sigma / N) ** 2 * fx * fx)
    return np.real(np.fft.ifft(np.fft.fft(a, axis=0) * g[:, None], axis=0))


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def voronoi(cells_u, cells_v, seed, jitter=0.9):
    """Wrapped Voronoi on a cells_u x cells_v grid. Returns F1, F2-F1 (in grid units), cell id (0..1)."""
    r = np.random.default_rng(seed)
    pu = r.uniform(0.5 - jitter / 2, 0.5 + jitter / 2, (cells_v, cells_u))
    pv = r.uniform(0.5 - jitter / 2, 0.5 + jitter / 2, (cells_v, cells_u))
    ids = r.uniform(0, 1, (cells_v, cells_u))
    v, u = np.mgrid[0:N, 0:N].astype(np.float64)
    U = u / N * cells_u
    V = v / N * cells_v
    iu = np.floor(U).astype(int)
    iv = np.floor(V).astype(int)
    f1 = np.full((N, N), 9.0); f2 = np.full((N, N), 9.0); cid = np.zeros((N, N))
    for dv in (-1, 0, 1):
        for du in (-1, 0, 1):
            cu = iu + du; cv = iv + dv
            mu = cu % cells_u; mv = cv % cells_v
            px = cu + pu[mv, mu]; py = cv + pv[mv, mu]
            d = np.sqrt((px - U) ** 2 + (py - V) ** 2)
            closer = d < f1
            f2 = np.where(closer, f1, np.minimum(f2, d))
            cid = np.where(closer, ids[mv, mu], cid)
            f1 = np.where(closer, d, f1)
    return f1, f2 - f1, cid


def normal_from_height(h_mm):
    dhu = (np.roll(h_mm, -1, axis=1) - np.roll(h_mm, 1, axis=1)) / (2 * PX)
    dhv = (np.roll(h_mm, -1, axis=0) - np.roll(h_mm, 1, axis=0)) / (2 * PX)
    n = np.stack([-dhu, -dhv, np.ones_like(h_mm)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n, dhu, dhv


def cavity(h_mm):
    """Positive where the surface sits below its neighbourhood, at three radii (mm-weighted)."""
    c = 0.55 * (blur(h_mm, 3) - h_mm) + 0.3 * (blur(h_mm, 12) - h_mm) + 0.15 * (blur(h_mm, 40) - h_mm)
    return c


def save(name, a_rgba, n):
    a8 = np.clip(a_rgba * 255 + 0.5, 0, 255).astype(np.uint8)
    n8 = np.clip((n * 0.5 + 0.5) * 255 + 0.5, 0, 255).astype(np.uint8)
    Image.fromarray(np.flipud(a8), 'RGBA').save(os.path.join(OUT, f'{name}_a.webp'), quality=90, method=6)
    Image.fromarray(np.flipud(n8), 'RGB').save(os.path.join(OUT, f'{name}_n.webp'), quality=92, method=6)


# ------------------------------------------------------------------ wall: laminated sedimentary rock
def wall():
    rng = np.random.default_rng(11)
    # 1. lamina sequence along v: lognormal thicknesses (mm), packed into beds; scaled to fill the tile exactly
    th = []
    while sum(th) < N * PX:
        bed_mode = rng.uniform()
        if bed_mode < 0.12:
            th.append(rng.uniform(45, 110))        # a thick massive bed
        else:
            th.append(float(np.exp(rng.normal(np.log(14), 0.55))))  # laminae ~6..40 mm
    th = np.array(th); th *= (N * PX) / th.sum()
    edges = np.concatenate([[0], np.cumsum(th)]) / PX          # in pixels
    n_l = len(th)
    hard = np.clip(rng.normal(0.5, 0.28, n_l), 0, 1)           # resistance to erosion
    # thick beds are more massive and harder
    hard = np.where(th > 40, np.clip(hard + 0.25, 0, 1), hard)
    tone = np.clip(rng.normal(0, 1, n_l), -2.2, 2.2)
    tone = 0.6 * tone + 0.4 * np.convolve(np.r_[tone[-2:], tone, tone[:2]], np.ones(5) / 5, 'same')[2:-2]
    v, u = np.mgrid[0:N, 0:N].astype(np.float64)
    # 2. laminae undulate and pinch along u (periodic warp)
    warp = 3.2 * spec(2.4, 21, au=0.3, av=3.0, fmin=1) + 0.9 * spec(1.6, 22, au=1.0, av=2.0, fmin=2)
    vv = (v + warp) % N
    idx = np.searchsorted(edges, vv, side='right') - 1
    idx = np.clip(idx, 0, n_l - 1)
    pos = (vv - edges[idx]) / np.maximum(edges[idx + 1] - edges[idx], 1e-6)    # 0..1 inside lamina
    H = hard[idx]; T = tone[idx]
    # 3. differential erosion: hard laminae stand proud with rounded shoulders, soft ones recess
    erosion_var = 0.65 + 0.35 * smoothstep(-1.2, 1.2, spec(2.0, 31, au=0.5, av=1.5))   # some zones fresher
    shoulder = np.sin(np.pi * np.clip(pos, 0, 1)) ** 0.45   # rounded profile inside a lamina
    h = (H * 4.2 * erosion_var) * (0.55 + 0.45 * shoulder)
    h += (1 - H) * -1.2 * (1 - shoulder)                       # soft laminae undercut at their partings
    # partings between laminae: thin recessed seams with irregular depth
    edge_d = np.minimum(pos, 1 - pos) * np.maximum(edges[idx + 1] - edges[idx], 1)   # px to nearest parting
    seam_depth = 1.6 + 1.4 * smoothstep(-1, 1.5, spec(1.8, 41, au=0.6, av=2.5))
    h -= seam_depth * np.exp(-(edge_d / 1.4) ** 2)
    # 4. low-frequency surface (the face is not flat over 2.5 m): +-10 mm
    h += 10.0 * spec(2.6, 51, fmin=1)
    # 5. spalls along the bedding: a flake is one or two laminae that broke away over a run along u.
    #    Top and bottom edges are partings; the ends are jagged. Fresh face behind is flatter and lighter.
    grp = (idx + (hard[idx] > 0.6)) // 2                       # some flakes take two laminae
    rs = np.random.default_rng(61)
    gseed = rs.uniform(0, 1000, n_l + 2)
    # per-group 1D run noise along u (periodic): sum of a few integer-frequency sines
    run = np.zeros((N, N))
    for k, a in ((2, 1.0), (3, 0.7), (5, 0.5), (9, 0.3), (17, 0.18)):
        run += a * np.sin(2 * np.pi * (k * u / N) + gseed[grp] * k)
    jag = 0.3 * spec(1.3, 62, fmin=10) + 0.08 * spec(0.8, 63, fmin=40)   # jagged flake ends
    thr = 1.05 + 0.6 * ((gseed[grp] * 0.731) % 1.0)            # how much of each group is flaked
    s_mask = smoothstep(thr - 0.04, thr + 0.04, run + jag)
    # a flake leaves a small step at its top (overhang) and its bottom (ledge); the partings are the edges
    sdepth = 2.0 + 5.0 * ((gseed[grp] * 0.377) % 1.0)
    h = h * (1 - 0.6 * s_mask) - s_mask * sdepth
    # 6. pitting / vugs
    pitn = spec(0.6, 71, fmin=40)
    pits = smoothstep(2.55, 3.4, pitn)
    h -= 2.2 * pits
    # 7. grain
    grain = spec(0.35, 81, fmin=60)
    h += 0.35 * grain
    # 8. a few joint cracks (near vertical, wobbly, limited length): from a ridged warped noise
    jn = spec(1.9, 91, au=2.5, av=0.4)                # elongated along v
    jl = np.abs(jn + 0.25 * spec(1.5, 92))
    on = smoothstep(0.6, 1.4, spec(2.4, 93, au=1.0, av=0.6))
    joint = (1 - smoothstep(0.0, 0.05, jl)) * on
    h -= 5.0 * joint

    n, dhu, dhv = normal_from_height(h)
    cav = cavity(h)
    ao = np.clip(1.0 - 0.11 * np.maximum(cav, 0) - 0.4 * joint - 0.25 * pits, 0.25, 1)
    # albedo tone: lamina tone, grain, fresh spall faces lighter, dust on micro-ledge tops, dark pits/joints
    ledge_top = smoothstep(0.15, 0.9, -dhv) * (1 - s_mask)
    alb = 0.5 + 0.075 * T + 0.035 * grain + 0.07 * s_mask + 0.05 * ledge_top - 0.2 * pits - 0.22 * joint
    alb += 0.03 * spec(1.2, 101)        # mottling
    alb -= 0.06 * smoothstep(0.5, 3.0, cav)  # grime in recesses
    rough = np.clip(0.8 + 0.06 * spec(1.0, 111) - 0.1 * s_mask + 0.08 * ledge_top + 0.05 * (1 - H), 0.45, 1)
    hn = (h - h.min()) / (h.max() - h.min())
    print('wall: height range mm', round(h.min(), 1), round(h.max(), 1), 'laminae', n_l)
    save('rock_wall', np.stack([ao, rough, np.clip(alb, 0, 1), hn], -1), n)


# ------------------------------------------------------------------ floor: compacted dust, grit and gravel
def floor():
    h = 3.0 * spec(2.4, 201) + 0.6 * spec(1.2, 202, fmin=8)
    # gravel: several Voronoi scales of rounded pebbles that poke through the dust
    gravel_mask = np.zeros((N, N)); peb_alb = np.zeros((N, N))
    for cells, seed, amt, hmm in [(110, 211, 0.16, 4.0), (55, 212, 0.1, 8.0), (26, 213, 0.05, 14.0)]:
        f1, e, cid = voronoi(cells, cells, seed, jitter=0.95)
        pick = (cid < amt).astype(np.float64)
        # angular chip: flat-ish top, faceted falloff to the cell border, shrunk inside the cell
        top = smoothstep(0.05, 0.32, e) * pick
        facet = 0.75 + 0.25 * np.cos(np.arctan2(*np.gradient(f1)) * 3 + cid * 20)
        h += top * hmm * facet
        m = (top > 0.02) * 1.0
        gravel_mask = np.maximum(gravel_mask, m)
        peb_alb += m * (((cid * 53.0) % 1.0) - 0.5) * 0.3
    # dust settles around pebbles: fill low areas smoothly
    dust = smoothstep(-0.5, 1.5, blur(h, 10) - h)
    h = h + dust * 0.8
    grain = spec(0.4, 221, fmin=80)
    h += 0.25 * grain
    # scuffs and drag marks (elongated)
    scuff = smoothstep(1.0, 2.2, spec(1.4, 231, au=0.25, av=1.6))
    h -= 0.8 * scuff
    n, dhu, dhv = normal_from_height(h)
    cav = cavity(h)
    ao = np.clip(1.0 - 0.15 * np.maximum(cav, 0), 0.35, 1)
    alb = 0.52 + 0.05 * spec(1.3, 241) + 0.03 * grain + peb_alb * gravel_mask - 0.05 * gravel_mask * (1 - dust) + 0.04 * dust - 0.04 * scuff
    rough = np.clip(0.9 - 0.12 * gravel_mask + 0.03 * spec(1.0, 251), 0.5, 1)
    hn = (h - h.min()) / (h.max() - h.min())
    print('floor: height range mm', round(h.min(), 1), round(h.max(), 1))
    save('rock_floor', np.stack([ao, rough, np.clip(alb, 0, 1), hn], -1), n)


if __name__ == '__main__':
    wall()
    floor()
    for f in sorted(os.listdir(OUT)):
        print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')
