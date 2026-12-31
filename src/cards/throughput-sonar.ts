import { html, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { numericState, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Config extends LovelaceCardConfig {
  title?: string;
  download?: string;
  upload?: string;
  ping?: string;
  blocked?: string;
  lite?: boolean;
}

@customElement("oblivion-throughput-sonar")
export class OblivionThroughputSonar extends OblivionCard {
  @state() private downHist: number[] = [];
  @state() private upHist: number[] = [];

  public setConfig(config: Config): void {
    if (!config.download || !config.upload) throw new Error("Set download and upload sensors");
    super.setConfig(config);
  }

  public static getStubConfig(_hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "Network Throughput Sonar",
      download: pool.find((id) => id.includes("download")) ?? "sensor.download_speed",
      upload: pool.find((id) => id.includes("upload")) ?? "sensor.upload_speed",
    };
  }

  public static getConfigForm() {
    return {
      schema: [
        titleField,
        entityField("download", "sensor", true),
        entityField("upload", "sensor", true),
        entityField("ping", "sensor"),
        entityField("blocked", "sensor"),
        liteField,
      ],
    };
  }

  public getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }

  protected updated(changed: import("lit").PropertyValues): void {
    super.updated(changed);
    if (!changed.has("hass") && !changed.has("config")) return;
    const c = this.config as Config | undefined;
    const d = numericState(c?.download ? this.hass?.states[c.download] : undefined);
    const u = numericState(c?.upload ? this.hass?.states[c.upload] : undefined);
    if (d !== null && this.downHist[this.downHist.length - 1] !== d) {
      this.downHist = [...this.downHist.slice(-47), d];
    }
    if (u !== null && this.upHist[this.upHist.length - 1] !== u) {
      this.upHist = [...this.upHist.slice(-47), u];
    }
  }

  protected render() {
    const c = this.config as Config;
    const down = numericState(c.download ? this.hass?.states[c.download] : undefined);
    const up = numericState(c.upload ? this.hass?.states[c.upload] : undefined);
    const ping = numericState(c.ping ? this.hass?.states[c.ping] : undefined);
    const blocked = numericState(c.blocked ? this.hass?.states[c.blocked] : undefined);
    const W = 700;
    const H = 280;
    const mid = 140;
    const dHist = this.downHist.length > 2 ? this.downHist : Array.from({ length: 48 }, (_, i) => (down ?? 40) * (0.55 + 0.45 * Math.abs(Math.sin(i * 0.24 + 0.5))) + (i > 24 && i < 32 ? 40 : 0));
    const uHist = this.upHist.length > 2 ? this.upHist : Array.from({ length: 48 }, (_, i) => (up ?? 18) * (0.5 + 0.5 * Math.abs(Math.cos(i * 0.29))));
    const max = Math.max(...dHist, ...uHist, 1);
    const peak = Math.max(...dHist);
    const peakI = dHist.indexOf(peak);

    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c.title ?? "Network Throughput Sonar"}</span>
            <span class="note">DOWNLOAD ABOVE · UPLOAD BELOW</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Network throughput sonar">
            <line x1="44" y1=${mid} x2=${W - 24} y2=${mid} stroke="var(--ob-line-strong)"></line>
            ${dHist.map((v, i) => {
              const x = 44 + (i / Math.max(dHist.length - 1, 1)) * (W - 68);
              const y = mid - (v / max) * 90;
              return svg`<line x1=${x} y1=${mid} x2=${x} y2=${y} stroke="var(--ob-cyan)" stroke-opacity="0.35"></line>`;
            })}
            ${uHist.map((v, i) => {
              const x = 44 + (i / Math.max(uHist.length - 1, 1)) * (W - 68);
              const y = mid + (v / max) * 90;
              return svg`<line x1=${x} y1=${mid} x2=${x} y2=${y} stroke="var(--ob-mint)" stroke-opacity="0.35"></line>`;
            })}
            <polyline fill="none" stroke="var(--ob-cyan)" stroke-width="1.8" points=${dHist
              .map((v, i) => `${44 + (i / Math.max(dHist.length - 1, 1)) * (W - 68)},${mid - (v / max) * 90}`)
              .join(" ")}></polyline>
            <polyline fill="none" stroke="var(--ob-mint)" stroke-width="1.8" points=${uHist
              .map((v, i) => `${44 + (i / Math.max(uHist.length - 1, 1)) * (W - 68)},${mid + (v / max) * 90}`)
              .join(" ")}></polyline>
            <text x="48" y="28" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="9">▲ DOWNLINK · ${down === null ? "—" : `${down.toFixed(0)}`}</text>
            <text x="48" y=${H - 16} fill="var(--ob-mint)" font-family="JetBrains Mono" font-size="9">▼ UPLINK · ${up === null ? "—" : `${up.toFixed(0)}`}</text>
            <text x=${W - 28} y=${H - 16} text-anchor="end" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9">
              ${ping === null ? "" : `PING ${ping.toFixed(0)} ms`} ${blocked === null ? "" : ` · BLOCKED ${blocked}`}
            </text>
            ${this.lite
              ? ""
              : svg`<text x=${44 + (peakI / Math.max(dHist.length - 1, 1)) * (W - 68)} y="48" text-anchor="middle" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="9">PEAK DL · ${peak.toFixed(0)}</text>`}
          </svg>
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-throughput-sonar", OblivionThroughputSonar, {
  name: "Oblivion Throughput Sonar",
  description: "Download and upload sonar around a zero horizon.",
});
