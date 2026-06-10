import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.glb"],
  resolve: {
    alias: {
      "hls.js": fileURLToPath(new URL("./src/empty-module.ts", import.meta.url)),
    },
  },
});
