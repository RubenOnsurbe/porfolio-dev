import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import vercel from "@astrojs/vercel/serverless";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: 'https://www.rohdev.es',
  output: 'hybrid',
  adapter: vercel({ maxDuration: 60 }),
  integrations: [tailwind(), icon(), sitemap()]
});