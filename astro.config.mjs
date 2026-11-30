// @ts-check
import { defineConfig } from "astro/config";

// Static site: `astro build` writes dist/, which Wrangler serves as Workers static assets.
export default defineConfig({
  site: "https://archelon.sh",
  output: "static",
  build: { inlineStylesheets: "always" },
});
