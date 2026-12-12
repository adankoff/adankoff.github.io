import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/training/claude-301/",
  plugins: [react()],
  build: { outDir: "../../training/claude-301", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5301, strictPort: true },
});
