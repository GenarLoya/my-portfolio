import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set `site` to the production URL to emit canonical and og:image tags.
  // site: "https://example.com",
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
});
