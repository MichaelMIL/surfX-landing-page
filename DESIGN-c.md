# SurfX design system, version C: "Riptide" (reworked)

Version C tells the story with simulations. It opens on a live 3D wave drawn in lines, with a board carving the face and leaving a coral GPS trail behind it. Then come the scroll-driven product orbit, the Core cutaway, a ride replay where the board turns and leans on the map with live attitude gauges, the anatomy of one ride, the session as a clock with a ticket for every wave, and the exploded view of the unit. The colours are deep ultramarine bands with foam white, ink and hot coral.

The direction was chosen to differ from versions A (dark graphite instrument) and B (daylight chart). It was not compared against a library of reference sites.

## Simulations

| Simulation | How it works |
| --- | --- |
| Live wave (hero) | three.js (MIT, self-hosted). The water is a height function shared by the GLSL and JS code, drawn as profile lines over a solid surface, with whitewater particles on the lip. The board follows a carving path, sits on the surface normal and banks into each turn. The trail is a fading ribbon. The camera follows scroll and the pointer. Rendering stops when the hero is off screen or the tab is hidden. With reduced motion you get one still frame. If WebGL isn't available, the still `hero-c.webp` stays. |
| Product orbit | 120 frames (`mount-seq-c/`, tinted to the deep blue), scrubbed by scroll with neighbouring frames cross-faded |
| Core cutaway | A lens built from composited transforms opens on scroll |
| Ride replay | Pinned and scrubbed by scroll. A board icon follows the track and points along it. Rail angle = atan(speed × turn rate / g). The heading compass, g-force bar, speed, distance and turns update live, with a chart playhead below |
| Wrist vs board | Two traces of one ride, labelled as an illustration |
| Session clock, wave tickets, ride anatomy | SVG drawn from the example data. They draw in as they enter the screen |
| Exploded view | The unit's layers separate as you scroll |

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--deep` | `#0b0e3b` | Deep ultramarine. Hero, product, cutaway and replay bands (it matches the tinted product frames) |
| `--panel` (dark) | `#121650` | The replay screen |
| `--blue` | `#2330d0` | Ultramarine. A data colour on foam, and the glow in the hero |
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

- Corners are rounded 18px on panels, the replay screen and tickets, and fully round (pill) on buttons. That softer shape is a deliberate change from the square A and B.
- A graphic offset shadow (solid ink, 6px down and right) on the shaper panel only. No soft grey shadows.
- 12-column grid, 1320px wide. Deep-blue simulation bands alternate with white and foam reading bands, and the page ends on a coral band.

## Motion

Same scroll engine as the other versions: eased scrolling, layout read only on resize, headlines rising line by line, and reduced motion respected throughout.
