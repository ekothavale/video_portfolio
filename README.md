# Video portfolio

A fast, static portfolio for short video journalism, built with [Astro](https://astro.build).
Each project is one Markdown file; the site ships almost no JavaScript, and video
players load only when someone presses play.

## Run it

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static files to dist/
npm run preview   # serve the built site locally
```

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). It's served at https://ekothavale.github.io/video_portfolio/.

Because the site lives under `/video_portfolio/`, internal links and files in `public/`
must go through `withBase()` from `src/lib/url.ts` (e.g. `withBase('/about/')`) rather
than being written as bare `/about/`. Paths in project frontmatter (`preview`, `file`
video IDs) are prefixed automatically.

## Make it yours

1. **Your details:** edit `src/site.ts` (name, tagline, email, links) and set `site` in
   `astro.config.mjs` to your domain.
2. **Replace the sample projects** in `src/content/projects/`. The four included pieces
   are placeholders that all play the same Creative Commons sample video.
3. **Replace the posters** in `src/assets/posters/` with real frames from your work (1920×1080
   JPGs are ideal). Astro generates resized WebP versions at build time.
4. **Restyle** from the tokens at the top of `src/styles/global.css`. Colors, fonts and the
   type scale all live there, with dark-mode values below them.

## Adding a project

Create `src/content/projects/your-slug.md`. The filename becomes the URL (`/work/your-slug/`).

```yaml
---
title: The Seed Library
dek: One or two sentences for the index page and link previews.
date: 2025-06-21
outlet: Where it ran
role: [Director, Camera, Editor]
duration: "8:05"
video:
  provider: vimeo        # vimeo | youtube | mux | cloudflare | file
  id: "123456789"
poster: ../../assets/posters/seed-library.jpg
posterAlt: Describe the frame for screen-reader users.
preview: /previews/seed-library.mp4   # optional hover loop
collaborators:                        # optional
  - { name: Jane Doe, role: Sound }
awards: [Official selection, Some Festival]   # optional
originalUrl: https://outlet.com/story         # optional
featured: false                               # true = full-width at the top
draft: false                                  # true = visible only in `npm run dev`
---

The story behind the piece, in Markdown.
```

The schema in `src/content.config.ts` validates every field, so a missing poster or a
misspelled provider fails the build with a clear message instead of a broken page.

### Video providers

| `provider`   | `id` is…                                   |
| ------------ | ------------------------------------------ |
| `vimeo`      | the number in the Vimeo URL                |
| `youtube`    | the 11-character video ID                  |
| `mux`        | a Mux **playback** ID (not the asset ID)   |
| `cloudflare` | the Cloudflare Stream video UID            |
| `file`       | a path under `public/`, e.g. `/video/x.mp4` |

Embed URLs are built in `src/lib/projects.ts` if you want to change player options.
Use `file` only for short clips; full pieces should be on a streaming host.

### Hover previews

Drop a silent 3–6 second MP4 in `public/previews/` and reference it with `preview:`.
Keep it small (640×360, no audio, about 100–300 KB). One way to cut one with ffmpeg:

```sh
ffmpeg -ss 00:01:12 -t 5 -i master.mov -an -vf "scale=640:-2,fps=24" \
  -c:v libx264 -crf 28 -preset veryfast -movflags +faststart public/previews/slug.mp4
```

Previews don't play for visitors who have reduced motion turned on.

## Project structure

```
src/
  site.ts                  your name, tagline, contact links
  content.config.ts        the project schema
  content/projects/*.md    one file per piece
  assets/posters/          poster frames (optimized at build)
  components/
    LowerThird.astro       the broadcast-style title bars
    ProjectCard.astro      poster + lower third + dek on the index
    VideoPlayer.astro      click-to-load player
  layouts/BaseLayout.astro head tags, Open Graph, header, footer
  lib/projects.ts          sorting, date formatting, embed URLs
  pages/                   index, about, 404, work/[id]
  styles/global.css        design tokens and base styles
public/previews/           hover loops
```

## Deploy

Push to GitHub, then connect the repo to Netlify, Vercel or Cloudflare Pages.
Build command `npm run build`, output directory `dist`. No adapter is needed because
the site is fully static.
