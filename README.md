# Conrad Challenge 2026–2027 — team website

Single-page team website for our Conrad Challenge entry:
**Recombinant Human Metallothionein (MT2A) Protein-Mediated Copper Recovery System.**

Live site: **https://andongju0807.github.io/conrad-copper/**

This is the link to give the judges in the Award Force portal. The page carries
`<meta name="robots" content="noindex, nofollow">`, so search engines leave it alone
while anyone with the link can still open it — which is what the Conrad rules allow.

GitLab copy: **https://gitlab.com/dj01090019386/conrad-copper**, published with GitLab Pages at
**https://conrad-copper-c19dc3.gitlab.io/** (built by `.gitlab-ci.yml`). GitHub is the
source of truth: `.github/workflows/sync-to-gitlab.yml` pushes every branch and tag to GitLab
(force push, so anything changed only on GitLab is overwritten). It needs a repository secret
`GITLAB_TOKEN` — a GitLab personal access token with the `write_repository` scope.

## What is in here

| Path | What it is |
|---|---|
| `index.html` | The whole site — markup, styles, animations and both data figures, in one file |
| `assets/images/` | Photographic and 3D illustration images (see the disclosure note below) |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

There is no build step and no dependency. Open `index.html` in a browser, or serve the
folder with any static file server.

## Before submitting the link

- [ ] **Replace the placeholder team name.** The site currently reads `CUPRION`.
      It appears in `<title>`, the meta description, the header logo, the Brand section
      and the footer of `index.html`.
- [ ] Paste the live Pages URL above into the Award Force submission.
- [ ] Re-check the Sources section once Day 2 and Day 3 results are in.

## Editing

Everything is in `index.html`. Useful anchors:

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
