import { defineConfig } from "vite";
import { resolve } from "node:path";

const entry = process.env.OBLIVION_ENTRY ?? "ha-oblivion";
const input =
  entry === "oblivion-fonts"
    ? resolve(__dirname, "src/oblivion-fonts.ts")
    : resolve(__dirname, "src/index.ts");

export default defineConfig({
  build: {
    lib: {
      entry: input,
      formats: ["es"],
      fileName: () => `${entry}.js`,
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
    sourcemap: false,
    emptyOutDir: entry === "ha-oblivion",
    target: "es2022",
  },
});
