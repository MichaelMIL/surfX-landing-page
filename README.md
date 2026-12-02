# SurfX landing page

A single static page that collects waitlist signups into a Google Sheet. It has no build step and no framework: upload the folder and it works.

## What's in the folder

| File | What it is |
| --- | --- |
| `index.html` | The landing page. Settings are at the top of the `<script>` near the end |
| `DESIGN.md` | The design system: colours and their roles, type scale, spacing, components and motion rules. New sections should follow it |
| `theme-b.html`, `DESIGN-b.md`, `mount-seq-b/` | Version B, "Chart": the same page in a light nautical-chart theme, its design notes, and the product frames tinted for it. Not indexed by search engines |
| `theme-c.html`, `DESIGN-c.md` | Version C, "Riptide": a simulation-led version with a live 3D wave hero, product orbit, Core cutaway, a ride replay with board attitude gauges, session clock and wave tickets. Not indexed by search engines |
| `js/wave-sim.js`, `js/three.module.min.js`, `hero-c.webp` | The live 3D wave for version C, three.js (MIT licence, see `js/THREE-LICENSE.txt`), and the still image shown before it starts or when WebGL isn't available |
| `mount-seq-c/`, `fonts/bricolage.woff2` | Product frames tinted for version C, and its headline font (Bricolage Grotesque, SIL Open Font License) |
| `theme-d.html`, `DESIGN-d.md` | Version D, "Kelp": a 3D board that banks through ride 7 with live readouts, the whole session drawn from above, the pop-up detector, plus the product orbit, Core cutaway, replay and exploded view. Not indexed by search engines |
| `js/board-sim.js`, `hero-d.webp`, `mount-seq-d/`, `fonts/gloock.woff2` | Version D's 3D board (uses three.js), its still image, product frames tinted kelp, and its headline font (Gloock, SIL Open Font License) |
| `theme-e.html`, `DESIGN-e.md` | Version E, "Dusk": an instrument-cluster hero (the 3D board with roll, pitch, heading and load gauges), a turn inspector for ride 7, plus the session from above, pop-up detector, product orbit, Core cutaway, replay and exploded view. Not indexed by search engines |
| `hero-e.webp`, `mount-seq-e/`, `fonts/unbounded.woff2` | Version E's still image, product frames tinted plum, and its headline font (Unbounded, SIL Open Font License) |
| `versions.html`, `versions/` | A page for choosing between version A (`index.html`) and versions B, C and D, with preview images. Not linked from the site |
| `beach.webp` | The aerial view of the break behind the hero and the ride replay (the ride tracks are drawn on top in the page, so they stay sharp) |
| `mount-seq/` | 120 frames of the SurfX Mount concept render, played as you scroll through the Mount section. Upload the whole folder |
| `js/lenis.min.js` | Lenis smooth scrolling (MIT licence), self-hosted. It eases mouse-wheel and trackpad scrolling on desktop; phones keep their native scrolling, and visitors who ask for reduced motion get none |
| `core-solid.jpg`, `core-xray.jpg` | The two Core concept renders the scroll cutaway blends between |
| `mount-hero.jpg`, `core-cutaway.jpg` | Still concept renders, used by the ads |
| `privacy.html` | The privacy note linked from the forms |
| `apps-script.gs` | Google Apps Script that saves signups to a Sheet |
| `og-image.jpg` | Link preview image (1200×630) for WhatsApp, Facebook, X, LinkedIn |
| `logo.svg`, `logo-white.svg`, `favicon.svg` | Brand files (the wordmark is outlined, so it needs no font) |
| `fonts/` | Self-hosted Archivo (SIL Open Font License). No Google Fonts requests, which keeps the page GDPR-friendly |
| `graphics/` | Ad creatives: three 1080×1080 squares and one 1080×1920 story |

## Two versions

Signups from both versions go to the same Sheet. The `Page` column shows which one each person used: the main path for version A, `theme-b.html` for version B, `theme-c.html` for version C, `theme-d.html` for version D, `theme-e.html` for version E. To make version B the main page, rename it to `index.html` (keep the old one as `theme-a.html`) and change its `mount-seq-b/` frames path only if you also rename that folder.

## Publish on GitHub Pages

The page is set up for `https://michaelmil.github.io/surfX-landing-page/` (share links, link preview and canonical URL). From this folder in Terminal:

```
git init -b main
git add .
git commit -m "SurfX landing page"
git remote add origin https://github.com/MichaelMIL/surfX-landing-page.git
git push -u origin main
```

Then turn on Pages: in the repo, open Settings > Pages, set Source to "Deploy from a branch", pick `main` and `/ (root)`, and save. With the GitHub CLI, the same thing is `gh api -X POST repos/MichaelMIL/surfX-landing-page/pages -f "source[branch]=main" -f "source[path]=/"`. The site is live a minute or two later. Free Pages needs the repo to be public.

If you move to your own domain later, update `siteUrl`, `og:image`, `og:url` and the canonical link at the top of `index.html`.

## Go live

1. **Check the name first.** Search "SurfX" in trademark classes 9 and 28 (USPTO, EUIPO, WIPO Global Brand Database) before you buy the domain.
2. **Connect the Sheet.** Create a Google Sheet and open Extensions > Apps Script. Paste in `apps-script.gs`, then go to Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone). Copy the `/exec` URL into `CONFIG.endpoint` in `index.html`.
3. **Deploy.** On Cloudflare Pages, go to Create > Pages > Upload assets and drag in the folder. Or drop the folder on Netlify Drop. `graphics/`, `README.md` and `apps-script.gs` don't need uploading.
4. **Add your domain.** Connect it in Cloudflare or Netlify, set `CONFIG.siteUrl`, and change `og:image` in `index.html` to the full URL (`https://yourdomain.com/og-image.jpg`). Social networks only read absolute image URLs.
5. **Add analytics (optional).** Put your GA4 Measurement ID and Meta Pixel ID in `CONFIG`. Once either is set, a small cookie question appears, and nothing loads until the visitor allows it. A signup fires GA4 `generate_lead` and the Pixel's `Lead` event; the survey fires `CompleteRegistration`.
6. **Test.** Sign up with your own email, check that a row appears in the "Signups" tab, then answer the survey and check for a second row. The signup form only asks for an email; the version question (Mount or Core) is the first survey question, so look for it in the survey row.

While `CONFIG.endpoint` is empty, the page runs in preview mode. Signups show a note saying they weren't saved, so a missing connection is easy to spot.

## Scroll animations

Every animation is tied to the content and runs off one scroll loop with no libraries:

- **Hero:** the aerial drifts and the copy lifts away as you scroll. The ride tracks draw in on load.
- **Positioning line:** the words fill in as you read down.
- **Mount:** the section pins, and scrolling turns the camera around the unit while the three captions change.
- **Core:** a cutaway opens over the board to show the unit inside, then labels appear.
- **Ride replay:** on screens at least 861 px wide and 700 px tall, the panel pins and scrolling plays the ride. Smaller screens play it automatically, with a Replay button.
- **Session data:** the numbers count up, the bars grow and the trend lines draw when they come into view.
- **Tech specs:** the cross-section spreads into an exploded view.

Visitors who turn on "reduce motion" in their system settings get a static page with everything visible.

## Edit before launch

- **Concept renders:** the Mount and Core images and the 120-frame orbit are invented designs, labelled "Concept render" on the page. Swap in your real product as soon as you can. The render scene (three.js) can be re-run with a CAD model of the real unit.
- **Example data:** the ride replay, the session numbers, the charts and the waves table all use one made-up session (14 waves, ride 7 is 142 m in 24 s at 31.4 km/h), labelled as example data. The numbers live in the `WAVES`, `SPEED`, `GF`, `SPLIT` and `WEEKS` arrays at the top of the script. Swap in a real session export when you have one.
- **Tech specs section:** shows the components and a schematic cross-section. If you plan to file a patent, check that this level of detail is OK to publish first, or cut the section down to the spec table.
- **Footer:** "Designed and built in Israel" is easy to change.
- **Privacy note:** add your legal name or company and a contact address. This isn't legal advice; check the wording if you're unsure.
- **Version names:** "SurfX Mount" and "SurfX Core" are working names.

## Track every link with UTM tags

Add these to the page URL so the Sheet shows which channel each signup came from:

```
?utm_source=instagram&utm_medium=paid&utm_campaign=round1&utm_content=ad-a
?utm_source=reddit&utm_medium=organic&utm_campaign=launch&utm_content=r-surfing
?utm_source=whatsapp&utm_medium=share&utm_campaign=launch
```

## Ad creatives (graphics/)

| File | Use |
| --- | --- |
| `ad-a-wave-map-1080.png` | Creative A, "See every wave you caught": Feed, square |
| `ad-b-turns-1080.png` | Creative B, "How hard did you really turn?": Feed, square. Uses example speed and g-force data, so only run it if turn analysis works on the prototype |
| `ad-c-built-in-1080.png` | Creative C, "Built into your next board": Feed, square |
| `ad-d-mount-1080.png` | Creative D, "Every wave, measured." with the Mount render: Feed, square |
| `ad-a-wave-map-story.png` | Creative A for Stories and Reels, 1080×1920 |

Real water footage of the prototype will beat any static graphic. Use these to test the messages, then put the winning message on a video.
