import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField } from "../shared/forms";
import { handleAction } from "../shared/actions";
import { entityName, type ActionConfig, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Trigger {
  entity: string;
  state?: string | string[];
  label?: string;
  detail?: string;
}

interface Config extends LovelaceCardConfig {
  triggers?: Trigger[];
  hide_when_clear?: boolean;
  clear_message?: string;
  actions?: Array<{ label: string; tap_action?: ActionConfig }>;
  lite?: boolean;
}

@customElement("oblivion-alert-strip")
export class OblivionAlertStrip extends OblivionCard {
  public static getStubConfig(hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    const door = pool.find((id) => id.startsWith("binary_sensor.") || id.startsWith("cover.")) ?? "binary_sensor.garage_door";
    return {
      triggers: [{ entity: door, state: ["on", "open", "opening"] }],
      hide_when_clear: false,
      clear_message: "All systems nominal",
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        {
          name: "triggers",
          selector: {
            object: {
              multiple: true,
              fields: {
                entity: { selector: { entity: {} } },
                state: { selector: { text: {} } },
                label: { selector: { text: {} } },
                detail: { selector: { text: {} } },
              },
            },
          },
        },
        { name: "hide_when_clear", selector: { boolean: {} } },
        { name: "clear_message", selector: { text: {} } },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 12, rows: 1, min_rows: 1, min_columns: 6 };
  }

  private active() {
    const c = this.config as Config;
    return (c.triggers ?? []).filter((t) => {
      const st = this.hass?.states[t.entity]?.state;
      if (!st) return false;
      const wanted = t.state ?? ["on", "open", "unlocked", "unavailable"];
      const list = Array.isArray(wanted) ? wanted : String(wanted).split(",").map((s) => s.trim());
      return list.includes(st);
    });
  }

  protected render() {
    const c = (this.config ?? {}) as Config;
    const active = this.active();
    if (!active.length && c.hide_when_clear) {
      this.style.display = "none";
      return html``;
    }
    this.style.display = "";
    if (!active.length) {
      return html`
        <ha-card>
          <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-color:rgba(94,234,212,0.34);background:linear-gradient(90deg, var(--ob-mint-tint), var(--ob-panel) 28%);">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--ob-mint);background:var(--ob-mint-tint);border:1px solid rgba(94,234,212,0.34);padding:2px 8px;border-radius:2px;">ALL CLEAR</span>
              <span style="font-weight:600;">${c.clear_message ?? "All systems nominal"}</span>
            </div>
            <span class="mono" style="font-size:10px;color:var(--ob-mint);">LAST CHECK · LIVE</span>
          </div>
        </ha-card>
      `;
    }
    return html`
      <ha-card>
        <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:rgba(242,84,53,0.40);background:linear-gradient(90deg, var(--ob-alert-tint), var(--ob-panel) 28%);padding-left:22px;">
          <div style="position:absolute;left:0;top:0;bottom:0;width:10px;background:repeating-linear-gradient(-45deg, var(--ob-alert), var(--ob-alert) 3px, var(--ob-panel) 3px, var(--ob-panel) 7px);"></div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--ob-alert-hi);background:var(--ob-alert-tint);border:1px solid rgba(242,84,53,0.40);padding:3px 8px;border-radius:2px;">${active.length} ACTIVE ALERT${active.length === 1 ? "" : "S"}</span>
            ${active.map(
              (t) => html`<div>
                <span style="font-weight:600;">${t.label ?? entityName(this.hass, t.entity)}</span>
                <span class="mono muted" style="font-size:10.5px;margin-left:8px;">${t.detail ?? this.hass?.states[t.entity]?.state}</span>
              </div>`,
            )}
          </div>
          <div style="display:flex;gap:8px;">
            ${(c.actions ?? []).map(
              (a) => html`<button @click=${() => handleAction(this, this.hass, a.tap_action)}>${a.label}</button>`,
            )}
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-alert-strip", OblivionAlertStrip, {
  name: "Oblivion Alert Strip",
  description: "Coral alert banner with a calm ALL CLEAR state.",
});
