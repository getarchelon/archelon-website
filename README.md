# archelon.sh

The Archelon website: one static page built with [Astro](https://astro.build), served from a
Cloudflare Worker (static assets plus a small redirect) at https://archelon.sh.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run deploy    # build and publish with Wrangler (needs `npx wrangler login`)
```

- `src/pages/index.astro`: the page. `src/site.ts`: repo links and theme colours.
- `src/components/`: the pixel pieces (logo that scatters, cursor trail, screenshots that
  de-pixelate, copy-to-clipboard command).
- `src/styles/global.css`: colours, pixel fonts, buttons and panels, following the desktop's
  `archelon-style pixel` look. One accent colour (`--accent`) drives everything.
- `public/fonts/`: IBM 3270 and Terminus, subset for the web (licences in `LICENSES.txt`).
- `wrangler.jsonc`: the Worker, with archelon.sh as its home; `worker/index.js` redirects
  www.archelon.sh and the old archy47.com (+ www) there.
