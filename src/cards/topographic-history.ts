import { html, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import type { PropertyValues } from "lit";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { type HassLike, type LovelaceCardConfig } from "../shared/types";

interface HistPoint {
  s?: string;
  state?: string;
  lu?: number;
  last_updated?: string;
}

interface Config extends LovelaceCardConfig {
  title?: string;
  entity?: string;
  lite?: boolean;
}

@customElement("oblivion-topographic-history")
export class OblivionTopographicHistory extends OblivionCard {
  @state() private series: number[][] = [];
  @state() private error = "";

  public setConfig(config: Config): void {
    if (!config.entity) throw new Error("Set a history entity");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return { title: "Topographic History", entity: pool.find((id) => id.startsWith("sensor.")) ?? "sensor.home_load" };
  }

  public static getConfigForm() {
    return { schema: [titleField, entityField("entity", "sensor", true), liteField] };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has("hass") && !this.series.length) void this.load();
  }

  private async load() {
    const entity = (this.config as Config | undefined)?.entity;
    if (!entity || !this.hass?.callWS) {
      this.series = this.demoSeries();
      return;
    }
    const end = new Date();
    const start = new Date(end.getTime() - 7 * 24 * 3600 * 1000);
    try {
      const data = await this.hass.callWS<Record<string, HistPoint[]>>({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [entity],
        minimal_response: true,
        no_attributes: true,
      });
      const points = data[entity] ?? [];
      this.series = points.length ? this.bucket(points, start) : this.demoSeries();
      this.error = "";
    } catch {
      this.series = this.demoSeries();
      this.error = "";
    }
  }

  private bucket(points: HistPoint[], start: Date): number[][] {
    const days: number[][] = Array.from({ length: 7 }, () => Array(24).fill(0));
    for (const p of points) {
      const ts = p.lu ? p.lu * 1000 : Date.parse(p.last_updated ?? "");
      const v = Number(p.s ?? p.state);
      if (!Number.isFinite(ts) || !Number.isFinite(v)) continue;
      const day = Math.min(6, Math.max(0, Math.floor((ts - start.getTime()) / 86400000)));
      const hour = new Date(ts).getHours();
      days[day][hour] = v;
    }
    return days;
  }

  private demoSeries(): number[][] {
    return Array.from({ length: 7 }, (_, li) =>
      Array.from({ length: 24 }, (_, h) => {
        const u = h / 23;
        const day = 0.68 + 0.32 * Math.sin(li * 0.9 + 0.5);
        return (
          Math.exp(-((u - 0.31) ** 2) / 0.009) * (3.6 * day) +
          Math.exp(-((u - 0.78) ** 2) / 0.013) * (4.4 * (0.72 + 0.28 * Math.cos(li * 0.6))) +
          0.6
        );
      }),
    );
  }

  protected render() {
    const c = this.config as Config;
    const W = 740;
    const H = 270;
    const days = this.series.length ? this.series : this.demoSeries();
    const max = Math.max(...days.flat(), 1);
    const labels = days.map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toLocaleDateString("en", { month: "short", day: "numeric" }).toUpperCase();
    });
    let peak = { day: 6, hour: 19, val: 0 };
    days.forEach((row, di) =>
      row.forEach((v, h) => {
        if (v > peak.val) peak = { day: di, hour: h, val: v };
      }),
    );

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Topographic History"}</span>
            <span class="note">7D × 24H</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Seven day topographic history">
            ${days.map((row, li) => {
              const base = 60 + li * ((H - 96) / 6);
              const pts = row.map((v, h) => {
                const x = 58 + (h / 23) * (W - 82);
                const y = base - (v / max) * 36;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              });
              const today = li === days.length - 1;
              const stroke = today ? "var(--ob-mint)" : li >= days.length - 3 ? "var(--ob-cyan)" : "var(--ob-ink-3)";
              return svg`
                ${this.lite ? "" : svg`<path d="M58,${base + 14} L${pts.join(" L")} L${W - 22},${base + 14} Z" fill="var(--ob-panel-2)" opacity="0.78"></path>`}
                <polyline points=${pts.join(" ")} fill="none" stroke=${stroke} stroke-width=${today ? 1.8 : 1.1}></polyline>
                <text x="48" y=${base + 2} text-anchor="end" fill=${today ? "var(--ob-mint)" : "var(--ob-ink-3)"} font-family="JetBrains Mono" font-size="8.5">${labels[li]}</text>
              `;
            })}
            ${this.lite
              ? ""
              : svg`<rect x="200" y="8" width="150" height="19" rx="2" fill="var(--ob-badge)" stroke="var(--ob-cyan)"></rect>
                    <text x="275" y="21" text-anchor="middle" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="8.8">${String(peak.hour).padStart(2, "0")}:00 PEAK · ${peak.val.toFixed(1)}</text>`}
            ${["00:00", "06:00", "12:00", "18:00", "24:00"].map((lbl, i) => {
              const x = 58 + (i / 4) * (W - 82);
              return svg`<text x=${x} y=${H - 10} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">${lbl}</text>`;
            })}
          </svg>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-topographic-history", OblivionTopographicHistory, {
  name: "Oblivion Topographic History",
  description: "Seven-day by 24-hour ridgeline history with peak callouts.",
});
