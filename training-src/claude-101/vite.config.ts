import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds straight into the site folder GitHub Pages serves (/training/claude-101/).
export default defineConfig({
  base: "/training/claude-101/",
  plugins: [react()],
  build: { outDir: "../../training/claude-101", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5190, strictPort: true },
});
