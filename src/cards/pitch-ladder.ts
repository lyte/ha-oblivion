import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField } from "../shared/forms";
import { clamp } from "../shared/geometry";
import { isUnavailable, numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Gauge {
  entity: string;
  name?: string;
  min?: number;
  max?: number;
  target?: number;
  normal_min?: number;
  normal_max?: number;
  alert_high?: number;
  alert_low?: number;
  unit?: string;
}

interface Config extends LovelaceCardConfig {
  title?: string;
  gauges?: Gauge[];
  lite?: boolean;
}

@customElement("oblivion-pitch-ladder")
export class OblivionPitchLadder extends OblivionCard {
  public setConfig(config: Config): void {
    if (!config.gauges?.length) throw new Error("Add 1–3 gauges");
    super.setConfig(config);
  }

  public static getStubConfig(hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])].filter((id) => id.startsWith("sensor."));
    return {
      title: "Pitch-Ladder Gauges",
      gauges: (pool.slice(0, 3).length ? pool.slice(0, 3) : ["sensor.indoor_temperature"]).map((entity) => ({
        entity,
        min: 0,
        max: 100,
      })),
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        {
          name: "gauges",
          selector: {
            object: {
              multiple: true,
              fields: {
                entity: { selector: { entity: { domain: "sensor" } } },
                name: { selector: { text: {} } },
                min: { selector: { number: { mode: "box" } } },
                max: { selector: { number: { mode: "box" } } },
                target: { selector: { number: { mode: "box" } } },
                normal_min: { selector: { number: { mode: "box" } } },
                normal_max: { selector: { number: { mode: "box" } } },
                alert_high: { selector: { number: { mode: "box" } } },
                unit: { selector: { text: {} } },
              },
            },
          },
        },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 3, min_rows: 4 };
  }

  protected render() {
    const c = this.config as Config;
    const gauges = (c.gauges ?? []).slice(0, 3);
    const W = 480;
    const H = 258;
    const colW = W / Math.max(gauges.length, 1);
    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Pitch-Ladder Gauges"}</span>
            <span class="note">NORMAL BAND + TARGET</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Pitch ladder gauges">
            ${gauges.map((g, idx) => this.renderGauge(g, idx, colW, H))}
          </svg>
        </div>
      </ha-card>
    `;
  }

  private renderGauge(g: Gauge, idx: number, colW: number, H: number) {
    const st = this.hass?.states[g.entity];
    const val = numericState(st);
    const min = g.min ?? 0;
    const max = g.max ?? 100;
    const cx = colW * idx + colW / 2;
    const top = 40;
    const bot = H - 30;
    const yOf = (v: number) => bot - clamp((v - min) / (max - min || 1), 0, 1) * (bot - top);
    const half = Math.min(56, colW * 0.36);
    const lx = cx - half;
    const rx = cx + half;
    const color = idx === 1 ? "var(--ob-mint)" : "var(--ob-cyan)";
    if (!st || isUnavailable(st.state) || val === null) {
      return svg`<text x=${cx} y="120" text-anchor="middle" fill="var(--ob-silver)" font-family="JetBrains Mono" font-size="11">UNKNOWN</text>`;
    }
    const vy = yOf(val);
    const status =
      (g.alert_high !== undefined && val >= g.alert_high) || (g.alert_low !== undefined && val <= g.alert_low)
        ? "ALERT"
          : g.normal_min !== undefined && g.normal_max !== undefined && val >= g.normal_min && val <= g.normal_max
          ? idx === 1
            ? "OPTIMAL"
            : "NOMINAL"
          : "STEADY";
    const unit = g.unit ?? String(st.attributes.unit_of_measurement ?? "");
    return svg`
      <text x=${cx} y="15" text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10" font-weight="600">${(g.name ?? g.entity).toUpperCase()}</text>
      <text x=${cx} y="28" text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${g.alert_high !== undefined ? `WARN ${g.alert_high}` : g.target !== undefined ? `TGT ${g.target}${unit === "%" ? "%" : unit === "°C" ? "°" : ""}` : ""}</text>
      <path d="M${lx + 7},${top} H${lx} V${bot} H${lx + 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      <path d="M${rx - 7},${top} H${rx} V${bot} H${rx - 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      ${g.normal_min !== undefined && g.normal_max !== undefined
        ? svg`<rect x=${lx + 2} y=${yOf(g.normal_max)} width=${rx - lx - 4} height=${yOf(g.normal_min) - yOf(g.normal_max)} fill="var(--ob-cyan-tint)"></rect>`
        : ""}
      ${Array.from({ length: 11 }, (_, k) => {
        const ry = top + (k / 10) * (bot - top);
        const maj = k % 2 === 0;
        const rw = maj ? 14 : 7;
        return svg`<line x1=${lx + 4} y1=${ry} x2=${lx + 4 + rw} y2=${ry} stroke=${maj ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>
          <line x1=${rx - 4 - rw} y1=${ry} x2=${rx - 4} y2=${ry} stroke=${maj ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>`;
      })}
      ${g.target !== undefined
        ? svg`<line x1=${lx + 4} y1=${yOf(g.target)} x2=${rx - 4} y2=${yOf(g.target)} stroke="var(--ob-mint)" stroke-dasharray="3 2.5"></line>`
        : ""}
      ${g.alert_high !== undefined
        ? svg`<line x1=${lx + 4} y1=${yOf(g.alert_high)} x2=${rx - 4} y2=${yOf(g.alert_high)} stroke="var(--ob-alert)" stroke-dasharray="3 2.5"></line>`
        : ""}
      <line x1=${lx - 4} y1=${vy} x2=${cx - 26} y2=${vy} stroke=${color} stroke-width="1.6"></line>
      <line x1=${cx + 26} y1=${vy} x2=${rx + 4} y2=${vy} stroke=${color} stroke-width="1.6"></line>
      <rect x=${cx - 27} y=${vy - 11} width="54" height="22" rx="2" fill="var(--ob-badge)" stroke=${color}></rect>
      <text x=${cx} y=${vy + 4} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10.5" font-weight="600">${val}${unit === "%" ? "%" : unit === "°C" ? "°" : unit === "kW" ? "kW" : ""}</text>
      <text x=${cx} y=${H - 10} text-anchor="middle" fill=${status === "ALERT" ? "var(--ob-alert)" : color} font-family="JetBrains Mono" font-size="8.5">${status}</text>
    `;
  }
}

registerCard("oblivion-pitch-ladder", OblivionPitchLadder, {
  name: "Oblivion Pitch-Ladder Gauge",
  description: "Vertical cockpit scales with normal band, target, and alert limits.",
});
