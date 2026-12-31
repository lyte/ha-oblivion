#!/usr/bin/env node
/**
 * Local Marketplace/HACS-style checks that work on a private repository.
 * The official hacs/action refuses private repos.
 * Author: futuristicvlad
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];

function need(path, label = path) {
  if (!existsSync(join(root, path))) errors.push(`Missing ${label}`);
}

need("hacs.json");
need("README.md");
need("LICENSE");
need("themes/ha-oblivion.yaml");
need("dist/ha-oblivion.js");
need("dist/ha-oblivion.zip");

const hacs = JSON.parse(readFileSync(join(root, "hacs.json"), "utf8"));
if (!hacs.name) errors.push("hacs.json needs a name");
if (hacs.filename !== "ha-oblivion.js") errors.push("hacs.json filename should be ha-oblivion.js");
if (!hacs.homeassistant) errors.push("hacs.json needs a minimum Home Assistant version");

const theme = readFileSync(join(root, "themes/ha-oblivion.yaml"), "utf8");
if (theme.includes("!include") || theme.includes("!secret")) {
  errors.push("Theme YAML must not use !include or !secret");
}
if (!theme.includes("Oblivion:") || !theme.includes("Oblivion Lite:")) {
  errors.push("Theme file must define Oblivion and Oblivion Lite");
}
if (!theme.includes("modes:")) errors.push("Theme file must define modes");

const readme = readFileSync(join(root, "README.md"), "utf8");
if (!/!\[[^\]]*\]\([^)]+\.(png|jpg|jpeg|webp|gif)\)/i.test(readme)) {
  errors.push("README must include screenshots");
}
if (!readme.includes("futuristicvlad")) errors.push("README must credit futuristicvlad");

const themeFiles = readdirSync(join(root, "themes")).filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"));
if (!themeFiles.length) errors.push("themes/ must contain a YAML theme file");

if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
console.log("Marketplace-style validation passed");
