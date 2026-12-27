import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.PAGES_BASE || "./",
  plugins: [react()],
  optimizeDeps: {
    entries: ["src/**/*.{ts,tsx,js,jsx}"],
    include: ["three165"],
  },
  build: {
    sourcemap: false,
  },
});
