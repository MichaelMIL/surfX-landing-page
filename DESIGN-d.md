# SurfX design system, version D: "Kelp"

Version D is calm and premium: deep kelp green, salt white, sun yellow for actions and a high-contrast serif for headlines. It's a simulation-led page like C, but its simulations show what the sensor feels: a 3D board banking through ride 7, the whole session drawn from above, and the pop-up being detected.

The direction was chosen to differ from A (graphite instrument), B (daylight chart) and C (ultramarine, 3D wave). It was not compared against a library of reference sites.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--kelp` / dark `--bg` | `#0f2b25` | Dark bands: hero, product, cutaway, replay, session from above |
| dark `--panel` | `#143730` | The replay screen and the hero readout |
| `--salt` / `.grey` bg | `#eef2ee` | Light bands and the pop-up panel |
| `.light` bg | `#ffffff` | Reading bands |
| `--ink` | `#0c1a17` | Text on light (15.8:1 on salt) |
| fg2 / fg3 on light | `#3d524c` / `#55695f` | Secondary text and captions (7.4:1 and 5.2:1 on salt) |
| fg / fg2 / fg3 on dark | `#eef2ee` / `#b9cbc4` / `#93aaa2` | Text on kelp (13.3:1, 8.9:1, 6.1:1) |
| `--sun` | `#f5c518` | Buttons (ink text, 11:1), ride 7, the session clock and the acceleration arrow |
| Light data | `#12896a`, `#c0841a`, `#3a5bd0` | Chart series on white and salt |
| Dark data | `#c09508`, `#38a9d6`, `#e0788f` | Chart series on the kelp replay screen |

Both data palettes pass the colour-vision validator against their backgrounds.

## Typography

- **Headlines:** Gloock (one weight, SIL Open Font License), self-hosted. Sentence case, line height 0.95 to 1. The serif is what sets D apart from the three sans-serif versions.
- **Everything else:** Archivo, with figures at 600 weight, 90% width and tabular numbers.

| Style | Size |
| --- | --- |
| Hero | `clamp(52px, 6.4vw, 104px)` Gloock |
| Section | `clamp(40px, 5vw, 76px)` Gloock |
| Session clock | `clamp(56px, 6vw, 92px)` Gloock in sun yellow |
| Body | 17px / 1.6 Archivo |

## Shape

Panels have an 8px radius and buttons and inputs a 6px radius. There are no shadows. The shaper panel and the comparison column get a sun-yellow top rule.

## Simulations

| Simulation | How it works |
| --- | --- |
| 3D board (hero) | three.js, self-hosted. A surfboard with rocker, a tail pad, fins and the SurfX Mount. It replays ride 7's attitude: yaw from the GPS track's heading, roll from turn rate × speed (atan(v·ω/g)), pitch from acceleration, plus paddling and pop-up phases. A sun-yellow arrow shows the load the unit feels. A live readout shows roll, pitch, yaw and load, with a phase timeline. The camera follows the pointer and scroll. Rendering stops when the hero is off screen. With reduced motion you get one still frame, and without WebGL the still `hero-d.webp` stays |
| Product orbit, Core cutaway | As in the other versions, with frames tinted kelp (`mount-seq-d/`) |
| Ride replay | Pinned and scrubbed by scroll on the aerial map, with live readouts and a chart |
| Session from above | Pinned. Scroll runs the session clock from 0:00 to 2:05. Each wave draws in on the aerial map as its minute arrives, with numbered labels and paddle-backs. Counters for waves, riding time and distance ridden update as you go. Tracks are placed for illustration around the real break |
| Pop-up detector | Scrubbed by scroll. A side view of the board goes from rocking while paddling, to a jolt and nose-drop at the pop-up, to planing while riding, above a vertical-load and pitch chart with the 0.8 s pop-up marked |
| Exploded view, session charts | As in version A, recoloured |
