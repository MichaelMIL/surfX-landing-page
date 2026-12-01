# SurfX design system, version C: "Riptide"

Version C has no photos and no renders. Every picture is drawn in code from the example session, so the art is the data: a session clock, the anatomy of one ride, a ticket for every wave and a flat map of the break. The colours are a poster palette: electric ultramarine, foam white, deep ink and hot coral.

The direction was chosen to be unlike versions A (dark instrument) and B (daylight chart). It was not compared against a library of reference sites.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--blue` | `#2330d0` | Ultramarine. Hero and feature bands; also a data colour on foam |
| `--foam` | `#eef1ff` | Light bands |
| `--white` | `#ffffff` | Panels on foam, the board illustration |
| `--ink` | `#0b0d2a` | Text on foam (16.9:1); the footer |
| `--ink2` | `#454a78` | Secondary text on foam (7.4:1) |
| `--ink3` | `#5a5f8c` | Captions on foam (5.4:1) |
| `--on-blue` | `#ffffff` / `#c9cdff` | Text on ultramarine (8.7:1 / 5.7:1) |
| `--coral` | `#ff6a55` | Accent: buttons (ink text, 6.7:1), ride 7, the closing band |
| `--coral-ink` | `#e0452f` | Coral when it's a data colour on foam |
| `--teal` | `#0f8f80` | Third data colour on foam |
| `--aqua` | `#7ef0dc` | Small highlights on ultramarine only |

Data colours on foam (`#2330d0`, `#e0452f`, `#0f8f80`) pass the colour-vision validator. On ultramarine, the art uses white plus one coral highlight that is always labelled.

## Typography

- **Display:** Bricolage Grotesque variable (weight 200 to 800, width 75% to 100%), self-hosted, OFL. Headlines at 760 weight and 88% width, tight leading, sentence case.
- **Text:** Archivo at 100% width, as in the other versions.

| Style | Size | Font |
| --- | --- | --- |
| Hero | `clamp(48px, 7vw, 116px)`, line height 0.9 | Bricolage 780 / 86% |
| Section | `clamp(36px, 4.8vw, 72px)`, line height 0.95 | Bricolage 760 / 88% |
| Sub | `clamp(24px, 2.4vw, 34px)` | Bricolage 700 / 92% |
| Figure | `clamp(36px, 4vw, 64px)` | Bricolage 720, tabular |
| Body | 17px / 1.6 (16px on phones) | Archivo 400 |
| Label | 13 to 14px | Archivo 500 |

## Shape and layout

- Corners are rounded 14px on panels and tickets and fully round (pill) on buttons. The rounded, poster feel is a deliberate change from the square A and B.
- Graphic offset shadows (solid ink, 6px down and right) on the board illustration and the shaper panel only. No soft grey shadows.
- 12-column grid, 1320px wide. Sections alternate ultramarine and foam. Layouts vary: a centered clock hero, a full-width infographic, a split comparison, a full-bleed illustration, a horizontal strip.

## Art

- **Session clock:** 14 bars around a 125-minute dial, bar length = top speed, coral for ride 7, minute ticks every 15 minutes.
- **Ride anatomy:** ride 7's speed through 24 s as one thick line, with labels for paddling, pop-up, turns, top speed and kick-out.
- **Board illustration:** the board from above, flat, with the Mount on the deck and Core's outline inside the foam.
- **Wave tickets:** one rounded ticket per wave with its speed shape, top speed, distance and turns.
- **Flat map:** sand, water and foam lines as flat shapes, with the ride in coral and a moving marker.

All example data is labelled as example data.

## Motion

Same engine as the other versions (eased scrolling, headlines rising line by line, reduced motion respected). One load moment: the clock's bars grow out from the centre in time order.
