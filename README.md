# archy47.com

The Archy47 website: one static page built with [Astro](https://astro.build), served from a
Cloudflare Worker (static assets only) at https://archy47.com.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run deploy    # build and publish with Wrangler (needs `npx wrangler login`)
```

- `src/pages/index.astro`: the page. `src/site.ts`: repo links and theme colours.
- `src/components/`: the pixel pieces (logo that scatters, cursor trail, screenshots that
  de-pixelate, copy-to-clipboard command).
- `src/styles/global.css`: colours, pixel fonts, buttons and panels, following the desktop's
  `archy47-style pixel` look. One accent colour (`--accent`) drives everything.
- `public/fonts/`: IBM 3270 and Terminus, subset for the web (licences in `LICENSES.txt`).
- `wrangler.jsonc`: the Worker, with archy47.com and www.archy47.com as custom domains.
