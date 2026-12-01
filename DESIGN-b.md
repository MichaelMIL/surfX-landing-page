# SurfX design system, version B: "Chart"

Version A is a dark sports instrument. Version B is a daylight nautical chart: pale sea-grey paper, navy ink, chart magenta for what matters, and the GPS track drawn on a framed map with a scale bar. Same content and the same motion; a different mood.

The direction comes from the brand and from nautical and tide charts. It was not compared against a library of reference sites.

## Color

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--fg` | `#0b2338` navy | `#e8eff3` | Headings and body text |
| `--fg2` | `#3a5266` | `#9fb4c4` | Ledes, secondary text |
| `--fg3` | `#566d80` | `#7f97aa` | Captions, axis labels (4.8:1 or better) |
| `--line` / `--line2` | `#cddbe2` / `#b3c5ce` | `#1d3a52` / `#2a4a64` | Hairlines, input borders |
| `--bg` | `#ffffff` (`.light`), `#edf3f5` paper (`.grey`) | `#0b2338` | Section background |
| `--panel` | `#ffffff` | `#0f2a40` | Panels, the ride replay screen |
| `--accent` | `#cc1f63` chart magenta | `#ee4a80` | Buttons (white text, 5.3:1), the ride line, the highlighted datum |
| `--accent-hi` | `#b3154f` | `#b3154f` | Button hover |
| `--cyan` (sea blue) | `#1386c7` | `#2f9fe0` | Second data series |
| `--amber` (sand) | `#a8750a` | `#c98f1e` | Third data series |

Both data palettes pass the colour-vision validator against their backgrounds (paper, white and navy).

## Typography

Archivo variable again, this time **wide** instead of condensed.

| Style | Size | Weight / width | Line height |
| --- | --- | --- | --- |
| Display XL (hero) | `clamp(44px, 5.6vw, 92px)` | 780 / 112% | 0.96 |
| Display (sections) | `clamp(34px, 4.4vw, 64px)` | 780 / 112% | 0.98 |
| Display S | `clamp(26px, 2.6vw, 38px)` | 760 / 110% | 1.05 |
| Title | 22 to 24px | 640 / 100% | 1.15 |
| Body and lede | as in version A | 400 / 100% | 1.5 to 1.6 |
| Figure | `clamp(28px, 2.6vw, 40px)` | 650 / 96% | 1, tabular |

## Layout and components

- The hero is split: copy on the left, a framed chart on the right. The frame has a neatline with tick marks, a north arrow and a 50 m scale bar worked out from the ride's real length. Below it is a ride legend with top speed, distance, turns and pop-up.
- Faint depth contours behind the hero. They're decoration only, with no numbers.
- Bands: paper hero, white story, navy product studio, paper and white data sections, navy finale and footer.
- The ride replay is a navy screen set into a white section, like the app on a phone.
- Panels have a 1px navy neatline; buttons and inputs have a 2px radius; there are no shadows.

## Motion

Same as version A (see DESIGN.md).
