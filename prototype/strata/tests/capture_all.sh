#!/bin/bash
# All deliverable screenshots from one build: tests/capture_all.sh <outDir>
cd "$(dirname "$0")/.."
O=${1:-test-output/deliver}; mkdir -p $O/high $O/low $O/mobile $O/seeker
R() { tests/with-server.sh node tests/multi.cjs http://localhost:${PORT:-4180} "$@" | tail -1 | cut -c1-2500; }
echo scenes-high; R $O/high high 960 540 0 "window.MODE='scenes'; $(cat tests/deliver.js)"
echo subset-low; R $O/low low 960 540 0 "window.MODE='subset'; $(cat tests/deliver.js)"
echo subset-mobile; R $O/mobile high 390 844 1 "window.MODE='subset'; $(cat tests/deliver.js)"
echo seeker; R $O/seeker high 960 540 0 "window.MODE='seeker'; $(cat tests/deliver.js)"
