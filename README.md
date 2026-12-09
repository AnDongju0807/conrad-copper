# Conrad Challenge 2026–2027 — team website

Single-page team website for our Conrad Challenge entry:
**Recombinant Human Metallothionein (MT2A) Protein-Mediated Copper Recovery System.**

Live site: **https://andongju0807.github.io/conrad-copper/**

This is the link to give the judges in the Award Force portal. The page carries
`<meta name="robots" content="noindex, nofollow">`, so search engines leave it alone
while anyone with the link can still open it — which is what the Conrad rules allow.

## What is in here

| Path | What it is |
|---|---|
| `index.html`, `assets/build/` | The cinematic site. **Generated** by `site-src/` — do not edit by hand |
| `site-src/` | Source of the cinematic site (Vite + React, GSAP, Lenis, Motion, three.js / React Three Fiber) |
| `classic/index.html` | The previous single-file version, kept as a plain fallback (linked from the footer and from `<noscript>`) |
| `assets/images/` | Original PNG illustrations; `assets/images/web/` holds the WebP copies the site actually loads |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

GitHub Pages still serves the repository root with no build step: the build output is
committed. After changing anything in `site-src/`:

```bash
cd site-src
npm install
npm run build      # writes ../index.html and ../assets/build/
npm run dev        # local preview with hot reload
```

### How the page behaves

- **Cinematic mode** (default): scene-by-scene scroll storytelling. The recovery cycle is a
  pinned scene with a horizontal track; a 3D schematic bead (three.js `WebGPURenderer` with
  TSL node materials, falling back to its WebGL 2 backend) shows LOAD, CAPTURE, RECOVER and
  RELOAD as you scroll. The page background is a GLSL fragment shader on a raw WebGL canvas.
- **Read mode** (header button, or `?read` in the URL): the same content as one plain
  document, with no pins or smooth scroll. Visitors whose system asks for reduced motion
  start here; they can opt in with the **Cinematic** button. The choice is remembered.
- **Pause motion** stops everything that moves on its own (shader, 3D idle motion, grain,
  marquees). Scroll-linked changes still follow the visitor's own scrolling.
- **Index** opens a menu that jumps straight to any of the eleven scenes.
- On low-power devices (phones with narrow screens, 4 or fewer CPU cores, Save-Data) or if
  the shader cannot hold ~25 fps, the background becomes a static image. If 3D cannot start,
  the cycle scene shows the four step illustrations instead.

## Before submitting the link

- [ ] **Replace the placeholder team name.** The site currently reads `CUPRION`.
      Search `site-src/` (`index.html`, `src/App.jsx`, `src/Sections.jsx`, `src/ui.jsx`)
      and `classic/index.html`, then rebuild.
- [ ] Paste the live Pages URL above into the Award Force submission.
- [ ] Re-check the Sources section once Day 2 and Day 3 results are in.

## Editing

Copy lives in `site-src/src/Sections.jsx` and `site-src/src/Cycle.jsx`. Useful anchors:

- `#story` team story — mission, vision, values
- `#model` innovation model — the four-step recovery cycle
- `#evidence` results so far, including the two figures
- `#sources` references and the AI-use disclosure

Two notes for whoever edits the markup:

- The chart rects use the class `cbar`, **not** `bar`. The page header already uses
  `.bar`, and a stylesheet is not scoped to one SVG, so a CSS `height` there silently
  overrides a rect's `height` attribute.
- Do not write an HTML tag name in angle brackets inside a `<style>` block, even in a
  CSS comment — the HTML parser reads it as a tag and swallows the rest of the element.

## Figures and images

**Figures 1 and 2 are drawn in code** from our own project report and data sheet. No
experimental value is rendered as a generated image.

**The images in `assets/images/` are AI-generated illustrations** made for this site
(OpenAI image model, via Codex). They are not photographs of our samples or apparatus
and not structural models of MT2A. This is stated on the page itself in the Sources
section, as the competition's attribution rules require.

The English text of the site was drafted with help from an AI assistant (Anthropic
Claude) working from our own report; all scientific content, measurements and market
figures come from our laboratory work and the cited sources. This is also disclosed on
the page.

## Team

Student researchers Yunwoo Ha · Yugeon Seok · Minhee Kim
Supervisor Dongju An, Ph.D. — IRISEDU STEM Research, Republic of Korea
