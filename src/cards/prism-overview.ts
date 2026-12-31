import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { liteField, titleField } from "../shared/forms";
import { iso, formatTemp } from "../shared/geometry";
import { numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Room {
  name: string;
  temperature?: string;
  lights?: string[];
  alert?: string;
}

interface Config extends LovelaceCardConfig {
  title?: string;
  rooms?: Room[];
  lite?: boolean;
}

@customElement("oblivion-prism-overview")
export class OblivionPrismOverview extends OblivionCard {
  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "Prism Room Overview",
      rooms: [
        { name: "Living", temperature: pool.find((id) => id.includes("temp")) ?? "sensor.living_temperature", lights: pool.filter((id) => id.startsWith("light.")).slice(0, 2) },
        { name: "Kitchen", temperature: "sensor.kitchen_temperature" },
      ],
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        {
          name: "rooms",
          selector: {
            object: {
              multiple: true,
              fields: {
                name: { selector: { text: {} } },
                temperature: { selector: { entity: { domain: "sensor" } } },
                lights: { selector: { entity: { domain: "light", multiple: true } } },
                alert: { selector: { entity: {} } },
              },
            },
          },
        },
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  protected render() {
    const c = this.config as Config;
    const rooms = c.rooms ?? [];
    const W = 620;
    const H = 270;
    const ox = W * 0.48;
    const oy = H * 0.56;
    const cols = Math.ceil(Math.sqrt(Math.max(rooms.length, 1)));
    const size = 70;

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Prism Room Overview"}</span>
            <span class="note">COLUMN HEIGHT = THERMAL / LOAD</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Isometric room overview">
            ${rooms.map((room, i) => {
              const gx = (i % cols) - (cols - 1) / 2;
              const gy = Math.floor(i / cols) - (Math.ceil(rooms.length / cols) - 1) / 2;
              const x1 = gx * size - size / 2;
              const y1 = gy * size - size / 2;
              const x2 = x1 + size * 0.9;
              const y2 = y1 + size * 0.9;
              const temp = numericState(room.temperature ? this.hass?.states[room.temperature] : undefined);
              const lightsOn = (room.lights ?? []).filter((id) => this.hass?.states[id]?.state === "on").length;
              const alertState = room.alert ? this.hass?.states[room.alert]?.state : undefined;
              const alerting = alertState && !["off", "closed", "locked", "unavailable"].includes(alertState);
              const col = alerting ? "var(--ob-alert)" : lightsOn ? "var(--ob-cyan)" : "var(--ob-silver)";
              const h = 18 + Math.max(0, ((temp ?? 18) - 16) * 8) + lightsOn * 8;
              const p = [iso(ox, oy, x1, y1), iso(ox, oy, x2, y1), iso(ox, oy, x2, y2), iso(ox, oy, x1, y2)];
              const cx = (x1 + x2) / 2;
              const cy = (y1 + y2) / 2;
              const r = 10;
              const b = [iso(ox, oy, cx - r, cy - r), iso(ox, oy, cx + r, cy - r), iso(ox, oy, cx + r, cy + r), iso(ox, oy, cx - r, cy + r)];
              const t = [iso(ox, oy, cx - r, cy - r, h), iso(ox, oy, cx + r, cy - r, h), iso(ox, oy, cx + r, cy + r, h), iso(ox, oy, cx - r, cy + r, h)];
              const top = iso(ox, oy, cx, cy, h);
              return svg`
                <polygon points=${p.map((pt) => pt.join(",")).join(" ")} fill="var(--ob-cyan-tint)" stroke=${col} stroke-opacity="0.7"></polygon>
                <polygon points="${b[3]} ${b[2]} ${t[2]} ${t[3]}" fill=${col} fill-opacity="0.22" stroke=${col}></polygon>
                <polygon points="${b[2]} ${b[1]} ${t[1]} ${t[2]}" fill=${col} fill-opacity="0.34" stroke=${col}></polygon>
                <polygon points="${t[0]} ${t[1]} ${t[2]} ${t[3]}" fill=${col} fill-opacity="0.55" stroke=${col}></polygon>
                <circle cx=${top[0]} cy=${top[1]} r="2.2" fill="var(--ob-ink)"></circle>
                <text x=${top[0]} y=${top[1] - 10} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="9" font-weight="600">${room.name.toUpperCase()}</text>
                <text x=${top[0]} y=${top[1] + 2} text-anchor="middle" fill=${col} font-family="JetBrains Mono" font-size="8.5">${temp === null ? "—" : `${formatTemp(temp)}°`} · ${alerting ? "ALERT" : `${lightsOn} ON`}</text>
              `;
            })}
          </svg>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-prism-overview", OblivionPrismOverview, {
  name: "Oblivion Prism Overview",
  description: "2.5D isometric rooms with extruded columns.",
});
