#!/bin/bash
# Records the demo video from the running production build, frame by frame, in four chunks (each settles at its first
# pose), then encodes it. tests/record_demo.sh <outDir> [w h q]
cd "$(dirname "$0")/.."
OUT=${1:-test-output/demo}; W=${2:-800}; H=${3:-450}; Q=${4:-high}
mkdir -p $OUT/frames
for c in "0 24" "24 52" "52 72" "72 94"; do
  set -- $c
  node -e "const s=require('./tests/demo_segment.json'); s.t0=$1; s.t1=$2; require('fs').writeFileSync('$OUT/seg_$1.json', JSON.stringify(s))"
  PORT=${PORT:-4180} tests/with-server.sh node tests/record.cjs http://localhost:${PORT:-4180} $OUT/frames $Q $W $H $OUT/seg_$1.json
done
ffmpeg -y -loglevel error -framerate 24 -i $OUT/frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart $OUT/strata_demo_${W}x${H}.mp4
ls -la $OUT/*.mp4
