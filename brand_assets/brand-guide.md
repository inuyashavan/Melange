# Mélange Bar à Vin — Brand Guide

Extracted from existing brand materials (logo, badge, menus, promo coupon).
Source files are in this folder under `logo/`, `badge/`, and `reference/`.
Hex values were sampled directly from pixels in those files, not estimated by eye.

## Logo

- **Primary lockup:** [logo/melange-logo-on-maroon.jpg](logo/melange-logo-on-maroon.jpg)
  — circular "M" monogram (interlocking script M) above the "Mélange" wordmark,
  with "BAR A VIN" in tracked-out small caps underneath. Cream mark on wine-maroon background.
- The monogram also exists as a standalone badge treatment — see [badge/melange-badge-bronze-gold.jpg](badge/melange-badge-bronze-gold.jpg)
  (3.5×3.5cm enamel-pin spec, bronze base + antique gold relief/engraved variants).
- Always use the official logo file for the wordmark — do not recreate "Mélange" in a generic font.
  If a transparent-background or light-mode version is needed and not present in `logo/`, ask before fabricating one.

## Color Palette

| Role | Hex | RGB | Where it's used |
|---|---|---|---|
| **Wine Maroon** (primary) | `#400410` | 64, 4, 16 | Logo background, promo coupon background, dark surfaces |
| **Wine Maroon, text variant** | `#480810` | 72, 8, 16 | Same hue applied as small printed text on cream/blush paper (menus) — slightly lighter due to print/anti-aliasing, treat as the same brand color |
| **Cream / Ivory** | `#ECE0D0` | 236, 224, 208 | Logo wordmark, monogram line work, text on maroon backgrounds |
| **Blush Paper** | `#F4E8E4` | 244, 232, 228 | Menu page backgrounds (food menu, beverage menu, wine list) |
| **Warm Brown** (accent) | `#806054` | 128, 96, 84 | Section pill/tag backgrounds (e.g. "Beverages" header pill, time-slot tags) |
| **Antique Gold** | `#D4AC64` | 212, 172, 100 | Badge relief/engraving color, metallic accents |
| **Deep Bronze** | `#584038` | 88, 64, 56 | Badge base metal, dark brown contrast fields |

Usage rule of thumb: **Wine Maroon + Cream** is the core identity pair (logo, formal/promo pieces).
**Blush Paper + Wine Maroon text + Warm Brown accents** is the everyday menu/print system.
**Antique Gold + Deep Bronze** is reserved for the badge/pin and metallic-accent treatments — don't use gold as a general web accent color.

Do not substitute default Tailwind reds/maroons (`red-900`, `rose-950`, etc.) for Wine Maroon — use the exact hex above.

## Typography (visual match — no embedded font files found in source `.ai`/image assets)

- **Display script** (used for "Lunch & Dinner", "Seasonal Wine list", "Beverages" headers):
  a flowing calligraphic script with moderate stroke contrast. Closest accessible web matches:
  **"Beautiful Day"**, **"Amsterdam Two"**, or **"Playball"**. Reserve for one hero phrase per page — never body text.
- **Logotype "Mélange"**: a high-contrast serif with custom ligatures (note the linked "M" in the monogram and the
  flared, slightly condensed letterforms). No close free match — always use the supplied logo file rather than
  re-setting this in a substitute font.
- **Small caps label text** ("BAR A VIN", "Non-Alcoholic 無酒精飲品", section timing labels): clean geometric
  sans-serif, wide letter-spacing (`tracking-widest`), uppercase. Matches: **"Montserrat"**, **"Cormorant SC"** (for caps), or system sans with `letter-spacing: 0.15em+`.
- **Menu body / prices**: a refined serif for English (matches: **"EB Garamond"**, **"Cormorant Garamond"**) paired
  with a Mincho-style serif for Chinese (matches: **"Noto Serif TC"**, **"Source Han Serif TC"**).
- Pairing rule: script display font for hero titles only, serif for all running/menu text, geometric sans only for short tracked-out labels. Never use the same font for headings and body (see CLAUDE.md anti-generic guardrails).

## Layout & Decoration Patterns (from menu references)

See [reference/](reference/) for full examples.

- **Section headers** use a rounded "pill" or chamfered-rectangle tag in Warm Brown, with the script font in Cream/white on top of it (see "Beverages" header).
- **Dividers** are thin double hairlines (logo/header rule) or widely-spaced dotted lines between menu sections — not solid heavy borders.
- **Small ornamental line art** (wine glass, bottle, cutlery, flowers) appears sparingly in Wine Maroon as a single-weight line illustration, used as a section accent, not decoration-per-item.
- **Time/availability tags** ("供應時段 11:00-14:00") render as a small Warm Brown filled tag inline with the section title.
- Page footer consistently anchors the wordmark logo (small, centered) at the bottom of every printed page.

## Files in this folder

```
brand_assets/
├── brand-guide.md                          (this file)
├── logo/
│   └── melange-logo-on-maroon.jpg          official lockup, cream-on-maroon
├── badge/
│   └── melange-badge-bronze-gold.jpg       enamel pin spec (3.5x3.5cm), bronze/gold relief variants
└── reference/
    ├── beverage-menu-non-alcoholic.jpg     menu layout/typography reference
    ├── food-menu-lunch-dinner.jpg          menu layout/typography reference
    ├── seasonal-wine-list.jpg              menu layout/typography reference
    └── promo-coupon.pdf                    promo card layout reference (2-up, front/back)
```

When designing new Mélange materials, treat everything in `reference/` as ground truth for spacing, hierarchy, and decoration density — match it rather than reinterpreting it.
