import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { handleAction } from "../shared/actions";
import { formatTemp } from "../shared/geometry";
import { isUnavailable, numericState, type ActionConfig, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  area?: string;
  lights?: string[];
  temperature?: string;
  humidity?: string;
  subtitle?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  lite?: boolean;
}

@customElement("oblivion-room-tile")
export class OblivionRoomTile extends OblivionCard {
  public static getStubConfig(hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "Room",
      lights: pool.filter((id) => id.startsWith("light.")).slice(0, 4),
      temperature: pool.find((id) => id.includes("temp")) ?? "sensor.indoor_temperature",
      humidity: pool.find((id) => id.includes("humid")) ?? "sensor.humidity",
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        { name: "subtitle", selector: { text: {} } },
        { name: "lights", selector: { entity: { domain: "light", multiple: true } } },
        entityField("temperature", "sensor"),
        entityField("humidity", "sensor"),
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 3, rows: 2, min_columns: 3, min_rows: 2 };
  }

  private onTap = () => {
    const c = this.config as Config;
    const light = c.lights?.[0];
    void handleAction(this, this.hass, c.tap_action ?? { action: "toggle", entity: light }, light);
  };

  private onHold = () => {
    const c = this.config as Config;
    void handleAction(this, this.hass, c.hold_action ?? { action: "more-info", entity: c.temperature }, c.temperature);
  };

  protected render() {
    const c = (this.config ?? {}) as Config;
    const lights = (c.lights ?? []).map((id) => this.hass?.states[id]).filter(Boolean);
    const on = lights.filter((s) => s?.state === "on");
    const brightness = on.length
      ? Math.round(
          on.reduce((sum, s) => sum + (Number(s?.attributes.brightness ?? 255) / 255) * 100, 0) / on.length,
        )
      : 0;
    const tempEnt = c.temperature ? this.hass?.states[c.temperature] : undefined;
    const humEnt = c.humidity ? this.hass?.states[c.humidity] : undefined;
    const temp = numericState(tempEnt);
    const hum = numericState(humEnt);
    const unavailable = (c.temperature && isUnavailable(tempEnt?.state)) || (c.humidity && isUnavailable(humEnt?.state));

    return html`
      <ha-card>
        <button class="panel" style="width:100%;height:100%;text-align:left;border:0;background:transparent;padding:14px 16px;"
          @click=${this.onTap} @contextmenu=${(e: Event) => { e.preventDefault(); this.onHold(); }}>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <div>
              <div style="font-size:14px;font-weight:600;">${c.title ?? "Room"}</div>
              <div class="mono fine" style="font-size:9.5px;margin-top:2px;">${c.subtitle ?? `${on.length} of ${lights.length} lights`}</div>
            </div>
            <div class="mono" style="display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:2px;border:1px solid ${on.length ? "var(--ob-cyan)" : "var(--ob-line-strong)"};color:${on.length ? "var(--ob-cyan)" : "var(--ob-ink-3)"};background:${on.length ? "var(--ob-cyan-tint)" : "var(--ob-panel-2)"};font-size:10px;font-weight:600;">
              ${on.length ? `${on.length} ON · ${brightness}%` : "OFF"}
            </div>
          </div>
          ${unavailable
            ? html`<div class="unavailable">SENSOR UNAVAILABLE</div>`
            : html`<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;padding-top:8px;border-top:1px solid var(--ob-line);">
                <div class="mono" style="font-size:22px;font-weight:600;">${temp === null ? "—" : `${formatTemp(temp)} °C`}</div>
                <div class="mono muted">${hum === null ? "—" : `${Math.round(hum)}% RH`}</div>
              </div>
              <div style="height:3px;background:var(--ob-line);margin-top:8px;border-radius:1px;">
                <div style="height:3px;width:${brightness}%;background:var(--ob-cyan);"></div>
              </div>`}
        </button>
      </ha-card>
    `;
  }
}

registerCard("oblivion-room-tile", OblivionRoomTile, {
  name: "Oblivion Room Tile",
  description: "Room lights, temperature, humidity, tap and hold actions.",
});
