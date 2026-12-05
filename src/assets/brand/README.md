# Brand files: logo 103-M5 "Two slopes" (interim)

These are interim AI-drawn sketch files, copied on 4 December 2026 from GitHub alaa1398/dralhazmi-brand, folder `2026-12-04_Logo_103_M5_SVG/`. They are not the final logo: a human designer will redraw it, and a SAIP trademark search comes before adoption.

The site refers to these files by name only (`src/layouts/Base.astro`, `src/pages/404.astro`, `src/pages/index.astro`, `src/pages/favicon.ico.ts`, `src/pages/manifest.webmanifest.ts`). To swap in the designer's files, replace the SVGs here under the same names, run `scripts/build-icons.mjs` to rebuild the raster icons, and rebuild the site. No code changes are needed as long as each SVG keeps the 120 x 120 viewBox with the mark in the same 94-unit square.

| File | Use on the site |
|---|---|
| `c11-symbol.svg` | Gradient master. Header and footer mark on screen, shown at 48 px or larger only. |
| `c01-symbol.svg` | Flat master. Header mark in the print stylesheet. |
| `c01-small.svg` | Small cut for 16 to 32 px. SVG favicon, and the header mark on narrow phones (32 px). |
| `c11-appicon-white.svg` | Source for the app icons below. |
| `favicon.ico` | Built from `c01-small.svg` (16, 32, 48 px). Served at `/favicon.ico`. |
| `apple-touch-icon.png` | 180 px, built from `c11-appicon-white.svg`, flattened onto white. |
| `icon-192.png`, `icon-512.png` | Android icons listed in the web manifest, built from `c11-appicon-white.svg`. |

Rules that apply wherever the mark is used: never mirror or flip it (the Arabic header moves it to the right of the name without mirroring), no shadows, outlines, rotation, stretching or recoloring. Keep it on white; on a tinted background the teal bar loses contrast.
