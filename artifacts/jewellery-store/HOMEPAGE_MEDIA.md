# Homepage campaign photography

## Source and rights

- Photographer: **Weezy Mie**, via Pexels.
- Photo: https://www.pexels.com/photo/13077791/
- Original: https://images.pexels.com/photos/13077791/pexels-photo-13077791.jpeg
- Native dimensions: **6000 × 4000**, verified from the downloaded JPEG and the source page.
- Camera listed by the source: Fujifilm X-T100.
- License: https://www.pexels.com/license/ (checked 2026-11-16).
  Allows free website, e-commerce, banner and commercial use, modification and
  cropping; attribution is optional. Do not imply the model endorses HELORA,
  or that the pictured jewellery is a HELORA product. This is licensed illustrative
  fashion photography, not an official HELORA product photograph.

The previous 1024 × 1024 generated preview is not used for the homepage hero.
No enlargement, AI upscaling, or generative detail reconstruction was used.

## Delivery and crops

`CampaignPicture` delivers bundled, content-hashed assets through Vite, so page
visitors do not depend on the stock provider being reachable. Only compressed
delivery images are checked in; the full-size source and working files stay
in the ignored `generated-artifacts/` directory.

- Desktop: crop **6000 × 3000**, origin `(0, 400)`, downsample to WebP widths
  **1600, 2400, 3840, 5760**. Progressive JPEG fallback: **2400 × 1200**.
- Mobile (through 680 CSS pixels): crop **3000 × 4000**, origin `(2600, 0)`,
  downsample to WebP widths **480, 800, 1200, 1600**. Progressive JPEG fallback:
  **1200 × 1600**. This right-focused crop keeps the face and ringed hands instead
  of simply clipping the middle of the desktop image.
- `sizes` accounts for both full viewport width and height-driven `object-fit:
  cover` scaling. The browser selects for the viewport and device pixel ratio.
- The hero is eager/high-priority; width/height attributes describe both crops.
- The centered wordmark, collection anchor, and warm tonal treatment are retained.

## Reproduce

From the workspace root, with ImageMagick 7 and curl installed:

```sh
bash artifacts/jewellery-store/scripts/prepare-homepage-images.sh
```

The script downloads the unparameterized original, refuses any dimensions other
than 6000 × 4000, crops in native coordinates and only resizes downward.

For a replacement image, verify licensing and **native** dimensions before
changing the script. Do not reuse the old generated preview as a source.

## Verification

- Storefront TypeScript check and production Vite build passed.
- Inspected the running homepage at 1920 × 1080 and 390 × 844: the desktop
  landscape and mobile right-focused crop loaded, with the centered wordmark,
  collection link, face and ringed hands visible.
- No page errors in either capture; the storefront workflow started normally.
- WebP variants range from about 43 KB (480-wide mobile) to 1.48 MB
  (5760-wide desktop). A typical 2400-wide desktop request is about 222 KB;
  an 800-wide phone request is about 90 KB. Only the selected candidate loads.
