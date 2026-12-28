# Vi Issue Sheet

A one-page customer request sheet to show at a Vi store instead of explaining the same five asks at every counter. English and Marathi, light and dark, screen and A4 print.

**Live:** https://viissue.aicorelab.in

## What it asks for

1. Verify the PUK shared by a Vi executive (`27118753`) before it is used.
2. Remove the SIM lock and PUK lock permanently.
3. Check the SIM for any issues on record.
4. Transfer SIM ownership — documents, channel, timeline, reference.
5. Set up family data borrowing — steps, approvals, charges, activation.

The copy is deliberately minimal: hero, five one-line asks with short bullets, a tick-list, and three fields for the store to fill in. A staff member can scan all five in under a minute.

## Design

Built on **Ghost's Shade design system**, taken from the real source in
[`tryghost/ghost`](https://github.com/tryghost/ghost) (`clients/shade`), not from a blog post:

- `1rem = 10px` (Admin's `html { font-size: 62.5% }`), 4px spacing unit
- Inter variable pinned to `opsz 14`, Ghost's font features, 14px document prose
- Ghost's page-title recipe (28–44px / 500 / −0.03em / 1.15), 22px h2, 17px h3
- Hairline dividers, flat cards (8px radius), pill controls, one black primary action
- Shade's light and dark semantic tokens; Vi red is Ghost's own `red-600` used as the brand mark
- 150ms `cubic-bezier(.2,0,0,1)` state transitions, reduced-motion honoured

The extraction notes with file paths and exact values are in
[`research/ghost-design-system.md`](research/ghost-design-system.md).

**Fonts** are self-hosted: Inter variable (from Ghost's admin assets) and Noto Sans Devanagari
(Marathi only, 120 KB, loaded on demand).

## Language

English is the default. The `English / मराठी` switch in the top bar swaps every visible string,
the page title, meta description, ARIA labels and `html lang`, and remembers the choice.
`?lang=mr` opens Marathi directly.

## Print

`Ctrl/Cmd + P` produces a two-page A4 handout, always in the light palette:
page 1 is the five asks with the PUK panel; page 2 is the "before I leave" checklist,
handwriting fields, and 12 ruled lines for notes.

## Stack

- Static HTML/CSS/JS; no runtime framework or third-party font calls
- Docker (`nginx:alpine`) built by Dokploy on the Oracle VPS
- Caddy terminates TLS and proxies to Dokploy's Traefik (`127.0.0.1:8444`)
- DNS: Cloudflare `A` record, DNS-only
- Analytics: Rybbit site `5` + Umami website `b6646ebf-0134-4440-b9d7-693491aaaeb8`

## Files

| File | Purpose |
|---|---|
| `index.html` | the page, generated from the template + copy JSON |
| `assets/site.css` | the Shade token layer and all components |
| `assets/app.js` | theme, language, PUK copy, checklist |
| `assets/copy.js` | English + Marathi dictionary (generated) |
| `assets/fonts/` | self-hosted woff2 fonts |
| `research/marathi-minimal.json` | single source of truth for both languages |
| `research/page.template.html` | markup with `{{key}}` copy slots |
| `research/render.py` | renders `index.html` + `assets/copy.js` from the JSON |
| `research/minimal-copy.md`, `research/ghost-design-system.md` | copy and design rationale |
| `og-card.png` / `og-card.html` | 1200×630 preview card and its source |
| `Dockerfile`, `nginx.conf` | static image with caching rules |
| `robots.txt`, `sitemap.xml`, `favicon.svg` | crawler + icon basics |

## Editing copy

Edit `research/marathi-minimal.json`, then:

```bash
python3 research/render.py
```

This writes `index.html` and `assets/copy.js` together, so the inline English and the toggle
dictionary cannot drift. Never hand-edit translated strings in `index.html`.

## Releasing

The Dokploy app is `E6a8hFI_DXLBmI8UxrpOu` in project `vi-issues`.

```bash
git add -A && git commit -m "change" && git push origin main
# then trigger the Dokploy deployment for that commit
```

Local preview: `python3 -m http.server` — no runtime build step.
Dark preview: `?theme=dark`. Marathi preview: `?lang=mr`.

> `og-card.png` is rendered from `og-card.html` with headless Chrome at 1200×630.
> Regenerate it whenever the card copy changes, before releasing.
