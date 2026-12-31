#!/usr/bin/env node
/**
 * Generate HA theme YAML and card CSS tokens from tokens/tokens.json.
 * Author: futuristicvlad
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

function mix(a, b, t) {
  const pa = a.replace("#", "");
  const pb = b.replace("#", "");
  const na = parseInt(pa, 16);
  const nb = parseInt(pb, 16);
  const ch = (shift) => {
    const va = (na >> shift) & 255;
    const vb = (nb >> shift) & 255;
    return Math.round(va + (vb - va) * t)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

function palette(cyan, dark) {
  if (dark) {
    return {
      "05": mix(cyan, "#000000", 0.88),
      10: mix(cyan, "#000000", 0.78),
      20: mix(cyan, "#000000", 0.62),
      30: mix(cyan, "#000000", 0.42),
      40: cyan,
      50: mix(cyan, "#ffffff", 0.18),
      60: mix(cyan, "#ffffff", 0.34),
      70: mix(cyan, "#ffffff", 0.5),
      80: mix(cyan, "#ffffff", 0.66),
      90: mix(cyan, "#ffffff", 0.82),
      95: mix(cyan, "#ffffff", 0.91),
    };
  }
  return {
    "05": mix(cyan, "#000000", 0.72),
    10: mix(cyan, "#000000", 0.58),
    20: mix(cyan, "#000000", 0.4),
    30: mix(cyan, "#000000", 0.2),
    40: cyan,
    50: mix(cyan, "#ffffff", 0.16),
    60: mix(cyan, "#ffffff", 0.32),
    70: mix(cyan, "#ffffff", 0.48),
    80: mix(cyan, "#ffffff", 0.64),
    90: mix(cyan, "#ffffff", 0.8),
    95: mix(cyan, "#ffffff", 0.9),
  };
}

function blueprint(mode) {
  const m = tokens.modes[mode];
  const cross = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><path d='M80 76v8M76 80h8' stroke='${m.cross}' stroke-width='1'/></svg>`,
  );
  return [
    m.bg,
    `url("data:image/svg+xml,${cross}")`,
    `linear-gradient(${m.gridFine} 1px, transparent 1px)`,
    `linear-gradient(90deg, ${m.gridFine} 1px, transparent 1px)`,
  ].join(", ");
}

function yamlQuote(v) {
  return `"${String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function modeVars(modeKey, isDark) {
  const m = tokens.modes[modeKey];
  const pal = palette(m.cyan, isDark);
  const vars = {
    "primary-color": m.cyan,
    "accent-color": m.mint,
    "dark-primary-color": mix(m.cyan, "#000000", 0.25),
    "darker-primary-color": mix(m.cyan, "#000000", 0.45),
    "light-primary-color": mix(m.cyan, "#ffffff", 0.45),
    "primary-background-color": m.bg,
    "secondary-background-color": m.panel2,
    "card-background-color": m.panel,
    "clear-background-color": m.panel,
    "primary-text-color": m.ink,
    "secondary-text-color": m.ink2,
    "text-primary-color": m.textOnPrimary,
    "disabled-text-color": m.ink3,
    "divider-color": m.line,
    "outline-color": m.lineStrong,
    "error-color": m.alert,
    "warning-color": m.alertHi,
    "success-color": m.mint,
    "info-color": m.cyan,
    "disabled-color": m.silver,
    "state-icon-color": m.ink2,
    "state-active-color": m.cyan,
    "state-inactive-color": m.ink3,
    "state-unavailable-color": m.silver,
    "state-light-active-color": m.cyan,
    "state-switch-active-color": m.cyan,
    "state-lock-locked-color": m.mint,
    "state-lock-unlocked-color": m.alert,
    "state-binary_sensor-active-color": m.cyan,
    "state-climate-heat-color": m.alert,
    "state-climate-cool-color": m.cyan,
    "sidebar-background-color": m.sidebar,
    "sidebar-text-color": m.ink2,
    "sidebar-icon-color": m.ink3,
    "sidebar-selected-text-color": m.cyan,
    "sidebar-selected-icon-color": m.cyan,
    "app-header-background-color": m.header,
    "app-header-text-color": m.ink,
    "app-header-border-bottom": `1px solid ${m.line}`,
    "app-header-backdrop-filter": "none",
    "ha-card-background": m.panel,
    "ha-card-border-radius": tokens.geometry.radius,
    "ha-card-border-width": "1px",
    "ha-card-border-color": m.line,
    "ha-card-box-shadow": "none",
    "ha-card-backdrop-filter": "none",
    "ha-card-header-color": m.ink,
    "ha-font-family-body": tokens.fonts.body,
    "ha-font-family-heading": tokens.fonts.body,
    "ha-font-family-code": tokens.fonts.code,
    "ha-font-family-longform": tokens.fonts.body,
    "lovelace-background": `${blueprint(modeKey)} 0 0 / auto, 160px 160px, 40px 40px, 40px 40px`,
    "ha-panel-background": m.bg,
    "oblivion-grid-color": m.gridFine,
    "oblivion-bracket-color": m.bracket,
    "oblivion-lite": m.lite ? "1" : "0",
    "oblivion-ink": m.ink,
    "oblivion-ink-2": m.ink2,
    "oblivion-ink-3": m.ink3,
    "oblivion-cyan": m.cyan,
    "oblivion-mint": m.mint,
    "oblivion-alert": m.alert,
    "oblivion-alert-hi": m.alertHi,
    "oblivion-silver": m.silver,
    "oblivion-panel": m.panel,
    "oblivion-panel-2": m.panel2,
    "oblivion-line": m.line,
    "oblivion-line-strong": m.lineStrong,
    "oblivion-cyan-tint": m.cyanTint,
    "oblivion-mint-tint": m.mintTint,
    "oblivion-alert-tint": m.alertTint,
    "oblivion-silver-tint": m.silverTint,
    "oblivion-badge-bg": m.badgeBg,
    "oblivion-cell-off": m.cellOff,
    "oblivion-bracket-far": m.bracketFar,
    "oblivion-glow": m.glow ? "1" : "0",
    "energy-solar-color": m.mint,
    "energy-grid-consumption-color": m.silver,
    "energy-battery-out-color": m.cyan,
    "rgb-primary-text-color": hexToRgb(m.ink),
    "rgb-card-background-color": hexToRgb(m.panel),
  };
  for (const [step, value] of Object.entries(pal)) {
    vars[`ha-color-primary-${step}`] = value;
  }
  return vars;
}

function dumpTheme(name, darkKey, lightKey) {
  const lines = [`${name}:`, "  modes:", "    dark:"];
  for (const [k, v] of Object.entries(modeVars(darkKey, true))) {
    lines.push(`      ${k}: ${yamlQuote(v)}`);
  }
  lines.push("    light:");
  for (const [k, v] of Object.entries(modeVars(lightKey, false))) {
    lines.push(`      ${k}: ${yamlQuote(v)}`);
  }
  return lines.join("\n");
}

const yaml = [
  "# Generated from tokens/tokens.json. Do not edit by hand.",
  "# Author: futuristicvlad",
  dumpTheme("Oblivion", "dark", "day"),
  dumpTheme("Oblivion Lite", "liteDark", "liteDay"),
  "",
].join("\n");

mkdirSync(join(root, "themes"), { recursive: true });
writeFileSync(join(root, "themes/ha-oblivion.yaml"), yaml);

function cssBlock(modeKey) {
  const m = tokens.modes[modeKey];
  return `
    --oblivion-bg: ${m.bg};
    --oblivion-panel: ${m.panel};
    --oblivion-panel-2: ${m.panel2};
    --oblivion-ink: ${m.ink};
    --oblivion-ink-2: ${m.ink2};
    --oblivion-ink-3: ${m.ink3};
    --oblivion-cyan: ${m.cyan};
    --oblivion-mint: ${m.mint};
    --oblivion-alert: ${m.alert};
    --oblivion-alert-hi: ${m.alertHi};
    --oblivion-silver: ${m.silver};
    --oblivion-line: ${m.line};
    --oblivion-line-strong: ${m.lineStrong};
    --oblivion-grid-color: ${m.gridFine};
    --oblivion-bracket-color: ${m.bracket};
    --oblivion-bracket-far: ${m.bracketFar};
    --oblivion-cyan-tint: ${m.cyanTint};
    --oblivion-mint-tint: ${m.mintTint};
    --oblivion-alert-tint: ${m.alertTint};
    --oblivion-silver-tint: ${m.silverTint};
    --oblivion-badge-bg: ${m.badgeBg};
    --oblivion-cell-off: ${m.cellOff};
    --oblivion-lite: ${m.lite ? "1" : "0"};
    --oblivion-glow: ${m.glow ? "1" : "0"};
  `;
}

const css = `/* Generated from tokens/tokens.json. Author: futuristicvlad */
:host, :root {
  --oblivion-font: ${tokens.fonts.body};
  --oblivion-mono: ${tokens.fonts.code};
  --oblivion-radius: ${tokens.geometry.radius};
  --oblivion-bracket: ${tokens.geometry.bracket};
}
${cssBlock("dark")}
`;

mkdirSync(join(root, "src/generated"), { recursive: true });
writeFileSync(
  join(root, "src/generated/tokens.ts"),
  `/* Generated from tokens/tokens.json. Author: futuristicvlad */\nexport const TOKENS = ${JSON.stringify(tokens, null, 2)} as const;\nexport const FALLBACK_CSS = ${JSON.stringify(css)};\n`,
);

console.log("Generated themes/ha-oblivion.yaml and src/generated/tokens.ts");
