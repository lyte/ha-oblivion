import { html } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  entity?: string;
  motion?: string;
  lite?: boolean;
}

@customElement("oblivion-camera-reticle")
export class OblivionCameraReticle extends OblivionCard {
  @state() private tick = Date.now();

  public setConfig(config: Config): void {
    if (!config.entity) throw new Error("Set a camera entity");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return { title: "Tactical Camera Reticle", entity: pool.find((id) => id.startsWith("camera.")) ?? "camera.driveway" };
  }

  public static getConfigForm() {
    return { schema: [titleField, entityField("entity", "camera", true), entityField("motion", "binary_sensor"), liteField] };
  }

  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.lite) window.setInterval(() => (this.tick = Date.now()), 5000);
  }

  protected render() {
    const c = this.config as Config;
    const cam = c.entity ? this.hass?.states[c.entity] : undefined;
    const motion = c.motion ? this.hass?.states[c.motion]?.state === "on" : false;
    const token = cam?.attributes.access_token ? `&token=${cam.attributes.access_token}` : "";
    const src = c.entity ? `/api/camera_proxy/${c.entity}?t=${this.tick}${token}` : "";
    return html`
      <ha-card>
        <div class="panel" style="padding:10px;">
          <div class="head">
            <span class="title">${c.title ?? "Tactical Camera Reticle"}</span>
            <span class="note">${cam?.state ?? "UNAVAILABLE"}</span>
          </div>
          <div style="position:relative;background:#04080D;border:1px solid var(--ob-line-strong);min-height:220px;">
            ${cam
              ? html`<img src=${src} alt=${c.title ?? "Camera"} style="width:100%;height:240px;object-fit:cover;display:block;background:#04080D;filter:${this.lite ? "none" : "saturate(0.7) contrast(1.05)"};"
                  @error=${(e: Event) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                <div class="mono fine" style="position:absolute;left:16px;top:16px;font-size:10px;">CAM · ${c.entity}</div>`
              : html`<div class="unavailable">CAMERA UNAVAILABLE</div>`}
            <svg viewBox="0 0 700 310" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
              <path d="M36,50 V32 H54 M664,50 V32 H646 M36,260 V278 H54 M664,260 V278 H646" fill="none" stroke="var(--ob-cyan)" stroke-width="1.6"></path>
              <circle cx="350" cy="155" r="36" fill="none" stroke="var(--ob-cyan)" stroke-dasharray="4 4" opacity="0.65"></circle>
              <path d="M302,155 H324 M376,155 H398 M350,107 V129 M350,181 V203" stroke="var(--ob-cyan)" opacity="0.7"></path>
              ${motion
                ? html`<rect x="448" y="132" width="112" height="96" fill="rgba(242,84,53,0.08)" stroke="var(--ob-alert)" stroke-dasharray="5 3"></rect>
                    <rect x="448" y="114" width="112" height="18" fill="var(--ob-alert)"></rect>
                    <text x="454" y="126" fill="#05090E" font-family="JetBrains Mono" font-size="9" font-weight="700">MOTION</text>`
                : ""}
            </svg>
          </div>
          <div class="mono muted" style="display:flex;justify-content:space-between;margin-top:8px;font-size:9px;">
            <span>${c.entity}</span>
            <span style="color:${motion ? "var(--ob-alert)" : "var(--ob-mint)"};">${motion ? "MOTION DETECTED" : "CLEAR"}</span>
          </div>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-camera-reticle", OblivionCameraReticle, {
  name: "Oblivion Camera Reticle",
  description: "Camera feed with L-brackets, reticle, and optional motion box.",
});
