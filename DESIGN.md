# SurfX design system

SurfX is a sports instrument, so the page should read like one: dark instrument panels and bright paper, sea and sand from the photography, condensed heavy headlines, and real numbers in tabular figures. Signal orange marks the one thing to look at; it is never decoration.

This direction was built from the brand that already existed (Archivo, graphite, signal orange) and the owner's feedback. It was not compared against a library of reference sites.

## Color

Tokens live in `:root` and in the three section themes (`.light`, `.grey`, `.dark`) in `index.html`. Pages use the names, never raw values.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--fg` | `#0e1418` | `#edf1f3` | Headings and body text |
| `--fg2` | `#55636d` | `#9aa8b1` | Ledes, secondary text, table headers |
| `--fg3` | `#5e6b74` | `#81919b` | Captions, axis labels, notes (at least 4.5:1 on its background) |
| `--line` | `#dde2e5` | `#232e36` | Hairlines between rows and sections |
| `--line2` | `#c6ced3` | `#34424c` | Input borders, secondary button outline |
| `--bg` | `#ffffff` (`.light`), `#f2f3f3` (`.grey`) | `#0e1418` | Section background |
| `--panel` | `#ffffff` | `#11181d` | Instrument panels and the shaper form |
| `--accent` | `#f26b2a` | `#f26b2a` | Primary buttons, the ride line, the one highlighted datum. Never body text on white (3:1) |
| `--accent-hi` | `#ff7d40` | `#ff7d40` | Primary button hover |
| `--on-accent` | `#170903` | `#170903` | Text on orange (6.4:1) |
| `--cyan` | `#1fa8b8` | `#1fa8b8` | Second data series (g-force, paddling) |
| `--violet` | `#9b6fe0` | `#9b6fe0` | Third data series only (waiting) |
| error | `#c2410c` | `#ff8a57` | Form errors |

The data colours were checked with the colour-vision validator. Orange, cyan and violet always appear with a label, never as colour alone.

## Typography

One family: **Archivo** variable (weight 100 to 900, width 62% to 125%), self-hosted. Hierarchy comes from width and weight, not from a second typeface.

| Style | Size | Weight / width | Line height | Use |
| --- | --- | --- | --- | --- |
| Display XL | `clamp(64px, 11vw, 176px)` | 740 / 66% | 0.9 | Hero headline |
| Display | `clamp(44px, 6.4vw, 96px)` | 740 / 66% | 0.92 | Section headlines |
| Display S | `clamp(32px, 3.6vw, 52px)` | 700 / 70% | 0.98 | Sub-headlines, pinned overlays |
| Title | 22 to 24px | 640 / 85% | 1.15 | Table and chart titles, FAQ questions |
| Lede | `clamp(18px, 1.5vw, 21px)` | 400 / 100% | 1.5 | First paragraph under a headline |
| Body | 17px (16px on phones) | 400 / 100% | 1.6 | Paragraphs, 52 to 62 characters per line |
| Small | 14px | 400 / 100% | 1.45 | Notes and captions |
| Label | 13px | 500 / 100% | 1.3 | Readout and axis labels, sentence case |
| Figure | `clamp(30px, 3vw, 46px)` | 600 / 72% | 1 | Readouts and KPIs, always `tabular-nums` |

Headlines use `text-wrap: balance`, paragraphs `text-wrap: pretty`. No all-caps labels and no eyebrow text above headings.

## Spacing and layout

- 8px base: 8, 16, 24, 32, 48, 64, 96.
- Sections: `clamp(88px, 11vw, 168px)` top and bottom.
- Content width 1320px, side gutter `max(5vw, 20px)`, 12-column grid with a 24px gap.
- Content is left-aligned. Headlines sit on the left; supporting text and data on the right or below.
- Bands alternate dark and light so each part of the story has its own room.

## Shape and depth

- Radius: 2px on buttons, inputs and chips; 0 on panels, tables and images.
- No drop shadows. Depth comes from the band colour and 1px hairlines. The only shadow-like effect is the blurred header backdrop.

## Components

- **Primary button**: orange, `--on-accent` text, 50px tall (40px in the header). Hover lightens it to `--accent-hi`; press scales to 0.96; focus shows a 2px orange outline.
- **Secondary button**: transparent with a 1px `--line2` inset outline that turns `--fg` on hover.
- **Input**: 50px tall, 1px `--line2` border that turns orange on focus. There's always a label, visible or screen-reader only.
- **Instrument panel**: `--panel` background, 1px `--line` border, a top bar with the ride name and clock, then readouts in a grid separated by hairlines.
- **Readout**: a label above a Figure, with the unit in Small next to the number.
- **Comparison table**: hairline rows, the SurfX column marked by a 2px orange rule on top, plain words in both columns (no tick icons).
- **Navigation**: fixed header that hides while you scroll down, returns when you scroll up, and turns white over light sections.

## Imagery

- The aerial of the break, with GPS tracks drawn on top as SVG so they stay sharp.
- Product images are concept renders and are labelled "Concept render".
- Charts and diagrams are SVG drawn in the page. Example data is labelled as example data, and illustrations are labelled as illustrations.
- No icon set: chevrons and sort arrows are drawn in CSS. No emoji and no stock photos.

## Motion

- Scroll-linked motion is tied to content: the product orbit, the Core cutaway, the ride replay and the exploded view.
- Entrances: headlines rise line by line from a mask; other blocks fade in. Everything eases out with `cubic-bezier(.16, 1, .3, 1)`.
- Interface feedback takes 160ms or less.
- With reduced motion on, everything is shown in its final state.
