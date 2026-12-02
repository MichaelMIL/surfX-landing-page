# SurfX design system, version E: "Dusk"

Version E is the last session of the day: deep plum bands, pale lilac reading sections, apricot for actions and a wide geometric display face. It keeps D's simulations (the 3D board, the session from above, the pop-up detector) and adds two of its own: an instrument-cluster hero with four round gauges, and a turn inspector that takes each turn of ride 7 apart.

The direction was chosen to differ from A (graphite instrument), B (daylight chart), C (ultramarine, 3D wave) and D (kelp green, serif). It was not compared against a library of reference sites.

## Color

| Token | Value | Role |
| --- | --- | --- |
| dark `--bg` | `#1b1226` | Dark bands: hero, product, cutaway, replay, session from above |
| dark `--panel` | `#26193a` | The replay screen, the hero gauges and the turn inspector's stage |
| `.grey` bg | `#f3f0f7` | Light bands and the pop-up panel |
| `.light` bg | `#ffffff` | Reading bands |
| `--ink` | `#170f20` | Text on light |
| fg2 / fg3 on light | `#4a3d5c` / `#5f526f` | Secondary text and captions (8.8:1 and 6.4:1 on lilac) |
| fg / fg2 / fg3 on dark | `#f3f0f7` / `#cbbfdb` / `#a596b8` | Text on plum (16:1, 10.4:1, 6.6:1) |
| `--accent` | `#ff9f5a` | Buttons (ink text, 9.2:1), gauge needles, ride 7, the session clock |
| Light data | `#6b3fa0`, `#c46a1f`, `#0f9488` | Chart series on white and lilac |
| Dark data | `#d9822f`, `#8f7cf0`, `#e0607e` | Chart series on the plum replay screen |
| Errors | `#ff8f9c` on dark, `#b4232f` on light | Form errors (8.3:1 and 6.5:1) |

Both data palettes pass the colour-vision validator against their backgrounds. Text never wears a series colour.

## Typography

- **Headlines:** Unbounded (variable, SIL Open Font License), self-hosted, weight 560, tight tracking. Its wide, rounded shapes read like the face of a dive computer, and nothing else in A to D is wide.
- **Everything else:** Archivo, with figures at 600 weight, 90% width and tabular numbers.

| Style | Size |
| --- | --- |
| Hero | `clamp(36px, 4.6vw, 72px)` Unbounded |
| Section | `clamp(30px, 3.7vw, 56px)` Unbounded |
| Gauge value | 22 to 28px Archivo 600, tabular |
| Body | 17px / 1.6 Archivo |

## Layout

The hero is centred: headline, one line of copy and the signup form, then the cluster underneath. The cluster is the 3D board in the middle with two gauges on each side (roll and pitch on the left, heading and load on the right) and the ride timeline across the bottom. On a phone the board goes first and the gauges sit in a row of four beneath it.

Everything below the hero keeps the 12-column grid and hairlines from A to D.

## Shape

Panels have a 12px radius, buttons and inputs a 999px (pill) radius. There are no shadows. Gauges are 240° arcs with an apricot value arc and a small board glyph that turns with the reading.

## Simulations

| Section | What it shows |
| --- | --- |
| Hero | ride 7 played on a 3D board, lit like late evening (warm key, pink rim); four gauges read roll, pitch, heading and load live |
| Turn inspector | new: pick turn 1 to 5; the board sweeps through that turn seen from above, with degrees turned, rail angle, peak load and duration worked out from the same ride data |
| Mount, Core, replay, session from above, pop-up, exploded view | as in D, recoloured; the Mount orbit uses its own pre-tinted frames (`mount-seq-e/`) |

All motion stops under reduced motion; the gauges and the inspector then show their final values without animating.
