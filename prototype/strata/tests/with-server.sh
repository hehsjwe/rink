#!/bin/bash
# Runs a command with a vite preview server on port $PORT (default 4180) for its duration: tests/with-server.sh <command...>
cd "$(dirname "$0")/.."
PORT=${PORT:-4180}
npx vite preview --port $PORT --strictPort --outDir ${DIST:-dist} > /dev/null 2>&1 &
SRV=$!
trap "kill $SRV 2>/dev/null" EXIT
for i in $(seq 1 40); do curl -s -o /dev/null http://localhost:$PORT/ && break; sleep 0.5; done
"$@"
