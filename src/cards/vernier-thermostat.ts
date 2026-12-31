import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { polar, arcPath, formatTemp } from "../shared/geometry";
import { isUnavailable, numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  entity?: string;
  outdoor?: string;
  min?: number;
  max?: number;
  lite?: boolean;
}

@customElement("oblivion-vernier-thermostat")
export class OblivionVernierThermostat extends OblivionCard {
  public setConfig(config: Config): void {
    if (!config.entity) throw new Error("Set a climate entity");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return { title: "Compass Vernier Thermostat", entity: pool.find((id) => id.startsWith("climate.")) ?? "climate.home" };
  }

  public static getConfigForm() {
    return { schema: [titleField, entityField("entity", "climate", true), entityField("outdoor", "sensor"), liteField] };
  }

  public static getEntitySuggestion(_hass: HassLike, entityId: string) {
    if (!entityId.startsWith("climate.")) return null;
    return { config: { type: "custom:oblivion-vernier-thermostat", entity: entityId } };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  private async bump(delta: number) {
    const c = this.config as Config;
    const st = this.hass?.states[c.entity!];
    const current = Number(st?.attributes.temperature);
    if (!Number.isFinite(current) || !c.entity) return;
    await this.hass?.callService("climate", "set_temperature", { entity_id: c.entity, temperature: current + delta });
  }

  protected render() {
    const c = this.config as Config;
    const st = c.entity ? this.hass?.states[c.entity] : undefined;
    if (!st || isUnavailable(st.state)) {
      return html`<ha-card><div class="panel"><div class="unavailable">CLIMATE UNAVAILABLE</div></div></ha-card>`;
    }
    const min = c.min ?? 14;
    const max = c.max ?? 26;
    const current = Number(st.attributes.current_temperature);
    const target = Number(st.attributes.temperature);
    const outdoor = numericState(c.outdoor ? this.hass?.states[c.outdoor] : undefined);
    const action = String(st.attributes.hvac_action ?? st.state).toUpperCase();
    const tDeg = (v: number) => -135 + ((v - min) / (max - min)) * 270;
    const cx = 160;
    const cy = 150;
    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Compass Vernier Thermostat"}</span>
            <span class="note">${action}</span>
          </div>
          <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:12px;align-items:center;">
            <svg viewBox="0 0 320 280" width="100%" role="img" aria-label="Thermostat dial">
              ${Array.from({ length: 49 }, (_, i) => {
                const deg = -135 + (i / 48) * 270;
                const maj = i % 4 === 0;
                const [x1, y1] = polar(cx, cy, 114, deg);
                const [x2, y2] = polar(cx, cy, maj ? 101 : 107, deg);
                return svg`<line x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke=${maj ? "var(--ob-ink-2)" : "var(--ob-line-strong)"}></line>`;
              })}
              <path d=${arcPath(cx, cy, 88, -135, 135)} fill="none" stroke="var(--ob-line)" stroke-width="6"></path>
              ${Number.isFinite(current) ? svg`<path d=${arcPath(cx, cy, 88, -135, tDeg(current))} fill="none" stroke="var(--ob-cyan)" stroke-width="6" stroke-opacity="0.45"></path>` : ""}
              ${Number.isFinite(current) && Number.isFinite(target)
                ? svg`<path d=${arcPath(cx, cy, 88, Math.min(tDeg(current), tDeg(target)), Math.max(tDeg(current), tDeg(target)))} fill="none" stroke="var(--ob-alert)" stroke-width="6"></path>`
                : ""}
              <text x=${cx} y=${cy - 18} text-anchor="middle" fill="var(--ob-alert)" font-family="JetBrains Mono" font-size="10">${action}</text>
              <text x=${cx} y=${cy + 16} text-anchor="middle" fill="var(--ob-ink)" font-family="Space Grotesk" font-size="36" font-weight="600">${Number.isFinite(current) ? `${formatTemp(current)}°` : "—"}</text>
              <text x=${cx} y=${cy + 36} text-anchor="middle" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="10">TARGET ${Number.isFinite(target) ? target.toFixed(1) : "—"} °C</text>
            </svg>
            <div>
              <div style="padding:10px;border:1px solid var(--ob-line);margin-bottom:8px;">
                <div class="mono fine" style="font-size:8.5px;">OUTDOOR REF</div>
                <div class="mono" style="color:var(--ob-cyan);font-size:16px;">${outdoor === null ? "—" : `${formatTemp(outdoor)} °C`}</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button @click=${() => this.bump(-0.5)} aria-label="Lower setpoint">−</button>
                <button @click=${() => this.bump(0.5)} aria-label="Raise setpoint">+</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-vernier-thermostat", OblivionVernierThermostat, {
  name: "Oblivion Vernier Thermostat",
  description: "270 degree climate dial with setpoint control.",
  getEntitySuggestion: OblivionVernierThermostat.getEntitySuggestion,
});
