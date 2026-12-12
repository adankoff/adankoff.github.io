import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// VITE_VARIANT picks the slide list: "generic" (default) or another folder in src/variants/,
// such as "leasing". Every variant is client-neutral: fictional names only.
const variant = process.env.VITE_VARIANT || "generic";

export default defineConfig({
  base: "/training/claude-101/",
  plugins: [react()],
  resolve: { alias: { "@variant": fileURLToPath(new URL(`./src/variants/${variant}`, import.meta.url)) } },
  build: { outDir: "../../training/claude-101", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5190, strictPort: true },
});
