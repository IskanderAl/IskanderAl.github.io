# iskanderal.github.io

Personal card site of Iskander Alshinbayev. Vite + React 19 + TypeScript, built with
[Evangelion UI](https://www.ff.bio/ui/evangelion) components (MIT).

## Commands

    npm ci
    npm run dev      # http://127.0.0.1:5173, bound to localhost only
    npm run build    # static output in dist/

## Where things live

- `src/content.ts` — all page copy: name, tiles, capabilities, record, contacts.
- `public/ident.jpg` + `src/identMap.ts` — the ident card portrait, shipped as shuffled tiles and
  reassembled on a canvas. Rebuild both with
  `python -I tools/scramble-portrait.py art/portrait-styled.jpg [left top right bottom]`.
  The source picture stays in `art/` (git-ignored); never commit the original photo.
- `src/seo.ts` — what search engines and AI crawlers read, generated from `content.ts` at build time:
  meta tags and schema.org JSON-LD, a plain-HTML copy of the page inside `#root`, `llms.txt`,
  `sitemap.xml`, `robots.txt`. Set `profile.siteUrl` in `content.ts` to the real public address.
- `src/site.css` — page layout and the diagonal portrait mask.
- `src/components/evangelion/` — kit sources copied from the registry (`https://www.ff.bio/r/eva-*.json`).
  `fonts.ts` is replaced with a stub: fonts are self-hosted in `public/fonts`.

## Files kept for AzogCorp

`public/app-ads.txt` and `public/privacy.html` belong to the AzogCorp studio site, which used to live
at this address and now sits at `/azogcorp/` (its own repository). The BoxofBox store listing and the
ad network read them at the root of this host, so do not remove or rename them.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
Enable it once: Settings → Pages → Source → GitHub Actions.

## Notes

- Only the Original theme is wired up; Modern and Mono need the Geist fonts.
- The kanji font is subset to the glyphs used on the page; new kanji need a new subset.
- CSP allows inline styles (`style-src 'unsafe-inline'`) because the kit sets CSS variables via `style` attributes.
- Fonts (SIL OFL 1.1): League Gothic, Barlow Condensed, Share Tech Mono, Shippori Mincho B1, Oswald.
