import { defineConfig } from "astro/config";
import pagefind from 'astro-pagefind';
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import remarkBilingual from "./src/plugins/remark-bilingual.mjs";

export default defineConfig({
  site: "https://pailab.io",
  integrations: [mdx(), sitemap(), pagefind()],
  // No adapter: plain static output in dist/, deployed to GitHub Pages by
  // .github/workflows/deploy.yml (custom domain from public/CNAME).
  markdown: {
    remarkPlugins: [remarkBilingual],
  },
});
