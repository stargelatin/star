# GELATIN AL-NAJMA ×30 — Single Page Product Website

A lightweight, static, single-page product website intended to be opened by scanning the QR code on the product pack. No login, database, store, or shopping cart.

**Live site:** https://gnecom2003-spec.github.io/star/  
**Repository:** https://github.com/gnecom2003-spec/star

## Contents

- `index.html` — page structure, Arabic + English product name, English product information
- `styles.css` — responsive, calm design
- `script.js` — image switching and full-screen image viewer
- `assets/images/` — product images (full size and small thumbnails)

## Product information shown

- Product Name: GELATIN AL-NAJMA ×30 / جلاتين النجمة ×30
- Product Description: Turkish Gelatin – Quality You Can Trust.
- Authentic Turkish Gelatin, carefully packaged in Iraq to bring quality and reliability to every pack.
- Origin: Made in Türkiye. (country of manufacture)
- Packaging: Packaged in Iraq. (country of packaging)
- Product Type: Turkish Gelatin.

## Replacing the images

The main (hero) image is the grouped product photo; the remaining photos appear below as thumbnails. Click a thumbnail to display it in the main area, or click the main image to open the full-size viewer.

To replace a photo, overwrite the matching pair of files in `assets/images/` (keeping the same filenames):

| File | Thumbnail | Image |
| --- | --- | --- |
| `assorted.jpg` | `assorted-thumb.jpg` | Grouped product packs (main image) |
| `mixed.jpg` | `mixed-thumb.jpg` | Multi-color assortment |
| `orange.jpg` | `orange-thumb.jpg` | Orange-colored assortment |
| `lemon.jpg` | `lemon-thumb.jpg` | Yellow-colored assortment |
| `green.jpg` | `green-thumb.jpg` | Green-colored assortment |
| `blue.jpg` | `blue-thumb.jpg` | Blue-colored assortment |
| `cola.jpg` | `cola-thumb.jpg` | Amber-colored assortment |
| `white.jpg` | `white-thumb.jpg` | Cream-colored assortment |

Recommended size: 1200–1400 px wide JPEG. Thumbnails can be 400 px wide. If the wording of a caption needs to change, edit `data-caption` and `data-alt` on the matching `.thumb` button in `index.html`.

## Publishing

GitHub Pages is configured to deploy from branch `arena/485ca5c9-star` (root directory `/`). Pushing updates to that branch automatically rebuilds the live site at https://gnecom2003-spec.github.io/star/.
