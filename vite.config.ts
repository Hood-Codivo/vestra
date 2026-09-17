import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Default "assets" collides with the app's own /assets route: on a hard
    // refresh, some static hosts match the real dist/assets/ directory before
    // falling back to index.html, serving a raw JS chunk instead of the app.
    assetsDir: "static",
  },
});
