# Vi Issue Sheet

A one-page customer request sheet to show at a Vi store instead of explaining the same five issues at every counter.

**Live:** https://viissue.aicorelab.in

## What it covers

1. Verify the PUK shared by a Vi executive (`27118753`) before using it.
2. Remove the SIM lock and PUK lock permanently.
3. Check the SIM for any issues on record.
4. Transfer SIM ownership — documents, process, timeline.
5. Set up family data borrowing — steps and activation.

Design follows a Ghost-style editorial system (hairline rules, generous spacing, restrained red accent), with a light default and a dark toggle. It is responsive, printable to A4, and has a "before I leave" checklist.

## Stack

- Static HTML/CSS/JS, self-hosted Inter + Instrument Serif (no third-party font calls)
- Docker (`nginx:alpine`) built by Dokploy on the Oracle VPS
- Caddy terminates TLS and proxies to Dokploy's Traefik (`127.0.0.1:8444`)
- DNS: Cloudflare `A` record, DNS-only
- Analytics: Rybbit site `5` + Umami website `b6646ebf-0134-4440-b9d7-693491aaaeb8`

## Files

| File | Purpose |
|---|---|
| `index.html` | the page (all CSS/JS inline) |
| `assets/fonts/` | self-hosted woff2 fonts |
| `og-card.png` / `og-card.html` | 1200×630 preview card and its source |
| `Dockerfile`, `nginx.conf` | static image with caching rules |
| `robots.txt`, `sitemap.xml`, `favicon.svg` | crawler + icon basics |

## Releasing

The Dokploy app is `E6a8hFI_DXLBmI8UxrpOu` in project `vi-issues`.

```bash
git add -A && git commit -m "change" && git push origin main
# then trigger the Dokploy deployment for that commit
```

Local preview: serve the folder (`python3 -m http.server`) — no build step.
Dark preview: append `?theme=dark`. Print preview: `Ctrl/Cmd + P` (3 pages, A4).

> `og-card.png` is rendered from `og-card.html` with headless Chrome at 1200×630.
> Regenerate it whenever the card copy changes, before releasing.
