import { html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { arcPath } from "../shared/geometry";
import { isUnavailable, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  entity?: string;
  lite?: boolean;
}

function fmt(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

@customElement("oblivion-orbital-media")
export class OblivionOrbitalMedia extends OblivionCard {
  public setConfig(config: Config): void {
    if (!config.entity) throw new Error("Set a media_player entity");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return { title: "Concentric Orbital Media", entity: pool.find((id) => id.startsWith("media_player.")) ?? "media_player.living_room" };
  }

  public static getConfigForm() {
    return { schema: [titleField, entityField("entity", "media_player", true), liteField] };
  }

  public getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }

  private async svc(service: string, data: Record<string, unknown> = {}) {
    const entity = (this.config as Config).entity;
    if (!entity) return;
    await this.hass?.callService("media_player", service, { entity_id: entity, ...data });
  }

  protected render() {
    const c = this.config as Config;
    const st = c.entity ? this.hass?.states[c.entity] : undefined;
    if (!st || isUnavailable(st.state)) {
      return html`<ha-card><div class="panel"><div class="unavailable">MEDIA UNAVAILABLE</div></div></ha-card>`;
    }
    const duration = Number(st.attributes.media_duration ?? 0);
    const position = Number(st.attributes.media_position ?? 0);
    const volume = Number(st.attributes.volume_level ?? 0);
    const progress = duration ? (position / duration) * 360 : 0;
    const playing = st.state === "playing";
    const cx = 120;
    const cy = 120;
    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Concentric Orbital Media"}</span>
            <span class="note">${st.state.toUpperCase()}</span>
          </div>
          <div style="display:grid;grid-template-columns:200px 1fr;gap:12px;align-items:center;">
            <svg viewBox="0 0 240 240" width="180" height="180" role="img" aria-label="Media progress rings">
              ${[110, 96, 82, 62, 44].map((r) => svg`<circle cx=${cx} cy=${cy} r=${r} fill="none" stroke="var(--ob-line)"></circle>`)}
              <path d=${arcPath(cx, cy, 96, 0, Math.max(progress, 1))} fill="none" stroke="var(--ob-cyan)" stroke-width="4.5" stroke-linecap="round"></path>
              <path d=${arcPath(cx, cy, 82, 0, Math.max(volume * 360, 1))} fill="none" stroke="var(--ob-mint)" stroke-width="2.2"></path>
              <text x=${cx} y=${cy} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="16">${fmt(position)}</text>
              <text x=${cx} y=${cy + 16} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">/ ${fmt(duration)}</text>
            </svg>
            <div>
              <div class="mono" style="color:var(--ob-cyan);font-size:9px;letter-spacing:0.1em;">${st.attributes.friendly_name ?? c.entity}</div>
              <div style="font-size:22px;font-weight:600;margin:6px 0;">${st.attributes.media_title ?? "Idle"}</div>
              <div class="mono muted">${st.attributes.media_artist ?? ""}</div>
              <div style="display:flex;align-items:flex-end;gap:3px;height:48px;margin:12px 0;">
                ${Array.from({ length: 28 }, (_, i) => {
                  const amp = 6 + 18 * Math.abs(Math.sin(i * 0.42 + position / 30));
                  return html`<span style="width:4px;height:${amp}px;background:${i / 28 < position / (duration || 1) ? "var(--ob-cyan)" : "var(--ob-line-strong)"};"></span>`;
                })}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button @click=${() => this.svc("media_previous_track")}>PREV</button>
                <button @click=${() => this.svc("media_play_pause")}>${playing ? "PAUSE" : "PLAY"}</button>
                <button @click=${() => this.svc("media_next_track")}>NEXT</button>
                <button @click=${() => this.svc("volume_set", { volume_level: Math.min(1, volume + 0.05) })}>VOL ${Math.round(volume * 100)}%</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-orbital-media", OblivionOrbitalMedia, {
  name: "Oblivion Orbital Media",
  description: "Media player with nested progress and volume rings.",
});
