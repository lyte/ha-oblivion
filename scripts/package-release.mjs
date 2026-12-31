#!/usr/bin/env node
import { cpSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
mkdirSync(join(dist, "fonts"), { recursive: true });
for (const file of readdirSync(join(root, "fonts"))) {
  cpSync(join(root, "fonts", file), join(dist, "fonts", file));
}
if (!existsSync(join(dist, "ha-oblivion.js"))) {
  throw new Error("dist/ha-oblivion.js missing; run vite build first");
}
execSync(`cd "${dist}" && zip -r ha-oblivion.zip ha-oblivion.js oblivion-fonts.js fonts`, {
  stdio: "inherit",
});
if (!existsSync(join(dist, "oblivion-fonts.js"))) {
  throw new Error("dist/oblivion-fonts.js missing");
}
console.log("Packed dist/ha-oblivion.zip");
