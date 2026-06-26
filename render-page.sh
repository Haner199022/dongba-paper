#!/bin/bash
# render-page.sh <page.html> <width> <height> <scale>
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PAGE="${1:-index.html}"; W="${2:-1280}"; H="${3:-2400}"; SC="${4:-1.5}"
OUT="out_$(basename "$PAGE" .html)_${W}.png"
mkdir -p out; OUT="out/$(basename "$PAGE" .html)_${W}.png"
rm -f "$OUT"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-sandbox \
  --force-device-scale-factor="$SC" --window-size="$W","$H" \
  --default-background-color=FFFFFFFF --virtual-time-budget=4000 \
  --screenshot="$OUT" "file://$(pwd)/$PAGE" >/dev/null 2>&1
sips -g pixelWidth -g pixelHeight "$OUT" 2>/dev/null | grep pixel
echo "$OUT"
