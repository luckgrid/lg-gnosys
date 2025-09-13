// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import markdown from "@lib/markdown/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import robots from "astro-robots";

import { baseUrl, schema } from "./env.config";

// Astro Config
// - Docs - https://docs.astro.build/en/config/
// - Prefetch - https://docs.astro.build/en/guides/prefetch/

export default defineConfig({
	env: {
		schema,
	},
	site: baseUrl,
	integrations: [icon(), mdx(), robots(), sitemap(), solid()],
	prefetch: false,
	markdown,
	vite: {
		// @ts-expect-error
		plugins: [tailwindcss()],
	},
});
