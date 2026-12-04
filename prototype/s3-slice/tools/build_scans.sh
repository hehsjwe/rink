#!/bin/bash
# Rebuild the CC0 scan texture sets: bash tools/build_scans.sh <dir with the downloaded 2K sets> <work dir>
# Writes public/tex/{wall,floor}_c_{2k,1k}.ktx2 and {wall,floor}_n_{1k,512}.ktx2 (gitignored; see docs/STEP_3PLUS_ASSETS.md).
set -e
SRC=$1; W=$2; mkdir -p $W/p2k $W/p1k $W/p512
python3 tools/prep_scans.py $SRC $W/p2k 2048
python3 tools/prep_scans.py $SRC $W/p1k 1024
python3 tools/prep_scans.py $SRC $W/p512 512
for m in wall_c floor_c; do
  node tools/encode_ktx2.mjs $W/p2k/$m.png public/tex/${m}_2k.ktx2 color etc1s | tail -1
  node tools/encode_ktx2.mjs $W/p1k/$m.png public/tex/${m}_1k.ktx2 color etc1s | tail -1
done
for m in wall_n floor_n; do
  node tools/encode_ktx2.mjs $W/p1k/$m.png public/tex/${m}_1k.ktx2 data uastc | tail -1
  # touch devices: at phone resolution 512 px per tile (256 px/m) is above what the screen resolves
  node tools/encode_ktx2.mjs $W/p512/$m.png public/tex/${m}_512.ktx2 data uastc | tail -1
done
