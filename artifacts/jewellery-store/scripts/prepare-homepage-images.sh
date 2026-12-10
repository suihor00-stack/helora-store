#!/usr/bin/env bash
set -euo pipefail

# Requires curl and ImageMagick 7. The full-resolution source stays out of Git.
root="$(cd "$(dirname "$0")/../../.." && pwd)"
source="$root/generated-artifacts/homepage/pexels-13077791-original.jpg"
out="$root/artifacts/jewellery-store/src/assets/campaign"
mkdir -p "$(dirname "$source")" "$out"
if [[ ! -f "$source" ]]; then
  curl --fail --location --retry 2 \
    https://images.pexels.com/photos/13077791/pexels-photo-13077791.jpeg \
    --output "$source"
fi
dimensions="$(magick identify -format '%wx%h' "$source")"
if [[ "$dimensions" != "6000x4000" ]]; then
  echo "Expected the native 6000x4000 photograph, got $dimensions. Refusing to upscale." >&2
  exit 1
fi

# Native crop regions, followed only by downsampling. Keep face and rings in frame.
for width in 1600 2400 3840 5760; do
  magick "$source" -crop 6000x3000+0+400 +repage \
    -resize "${width}x>" -strip -quality 83 "$out/campaign-desktop-$width.webp"
done
for width in 480 800 1200 1600; do
  magick "$source" -crop 3000x4000+2600+0 +repage \
    -resize "${width}x>" -strip -quality 83 "$out/campaign-mobile-$width.webp"
done
magick "$source" -crop 6000x3000+0+400 +repage \
  -resize '2400x>' -strip -interlace Plane -quality 85 "$out/campaign-desktop-2400.jpg"
magick "$source" -crop 3000x4000+2600+0 +repage \
  -resize '1200x>' -strip -interlace Plane -quality 85 "$out/campaign-mobile-1200.jpg"
magick identify "$out"/*
