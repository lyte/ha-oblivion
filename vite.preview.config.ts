import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  root: resolve(__dirname, "preview"),
  publicDir: resolve(__dirname, "fonts"),
  server: { port: 4173, host: "127.0.0.1" },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});
