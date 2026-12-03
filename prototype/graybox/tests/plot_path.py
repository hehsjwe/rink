"""Plot the graybox camera path: side cut-away, top view, and speed / turn rate per 1% of scroll.
Usage: python3 tests/plot_path.py test-output/camera_path.json <outDir>
"""
import json, sys, math, os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
d = json.load(open(src))
rows, keys, scenes = d['rows'], d['keys'], d['scenes']
PROFILE = [[90, 0], [90, -40], [80, -40], [80, -220], [22, -220], [22, -260], [110, -260], [110, -580], [17, -580], [17, -640], [58, -640], [58, -900], [12, -900], [12, -951]]
cols = ['#e8b872', '#c98b4a', '#9fb2c4', '#7fe6d6', '#ffe2be', '#ffffff']
bg, fg, dim = '#07080a', '#e9e4da', '#6b665e'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'text.color': fg, 'axes.labelcolor': fg, 'xtick.color': dim, 'ytick.color': dim, 'axes.edgecolor': '#2a2d31'})

def scene_of(p):
    for i, s in enumerate(scenes):
        if s['p0'] <= p <= s['p1']: return i
    return len(scenes) - 1

fig, (a1, a2) = plt.subplots(1, 2, figsize=(14, 12), gridspec_kw={'width_ratios': [1, 1.25]}, facecolor=bg)
for ax in (a1, a2): ax.set_facecolor(bg)
# side cut-away: radial profile mirrored
xs = [r for r, y in PROFILE]; ys = [y for r, y in PROFILE]
sph = [(math.sin(t) * 65, -1015 + math.cos(t) * 65) for t in [math.asin(12 / 65) + (math.pi - math.asin(12 / 65)) * k / 60 for k in range(61)]]
for sgn in (1, -1):
    a1.plot([sgn * x for x in xs] + [sgn * x for x, _ in sph], ys + [y for _, y in sph], color='#4a4844', lw=2)
for i in range(len(rows) - 1):
    r0, r1 = rows[i], rows[i + 1]
    a1.plot([r0[1], r1[1]], [r0[2], r1[2]], color=cols[scene_of(r0[0])], lw=2)
for k in keys: a1.plot(k['pos'][0], k['pos'][1], 'o', color=fg, ms=3)
for s, c in zip(scenes, cols):
    r = min(rows, key=lambda x: abs(x[0] - (s['p0'] + s['p1']) / 2))
    a1.annotate(f"{s['id']} {s['name']}", (r[1], r[2]), xytext=(70, 0), textcoords='offset points', color=c, fontsize=10, va='center', arrowprops=dict(arrowstyle='-', color=c, lw=0.6))
a1.set_title('Side cut-away (x vs depth) — shaft wall and camera path', color=fg)
a1.set_xlabel('x (m)'); a1.set_ylabel('depth y (m)'); a1.set_aspect('equal'); a1.set_xlim(-130, 230)
# top view
for r, c in [(110, '#2c2d30'), (80, '#3a3836'), (58, '#2a2c30'), (47, '#b4b6b8')]:
    t = [2 * math.pi * k / 200 for k in range(201)]
    a2.plot([r * math.cos(x) for x in t], [r * math.sin(x) for x in t], color=c, lw=1, ls='--' if r == 47 else '-')
for i in range(len(rows) - 1):
    r0, r1 = rows[i], rows[i + 1]
    a2.plot([r0[1], r1[1]], [r0[3], r1[3]], color=cols[scene_of(r0[0])], lw=1.6)
for j, k in enumerate(keys):
    a2.plot(k['pos'][0], k['pos'][2], 'o', color=fg, ms=3)
    dx, dz = k['target'][0] - k['pos'][0], k['target'][2] - k['pos'][2]; n = math.hypot(dx, dz) or 1
    a2.arrow(k['pos'][0], k['pos'][2], 9 * dx / n, 9 * dz / n, color=dim, width=0.15, head_width=2)
a2.set_title('Top view (x vs z) — path coloured by scene, arrows = view direction at keys\nrings: Carved r110, Iron r80, Deep r58, observation ring r47', color=fg, fontsize=10)
a2.set_aspect('equal'); a2.set_xlabel('x (m)'); a2.set_ylabel('z (m)')
fig.tight_layout(); fig.savefig(os.path.join(out, 'camera_path_views.png'), dpi=110, facecolor=bg)

fig, (b1, b2) = plt.subplots(2, 1, figsize=(14, 7), sharex=True, facecolor=bg)
for ax in (b1, b2):
    ax.set_facecolor(bg)
    for s, c in zip(scenes, cols):
        ax.axvspan(s['p0'] * 100, s['p1'] * 100, color=c, alpha=0.07)
        ax.text((s['p0'] + s['p1']) * 50, 1.02, s['id'], transform=ax.get_xaxis_transform(), ha='center', color=c, fontsize=9)
P = [r[0] * 100 for r in rows]
b1.plot(P, [r[8] for r in rows], color='#e8b872', lw=1.2); b1.set_ylabel('speed (m per 1% scroll)')
b2.plot(P[1:], [r[9] for r in rows[1:]], color='#9fb2c4', lw=1.2); b2.axhline(30, color='#b97456', ls='--', lw=1); b2.text(1, 31, 'limit 30°', color='#b97456', fontsize=9)
b2.set_ylabel('view turn (° per 1% scroll)'); b2.set_xlabel('scroll progress (%)')
fig.tight_layout(); fig.savefig(os.path.join(out, 'camera_speed_turn.png'), dpi=110, facecolor=bg)
print('ok')
