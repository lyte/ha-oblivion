import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField } from "../shared/forms";
import { entityName, numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Row {
  name?: string;
  subtitle?: string;
  checks: Array<{ entity: string; ok?: string[]; warn_above?: number }>;
}

interface Config extends LovelaceCardConfig {
  title?: string;
  columns?: string[];
  rows?: Row[];
  lite?: boolean;
}

type Cell = "ok" | "hi" | "off" | "unk" | "dim";

function cellState(hass: HassLike | undefined, check: { entity: string; ok?: string[]; warn_above?: number }): Cell {
  const st = hass?.states[check.entity];
  if (!st) return "dim";
  if (st.state === "unavailable") return "off";
  if (st.state === "unknown") return "unk";
  const n = numericState(st);
  if (n !== null && check.warn_above !== undefined && n >= check.warn_above) return "hi";
  const ok = check.ok ?? ["on", "home", "online", "ok"];
  if (ok.includes(st.state) || (n !== null && n > 0 && st.state !== "off")) return n !== null && n >= 80 ? "hi" : "ok";
  if (["off", "offline", "problem"].includes(st.state)) return "off";
  return "ok";
}

@customElement("oblivion-telemetry-matrix")
export class OblivionTelemetryMatrix extends OblivionCard {
  public setConfig(config: Config): void {
    if (!config.rows?.length) throw new Error("Add at least one device row");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])].filter((id) => id.startsWith("binary_sensor.") || id.startsWith("sensor."));
    const entity = pool[0] ?? "binary_sensor.gateway";
    return {
      title: "Device Telemetry LED Matrix",
      columns: ["PING", "CPU", "MEM"],
      rows: [{ name: "Node", checks: [{ entity }, { entity }, { entity }] }],
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        { name: "columns", selector: { text: { multiple: true } } },
        {
          name: "rows",
          selector: {
            object: {
              multiple: true,
              fields: {
                name: { selector: { text: {} } },
                subtitle: { selector: { text: {} } },
                checks: { selector: { entity: { multiple: true } } },
              },
            },
          },
        },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 6, min_columns: 6, min_rows: 4 };
  }

  protected render() {
    const c = this.config as Config;
    const columns = c.columns ?? ["PING", "CPU", "MEM", "DISK", "NET", "UP"];
    const rows = (c.rows ?? []).map((row) => {
      const checks = (row.checks as unknown as Array<string | { entity: string }>).map((ch) =>
        typeof ch === "string" ? { entity: ch } : ch,
      );
      return { ...row, checks };
    });
    const summary = { online: 0, offline: 0, unknown: 0, offlineName: "", unknownName: "" };
    const rendered = rows.map((row) => {
      const cells = columns.map((_, i) => (row.checks[i] ? cellState(this.hass, row.checks[i]) : "dim"));
      const name = row.name ?? entityName(this.hass, row.checks[0]?.entity ?? "");
      if (cells[0] === "off" || cells.every((c) => c === "off")) {
        summary.offline += 1;
        summary.offlineName = name;
      } else if (cells.includes("unk")) {
        summary.unknown += 1;
        summary.unknownName = name;
      } else summary.online += 1;
      return { name, subtitle: row.subtitle, cells };
    });

    const color = (cell: Cell) =>
      cell === "off" ? "var(--ob-alert)" : cell === "hi" ? "var(--ob-mint)" : cell === "unk" ? "var(--ob-silver)" : cell === "dim" ? "var(--ob-cell-off, var(--ob-line))" : "var(--ob-cyan)";

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Device Telemetry LED Matrix"}</span>
            <span class="note">CYAN ONLINE · CORAL OFFLINE · SILVER UNKNOWN</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:12px;">
            <div>
              <div class="mono fine" style="display:grid;grid-template-columns:140px repeat(${columns.length}, 1fr);gap:4px;font-size:8.5px;margin-bottom:6px;">
                <span></span>${columns.map((col) => html`<span style="text-align:center;">${col}</span>`)}
              </div>
              ${rendered.map(
                (row) => html`<div class="mono" style="display:grid;grid-template-columns:140px repeat(${columns.length}, 1fr);gap:4px;align-items:center;margin-bottom:6px;">
                  <span style="font-size:10px;color:${row.cells[0] === "off" ? "var(--ob-alert-hi)" : "var(--ob-ink)"};">${row.name}</span>
                  ${row.cells.map((cell) => html`<span title=${cell} style="height:14px;border-radius:1.5px;background:${color(cell)};opacity:${cell === "dim" ? 0.35 : 0.85};border:1px solid ${color(cell)};"></span>`)}
                </div>`,
              )}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:110px;">
              <div style="padding:8px;border:1px solid var(--ob-cyan);background:var(--ob-cyan-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-cyan);">ONLINE</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${summary.online} / ${rows.length}</div>
              </div>
              <div style="padding:8px;border:1px solid var(--ob-alert);background:var(--ob-alert-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-alert);">OFFLINE</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${summary.offline}</div>
                <div class="mono muted" style="font-size:9px;">${summary.offlineName}</div>
              </div>
              <div style="padding:8px;border:1px solid var(--ob-silver);background:var(--ob-silver-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-silver);">UNKNOWN</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${summary.unknown}</div>
                <div class="mono muted" style="font-size:9px;">${summary.unknownName}</div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-telemetry-matrix", OblivionTelemetryMatrix, {
  name: "Oblivion Telemetry Matrix",
  description: "Device health LED matrix with online, offline, and unknown summaries.",
});
