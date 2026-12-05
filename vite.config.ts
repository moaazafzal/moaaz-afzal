import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://moaazafzal.github.io/moaaz-afzal/ (GitHub Pages project site).
export default defineConfig({
  base: "/moaaz-afzal/",
  plugins: [react()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules/three")) return "three";
          if (id.includes("node_modules/gsap") || id.includes("node_modules/lenis")) return "motion";
        },
      },
    },
  },
});
