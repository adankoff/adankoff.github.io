import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/training/claude-201/",
  plugins: [react()],
  build: { outDir: "../../training/claude-201", emptyOutDir: true },
  server: { host: "127.0.0.1", port: 5201, strictPort: true },
});
