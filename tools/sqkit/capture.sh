#!/usr/bin/env bash
# Capture real pages as clean stills + phrase rectangles (for yellow highlights). From the Square Explainer kit, adapted to Linux.
#   usage: bash tools/sqkit/capture.sh <slug> work/<slug>/pages/*.json
# Each spec: {"name", "url", "viewport": {"width": 900, "height": 1000, "deviceScaleFactor": 2}, "dark": false,
#             "freeze": true, "hideIframes": true, "waitUntil": "domcontentloaded", "hide": ["#cookie-banner"],
#             "steps": [{"hold": 2, "phrases": ["exact text to highlight"]}]}
# Writes public/reels/<slug>/screens/<name>.mp4 + <name>_timeline.json (phrase rects) and stills/<name>.png (1800x2000).
set -u
SLUG="$1"; shift
cd "$(dirname "$0")/../.."; mkdir -p public/reels/$SLUG/{screens,stills} work/$SLUG
for f in "$@"; do
  n=$(basename "$f" .json)
  node tools/sqkit/page_record.mjs "$f" public/reels/$SLUG/screens > work/$SLUG/capture_$n.log 2>&1 || { echo "FAIL $n (see work/$SLUG/capture_$n.log)"; continue; }
  ffmpeg -v error -y -sseof -0.2 -i public/reels/$SLUG/screens/$n.mp4 -frames:v 1 public/reels/$SLUG/stills/$n.png && echo "ok $n"
done
