# archelon.sh

The Archelon website: one static page built with [Astro](https://astro.build), served from a
Cloudflare Worker (static assets plus a small redirect) at https://archelon.sh.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run deploy    # build and publish with Wrangler (needs `npx wrangler login`)
```

- `src/pages/index.astro`: the page. `src/site.ts`: repo links and theme colours.
- `src/components/`: `PixelHero` (the hero's live pixel grid: the swimming turtle, its
  glow and bubbles, the swells, pointer light and click ripples), the logo that scatters,
  window-framed screenshots and the copy-to-clipboard command.
- `src/scripts/pixels.ts`: headings that resolve out of blocks, screenshots that sharpen
  from a mosaic, and the blocky scroll-progress line. Reduced motion turns all of it off.
- `src/styles/global.css`: colours, type, buttons and panels. One accent colour
  (`--accent`, the Themes picker) drives everything, the pixels included.
- `public/fonts/`: IBM 3270 and Terminus, subset for the web (licences in `LICENSES.txt`).
- `wrangler.jsonc`: the Worker, with archelon.sh as its home; `worker/index.js` redirects
  www.archelon.sh and the old archy47.com (+ www) there.
