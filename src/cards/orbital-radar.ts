import { html, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField } from "../shared/forms";
import { polar } from "../shared/geometry";
import { subscribeClock, animationsPaused } from "../shared/motion";
import { entityName, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  entities?: string[];
  home_zone?: string;
  lite?: boolean;
}

@customElement("oblivion-orbital-radar")
export class OblivionOrbitalRadar extends OblivionCard {
  @state() private sweep = 40;

  public setConfig(config: Config): void {
    if (!config.entities?.length) throw new Error("Add person or device_tracker entities");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])].filter((id) => id.startsWith("person.") || id.startsWith("device_tracker."));
    return { title: "Orbital Presence Radar", entities: pool.slice(0, 4).length ? pool.slice(0, 4) : ["person.owner"] };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        { name: "entities", required: true, selector: { entity: { multiple: true, domain: ["person", "device_tracker"] } } },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    subscribeClock(() => {
      if (animationsPaused(this.lite)) return;
      this.sweep = (this.sweep + 1.6) % 360;
    });
  }

  protected render() {
    const c = this.config as Config;
    const people = (c.entities ?? []).map((id, i) => {
      const st = this.hass?.states[id];
      const state = st?.state ?? "unknown";
      const home = state === "home";
      const away = state === "not_home" || state === "away";
      const r = home ? 22 : away ? 104 : 70;
      const deg = (i * 67 + 20) % 360;
      const col = !st || state === "unavailable" || state === "unknown" ? "var(--ob-silver)" : home ? "var(--ob-mint)" : "var(--ob-cyan)";
      return { id, name: entityName(this.hass, id).toUpperCase(), state, r, deg, col, home };
    });
    const homeCount = people.filter((p) => p.home).length;
    const cx = 160;
    const cy = 150;
    const [x1, y1] = polar(cx, cy, 114, this.sweep);
    const [x2, y2] = polar(cx, cy, 114, this.sweep + 42);

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Orbital Presence Radar"}</span>
            <span class="note">GEOFENCE RINGS</span>
          </div>
          <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;">
            <svg viewBox="0 0 320 300" width="100%" role="img" aria-label="Presence radar">
              ${[34, 64, 92, 114].map((r, i) => svg`<circle cx=${cx} cy=${cy} r=${r} fill="none" stroke="var(--ob-line)"></circle>
                <text x=${cx + 4} y=${cy - r + 10} fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="7.5">${["HOME", "1 KM", "10 KM", "AWAY"][i]}</text>`)}
              ${this.lite ? "" : svg`<path d="M${cx},${cy} L${x1},${y1} A114,114 0 0 1 ${x2},${y2} Z" fill="var(--ob-mint)" opacity="0.18"></path>`}
              ${people.map((p) => {
                const [x, y] = polar(cx, cy, p.r, p.deg);
                return svg`<circle cx=${x} cy=${y} r="8" fill=${p.col} fill-opacity="0.16" stroke=${p.col}></circle>
                  <circle cx=${x} cy=${y} r="3" fill=${p.col}></circle>
                  <text x=${x + 11} y=${y + 3} fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="8.5">${p.name}</text>`;
              })}
            </svg>
            <div>
              <div style="padding:10px;border:1px solid var(--ob-mint);background:var(--ob-mint-tint);border-radius:2px;margin-bottom:8px;">
                <div class="mono" style="font-size:9px;color:var(--ob-mint);">OCCUPANCY</div>
                <div class="mono" style="font-size:17px;font-weight:600;">${homeCount} HOME · ${people.length - homeCount} AWAY</div>
              </div>
              ${people.map(
                (p) => html`<div style="display:flex;justify-content:space-between;padding:8px;border:1px solid var(--ob-line);margin-bottom:6px;border-radius:2px;">
                  <span class="mono" style="font-size:10px;"><span style="color:${p.col}">●</span> ${p.name}</span>
                  <span class="mono muted" style="font-size:9.5px;">${p.state}</span>
                </div>`,
              )}
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-orbital-radar", OblivionOrbitalRadar, {
  name: "Oblivion Orbital Radar",
  description: "Presence radar with geofence rings and occupancy summary.",
});
