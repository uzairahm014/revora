#!/usr/bin/env bash
# Copy the Revora web app into ios/Revora/Web so it is bundled inside the iPhone app.
# Run from the repository root: bash ios/prepare-web.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/ios/Revora/Web"

if [ ! -f "$ROOT/index.html" ] || [ ! -d "$ROOT/assets" ]; then
  echo "prepare-web: run this from the Revora repo root (index.html and assets/ not found)" >&2
  exit 1
fi

rm -rf "$DEST"
mkdir -p "$DEST"
cp "$ROOT/index.html" "$DEST/index.html"
cp -R "$ROOT/assets" "$DEST/assets"
for extra in manifest.webmanifest sw.js; do
  if [ -f "$ROOT/$extra" ]; then cp "$ROOT/$extra" "$DEST/$extra"; fi
done

COUNT="$(find "$DEST" -type f | wc -l | tr -d ' ')"
SIZE="$(du -sh "$DEST" | cut -f1 | tr -d ' ')"
echo "prepare-web: copied $COUNT files ($SIZE) into ios/Revora/Web"
