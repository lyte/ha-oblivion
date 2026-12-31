import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField, entityField } from "../shared/forms";
import { numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";
import { formatTemp } from "../shared/geometry";

interface Config extends LovelaceCardConfig {
  title?: string;
  location?: string;
  indoor_temp?: string;
  outdoor_temp?: string;
  solar?: string;
  lights?: string[];
  alerts?: string[];
  lite?: boolean;
}

@customElement("oblivion-compass-header")
export class OblivionCompassHeader extends OblivionCard {
  public setConfig(config: Config): void {
    super.setConfig(config);
  }

  public static getStubConfig(hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "HOME COMMAND",
      location: "HOME",
      indoor_temp: pool.find((id) => id.includes("temp")) ?? "sensor.indoor_temperature",
      outdoor_temp: "sensor.outdoor_temperature",
      solar: pool.find((id) => id.includes("solar")) ?? "sensor.solar_power",
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        { name: "location", selector: { text: {} } },
        entityField("indoor_temp", "sensor"),
        entityField("outdoor_temp", "sensor"),
        entityField("solar", "sensor"),
        { name: "lights", selector: { entity: { domain: "light", multiple: true } } },
        { name: "alerts", selector: { entity: { multiple: true } } },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 12, rows: 2, min_rows: 2, min_columns: 6 };
  }

  public getCardSize() {
    return 2;
  }

  protected render() {
    const c = (this.config ?? {}) as Config;
    const hass = this.hass;
    const now = new Date();
    const date = now
      .toLocaleDateString(hass?.language ?? "en", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
      .toUpperCase();
    const indoor = numericState(c.indoor_temp ? hass?.states[c.indoor_temp] : undefined);
    const outdoor = numericState(c.outdoor_temp ? hass?.states[c.outdoor_temp] : undefined);
    const solar = numericState(c.solar ? hass?.states[c.solar] : undefined);
    const lightsOn = (c.lights ?? Object.keys(hass?.states ?? {}).filter((id) => id.startsWith("light."))).filter(
      (id) => hass?.states[id]?.state === "on",
    ).length;
    const alerts = (c.alerts ?? []).filter((id) => {
      const s = hass?.states[id]?.state;
      return s && s !== "off" && s !== "closed" && s !== "locked" && s !== "unavailable";
    }).length;

    const width = 1200;
    const height = 26;
    const ticks = [];
    for (let i = 0; i <= width / 20; i++) {
      const x = i * 20;
      const major = i % 5 === 0;
      const mid = i % 2 === 0;
      ticks.push(svg`<line x1=${x} y1=${major ? 14 : mid ? 17 : 19} x2=${x} y2="22" stroke=${major ? "var(--ob-ink-3)" : mid ? "var(--ob-line-strong)" : "var(--ob-line)"} stroke-width=${major ? 1 : 0.8}></line>`);
      if (major) {
        const deg = (i * 5) % 360;
        ticks.push(svg`<text x=${x + 3} y="12" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${String(deg).padStart(3, "0")}</text>`);
      }
    }

    return html`
      <ha-card>
        <div class="panel" style="padding:10px 16px 12px;">
          <svg viewBox="0 0 ${width} ${height}" width="100%" height="26" aria-hidden="true">
            <line x1="0" y1="22" x2=${width} y2="22" stroke="var(--ob-line-strong)"></line>
            ${ticks}
            <polygon points="${width / 2 - 4.5},25 ${width / 2 + 4.5},25 ${width / 2},19" fill="var(--ob-alert)"></polygon>
          </svg>
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:8px;">
            <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;">
              <span style="font-size:20px;font-weight:600;letter-spacing:0.06em;">${c.title ?? "HOME COMMAND"}</span>
              <span class="mono" style="font-size:11px;color:var(--ob-cyan);">${date}${c.location ? ` · ${c.location}` : ""}</span>
            </div>
            <div class="mono" style="font-size:11.5px;color:var(--ob-ink-2);">
              <span style="color:var(--ob-cyan);font-weight:600;">${lightsOn} lights on</span>
              ·
              <span style="color:${alerts ? "var(--ob-alert-hi)" : "var(--ob-mint)"};font-weight:600;">${alerts} alerts</span>
              · <span>${indoor === null ? "—" : `${formatTemp(indoor)} °C`} inside</span>
              · <span>${outdoor === null ? "—" : `${formatTemp(outdoor, 0)} °C`} outside</span>
              · <span style="color:var(--ob-mint);">Solar ${solar === null ? "—" : `${solar.toFixed(2)} kW`}</span>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-compass-header", OblivionCompassHeader, {
  name: "Oblivion Compass Header",
  description: "Compass ruler strip with home status readout.",
});
