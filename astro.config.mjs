import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://g0-portfolio.mapache.work",
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
});
