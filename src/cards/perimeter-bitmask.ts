import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField } from "../shared/forms";
import { entityName, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  entities?: string[];
  lite?: boolean;
}

function classify(state?: string): "sealed" | "open" | "offline" {
  if (!state || state === "unavailable" || state === "unknown") return "offline";
  if (["on", "open", "unlocked", "opening", "unlocking"].includes(state)) return "open";
  return "sealed";
}

@customElement("oblivion-perimeter-bitmask")
export class OblivionPerimeterBitmask extends OblivionCard {
  public setConfig(config: Config): void {
    if (!config.entities?.length) throw new Error("Add door, window, or lock entities");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])].filter((id) =>
      ["binary_sensor.", "lock.", "cover."].some((p) => id.startsWith(p)),
    );
    return { title: "Perimeter Door & Lock Bitmask", entities: pool.slice(0, 8).length ? pool.slice(0, 8) : ["lock.front_door"] };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        { name: "entities", required: true, selector: { entity: { multiple: true, domain: ["binary_sensor", "lock", "cover"] } } },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 3 };
  }

  protected render() {
    const c = this.config as Config;
    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Perimeter Door & Lock Bitmask"}</span>
            <span class="note">SEALED · OPEN · OFFLINE</span>
          </div>
          ${(c.entities ?? []).map((id) => {
            const st = this.hass?.states[id];
            const kind = classify(st?.state);
            const col = kind === "open" ? "var(--ob-alert)" : kind === "offline" ? "var(--ob-silver)" : "var(--ob-cyan)";
            const bits = kind === "sealed" ? 10 : kind === "open" ? 6 : 3;
            return html`<div style="display:grid;grid-template-columns:140px 1fr 90px;gap:8px;align-items:center;padding:6px 8px;margin-bottom:6px;border:1px solid ${kind === "open" ? col : "var(--ob-line)"};background:${kind === "open" ? "var(--ob-alert-tint)" : "var(--ob-panel-2)"};border-radius:2px;">
              <span class="mono" style="font-size:10.5px;font-weight:600;border-left:6px solid ${col};padding-left:8px;">${entityName(this.hass, id).toUpperCase()}</span>
              <span style="display:flex;gap:3px;">${Array.from({ length: 12 }, (_, b) => html`<span style="width:12px;height:11px;border-radius:1px;background:${b < bits ? col : "var(--ob-cell-off, var(--ob-line))"};opacity:${b < bits ? 0.8 : 1};"></span>`)}</span>
              <span class="mono" style="text-align:right;color:${col};font-size:10px;font-weight:600;">${(st?.state ?? "unknown").toUpperCase()}</span>
            </div>`;
          })}
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-perimeter-bitmask", OblivionPerimeterBitmask, {
  name: "Oblivion Perimeter Bitmask",
  description: "Doors, windows, and locks as sealed, open, or offline rows.",
});
