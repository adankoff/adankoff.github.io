import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// VITE_VARIANT picks the slide list from a folder in src/variants/ ("generic" by default).
// Every variant uses fictional names only.
const variant = process.env.VITE_VARIANT || "generic";

export default defineConfig({
  base: "/training/claude-101/",
  plugins: [
    react(),
    // The generic course is public and indexed; every other variant keeps index.html's noindex.
    {
      name: "robots-by-variant",
      transformIndexHtml: (html) => (variant === "generic" ? html.replace(/\s*<meta name="robots"[^>]*>/, "") : html),
    },
  ],
  resolve: { alias: { "@variant": fileURLToPath(new URL(`./src/variants/${variant}`, import.meta.url)) } },
  build: { outDir: "../../training/claude-101", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5190, strictPort: true },
});
