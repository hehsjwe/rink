#!/bin/bash
# Re-record one chunk of the demo and re-encode: tests/record_chunk.sh <outDir> <t0> <t1> [w h q]
cd "$(dirname "$0")/.."
OUT=$1; W=${4:-800}; H=${5:-450}; Q=${6:-high}
node -e "const s=require('./tests/demo_segment.json'); s.t0=$2; s.t1=$3; require('fs').writeFileSync('$OUT/seg_$2.json', JSON.stringify(s))"
PORT=${PORT:-4180} tests/with-server.sh node tests/record.cjs http://localhost:${PORT:-4180} $OUT/frames $Q $W $H $OUT/seg_$2.json
ffmpeg -y -loglevel error -framerate 24 -i $OUT/frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart $OUT/strata_demo_${W}x${H}.mp4
ls -la $OUT/*.mp4
