import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/training/claude-401/",
  plugins: [react()],
  build: { outDir: "../../training/claude-401", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5401, strictPort: true },
});
