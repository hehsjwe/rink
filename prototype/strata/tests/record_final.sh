#!/bin/bash
# Final demo: frame-by-frame capture of the production build (real engine, real UI, SwiftShader), in parallel chunks
# (each chunk settles at its first pose), then encode. tests/record_final.sh <outDir> <w> <h> <jobs> [q]
# Not real time: every frame is rendered and saved, then the frames are played back at seg.fps.
cd "$(dirname "$0")/.."
OUT=$1; W=$2; H=$3; J=${4:-3}; Q=${5:-high}
mkdir -p $OUT/frames
# longest chunk first so the parallel jobs finish together
CHUNKS=$(node -e "const s=require('./tests/demo_segment.json'); const c=s.chunks, L=[]; for (let i=0;i<c.length-1;i++) L.push([c[i],c[i+1]]); L.sort((a,b)=>(b[1]-b[0])-(a[1]-a[0])); for (const [a,b] of L) console.log(a+':'+b)")
run() { IFS=: read a b <<< "$1"; P=$((4300 + ${a%.*}))
  node -e "const s=require('./tests/demo_segment.json'); s.t0=$a; s.t1=$b; require('fs').writeFileSync('$OUT/seg_$a.json', JSON.stringify(s))"
  PORT=$P tests/with-server.sh node tests/record.cjs http://localhost:$P $OUT/frames $Q $W $H $OUT/seg_$a.json > $OUT/log_$a.txt 2>&1; echo "chunk $a-$b: $(tail -1 $OUT/log_$a.txt)"; }
export -f run; export OUT W H Q DIST
echo "$CHUNKS" | xargs -P $J -I{} bash -c 'run {}'
FPS=$(node -e "console.log(require('./tests/demo_segment.json').fps)")
ffmpeg -y -loglevel error -framerate $FPS -i $OUT/frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart $OUT/strata_${W}x${H}_${FPS}fps.mp4
ls -la $OUT/*.mp4
