import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  solar?: string;
  battery?: string;
  battery_soc?: string;
  grid?: string;
  home?: string;
  lite?: boolean;
}

@customElement("oblivion-energy-flow")
export class OblivionEnergyFlow extends OblivionCard {
  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "Energy Flow · Ballistic Arcs",
      solar: pool.find((id) => id.includes("solar")) ?? "sensor.solar_power",
      grid: pool.find((id) => id.includes("grid")) ?? "sensor.grid_power",
      battery: pool.find((id) => id.includes("battery")) ?? "sensor.battery_power",
      home: pool.find((id) => id.includes("load") || id.includes("home")) ?? "sensor.home_load",
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        entityField("solar", "sensor"),
        entityField("battery", "sensor"),
        entityField("battery_soc", "sensor"),
        entityField("grid", "sensor"),
        entityField("home", "sensor"),
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  protected render() {
    const c = (this.config ?? {}) as Config;
    const solar = numericState(c.solar ? this.hass?.states[c.solar] : undefined) ?? 0;
    const battery = numericState(c.battery ? this.hass?.states[c.battery] : undefined) ?? 0;
    const grid = numericState(c.grid ? this.hass?.states[c.grid] : undefined) ?? 0;
    const home = numericState(c.home ? this.hass?.states[c.home] : undefined) ?? 0;
    const soc = numericState(c.battery_soc ? this.hass?.states[c.battery_soc] : undefined);
    const W = 680;
    const H = 276;
    const by = H - 56;
    const nodes = [
      { name: "SOLAR", x: 96, val: solar, sub: "PV", col: "var(--ob-mint)" },
      { name: "BATTERY", x: W * 0.37, val: Math.abs(battery), sub: soc === null ? "SoC —" : `${Math.round(soc)}% SoC`, col: "var(--ob-cyan)" },
      { name: "GRID", x: W * 0.63, val: Math.abs(grid), sub: grid >= 0 ? "Import" : "Export", col: "var(--ob-silver)" },
      { name: "HOME", x: W - 96, val: home, sub: "Load", col: "var(--ob-ink)" },
    ];
    const maxP = Math.max(solar, Math.abs(battery), Math.abs(grid), home, 0.2);
    const arcs = [
      { s: 0, d: 3, p: Math.max(0, solar - Math.max(0, -battery)), col: "var(--ob-mint)", lbl: "HOME" },
      { s: 0, d: 1, p: Math.max(0, -battery) > 0 ? Math.min(solar, Math.max(0, -battery)) : 0, col: "var(--ob-mint)", lbl: "CHG" },
      { s: 1, d: 3, p: Math.max(0, battery), col: "var(--ob-cyan)", lbl: "HOME" },
      { s: 2, d: 3, p: Math.max(0, grid), col: "var(--ob-silver)", lbl: grid >= 0 ? "GRID" : "EXPORT" },
    ].filter((a) => a.p > 0.01);

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Energy Flow · Ballistic Arcs"}</span>
            <span class="note">ARC HEIGHT & WEIGHT = POWER</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Energy flow ballistic arcs">
            ${[1, 2, 3].map((k) => {
              const y = by - (k / 3) * (H - 84);
              return svg`<line x1="28" y1=${y} x2=${W - 28} y2=${y} stroke="var(--ob-grid-color, var(--ob-line))" stroke-dasharray="2 4"></line>
                <text x="28" y=${y - 4} fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${k.toFixed(1)} kW</text>`;
            })}
            <line x1="24" y1=${by} x2=${W - 24} y2=${by} stroke="var(--ob-line-strong)"></line>
            ${arcs.map((a) => {
              const x1 = nodes[a.s].x;
              const x2 = nodes[a.d].x;
              const mx = (x1 + x2) / 2;
              const ph = 40 + (a.p / maxP) * 120;
              const cy = by - ph * 1.45;
              const peak = by - ph * 0.725;
              const sw = 1.4 + (a.p / maxP) * 2.6;
              return svg`
                ${this.lite ? "" : svg`<path class="glow" d="M${x1},${by} Q${mx},${cy} ${x2},${by}" fill="none" stroke=${a.col} stroke-width=${sw + 3.5} stroke-opacity="0.14"></path>`}
                <path d="M${x1},${by} Q${mx},${cy} ${x2},${by}" fill="none" stroke=${a.col} stroke-width=${sw} stroke-linecap="round"></path>
                <rect x=${mx - 48} y=${peak - 10} width="96" height="18" rx="2" fill="var(--ob-badge)" stroke=${a.col}></rect>
                <text x=${mx} y=${peak + 3} text-anchor="middle" fill=${a.col} font-family="JetBrains Mono" font-size="8.8">${a.p.toFixed(2)} kW → ${a.lbl}</text>
              `;
            })}
            ${nodes.map(
              (n) => svg`
                <circle cx=${n.x} cy=${by} r="7.5" fill="var(--ob-panel)" stroke=${n.col} stroke-width="1.6"></circle>
                <circle cx=${n.x} cy=${by} r="2.8" fill=${n.col}></circle>
                <text x=${n.x} y=${by + 19} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10" font-weight="600">${n.name}</text>
                <text x=${n.x} y=${by + 32} text-anchor="middle" fill=${n.col} font-family="JetBrains Mono" font-size="10.5">${n.val.toFixed(2)} kW</text>
                <text x=${n.x} y=${by + 44} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${n.sub}</text>
              `,
            )}
          </svg>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-energy-flow", OblivionEnergyFlow, {
  name: "Oblivion Energy Flow",
  description: "Ballistic arcs for solar, battery, grid, and home power.",
});
