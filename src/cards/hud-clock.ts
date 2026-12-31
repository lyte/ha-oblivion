import { html, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import type { PropertyValues } from "lit";

import { OblivionCard, registerCard } from "../shared/base-card";
import { entityField, liteField, titleField } from "../shared/forms";
import { polar, arcPath, formatTemp } from "../shared/geometry";
import { subscribeClock, animationsPaused } from "../shared/motion";
import { formatZonedDate, formatZonedTime, zonedClock } from "../shared/timezone";
import { isUnavailable, type HassLike, type LovelaceCardConfig } from "../shared/types";

interface Forecast {
  datetime: string;
  temperature?: number;
  templow?: number;
  condition?: string;
}

interface Config extends LovelaceCardConfig {
  title?: string;
  weather?: string;
  sun?: string;
  lite?: boolean;
}

@customElement("oblivion-hud-clock")
export class OblivionHudClock extends OblivionCard {
  @state() private now = new Date();
  @state() private forecast: Forecast[] = [];
  private unsubClock?: () => void;
  private unsubForecast?: () => void;

  public setConfig(config: Config): void {
    if (!config.weather) throw new Error("Set a weather entity");
    super.setConfig(config);
  }

  public static getStubConfig(hass: HassLike, entities: string[], fallback: string[]) {
    const pool = [...(entities ?? []), ...(fallback ?? [])];
    return {
      title: "HUD Clock & Weather",
      weather: pool.find((id) => id.startsWith("weather.")) ?? "weather.home",
      sun: "sun.sun",
    };
  }

  public static getConfigForm() {
    return {
      schema: [titleField, entityField("weather", "weather", true), entityField("sun", "sun"), liteField],
    };
  }

  public static getEntitySuggestion(_hass: HassLike, entityId: string) {
    if (!entityId.startsWith("weather.")) return null;
    return { config: { type: "custom:oblivion-hud-clock", weather: entityId } };
  }

  public getGridOptions() {
    return { columns: 6, rows: 6, min_rows: 4, min_columns: 3 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.unsubClock = subscribeClock((now) => {
      if (this.lite && now.getSeconds() !== 0 && this.now.getMinutes() === now.getMinutes()) return;
      this.now = now;
    });
    void this.loadForecast();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubClock?.();
    this.unsubForecast?.();
  }

  private async loadForecast() {
    const weather = (this.config as Config | undefined)?.weather;
    if (!weather || !this.hass) return;
    try {
      if (this.hass.connection?.subscribeMessage) {
        this.unsubForecast = await this.hass.connection.subscribeMessage<{ forecast?: Forecast[] }>(
          (msg) => {
            this.forecast = msg.forecast ?? [];
          },
          { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: weather },
        );
        return;
      }
      const result = (await this.hass.callService("weather", "get_forecasts", {
        type: "daily",
        entity_id: weather,
      })) as { response?: Record<string, { forecast?: Forecast[] }> };
      this.forecast = result?.response?.[weather]?.forecast ?? [];
    } catch {
      this.forecast = [];
    }
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has("hass") && this.forecast.length === 0) void this.loadForecast();
  }

  private clockSvg() {
    const lite = this.lite || animationsPaused(this.lite);
    const cx = 100;
    const cy = 100;
    const zoned = zonedClock(this.now, this.hass?.config?.time_zone);
    const h = zoned.hour;
    const m = zoned.minute;
    const s = lite ? 0 : zoned.second;
    const hDeg = ((h % 12) + m / 60) * 30;
    const mDeg = (m + s / 60) * 6;
    const sDeg = s * 6;
    const ticks = [];
    for (let i = 0; i < 60; i++) {
      const d = i * 6;
      if (i % 5 === 0) {
        const [x1, y1] = polar(cx, cy, 88, d);
        const [x2, y2] = polar(cx, cy, 80, d);
        ticks.push(svg`<line x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke=${i % 15 === 0 ? "var(--ob-ink-2)" : "var(--ob-ink-3)"} stroke-width=${i % 15 === 0 ? 1.6 : 1.1}></line>`);
      } else {
        const [x, y] = polar(cx, cy, 85, d);
        ticks.push(svg`<circle cx=${x} cy=${y} r="0.85" fill="var(--ob-line-strong)"></circle>`);
      }
    }
    const [hx, hy] = polar(cx, cy, 44, hDeg);
    const [mx, my] = polar(cx, cy, 65, mDeg);
    const [sx, sy] = polar(cx, cy, 72, sDeg);
    const [stx, sty] = polar(cx, cy, 16, sDeg + 180);
    return svg`
      <svg viewBox="0 0 200 200" width="168" height="168" role="img" aria-label="Analog clock">
        ${ticks}
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--ob-line)" stroke-width="0.9"></circle>
        ${lite ? "" : svg`<circle cx="100" cy="100" r="52" fill="none" stroke="var(--ob-line)" stroke-width="0.7" stroke-dasharray="2 4"></circle>`}
        <path d=${arcPath(cx, cy, 66, 264, 360)} fill="none" stroke="var(--ob-cyan)" stroke-width="4.5" stroke-opacity="0.32"></path>
        <path d=${arcPath(cx, cy, 66, 0, 131)} fill="none" stroke="var(--ob-mint)" stroke-width="4.5" stroke-opacity="0.28"></path>
        ${[["12", 0], ["3", 90], ["6", 180], ["9", 270]].map(([lbl, deg]) => {
          const [x, y] = polar(cx, cy, 96, Number(deg));
          return svg`<text x=${x} y=${y + 3} text-anchor="middle" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9.5">${lbl}</text>`;
        })}
        <line x1="100" y1="100" x2=${hx} y2=${hy} stroke="var(--ob-ink)" stroke-width="2.8" stroke-linecap="round"></line>
        <line x1="100" y1="100" x2=${mx} y2=${my} stroke="var(--ob-cyan)" stroke-width="1.9" stroke-linecap="round"></line>
        ${lite ? "" : svg`<line x1=${stx} y1=${sty} x2=${sx} y2=${sy} stroke="var(--ob-alert)" stroke-width="1" stroke-linecap="round"></line>`}
        <circle cx="100" cy="100" r="4.2" fill="var(--ob-panel)" stroke="var(--ob-ink)" stroke-width="1.6"></circle>
      </svg>
    `;
  }

  protected render() {
    const c = this.config as Config;
    const weather = c?.weather ? this.hass?.states[c.weather] : undefined;
    const sun = this.hass?.states[c?.sun ?? "sun.sun"];
    const temp = weather ? Number(weather.attributes.temperature) : NaN;
    const language = this.hass?.language ?? "en";
    const timeZone = this.hass?.config?.time_zone;
    const time = formatZonedTime(this.now, language, timeZone, {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: this.lite ? undefined : "short",
    });
    const days = this.forecast.slice(0, 5);
    return html`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${c?.title ?? "HUD Clock & Weather"}</span>
            <span class="note">${weather?.attributes.attribution ?? ""}</span>
          </div>
          ${!weather || isUnavailable(weather.state)
            ? html`<div class="unavailable">WEATHER UNAVAILABLE</div>`
            : html`
                <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
                  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                    ${this.clockSvg()}
                    <div class="mono" style="font-size:11px;font-weight:600;color:var(--ob-cyan);padding:2px 9px;border:1px solid var(--ob-line-strong);border-radius:2px;background:var(--ob-panel-2);">${time}</div>
                  </div>
                  <div style="flex:1;min-width:140px;">
                    <div class="mono" style="font-size:42px;font-weight:600;line-height:1;">${Number.isFinite(temp) ? `${formatTemp(temp, 0)} °C` : "—"}</div>
                    <div style="font-size:14px;font-weight:600;margin:6px 0;">${String(weather.state).replace(/_/g, " ")}</div>
                    <div class="mono muted" style="font-size:10.5px;line-height:1.65;">
                      Wind ${weather.attributes.wind_bearing ?? ""} ${weather.attributes.wind_speed ?? "—"} ·
                      Pressure ${weather.attributes.pressure ?? "—"}<br />
                      Sun ${sun?.attributes.next_rising ? formatZonedTime(new Date(String(sun.attributes.next_rising)), language, timeZone, { hour: "2-digit", minute: "2-digit" }) : "—"}
                      –
                      ${sun?.attributes.next_setting ? formatZonedTime(new Date(String(sun.attributes.next_setting)), language, timeZone, { hour: "2-digit", minute: "2-digit" }) : "—"}
                    </div>
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(${Math.max(days.length, 1)},1fr);gap:6px;margin-top:12px;">
                  ${days.map((d) => {
                    const day = formatZonedDate(new Date(d.datetime), language, timeZone, { weekday: "short" }).toUpperCase();
                    return html`<div style="text-align:center;border:1px solid var(--ob-line);border-radius:2px;padding:6px 2px;">
                      <div class="mono fine" style="font-size:9px;">${day}</div>
                      <div class="mono" style="font-size:11px;font-weight:600;">${d.temperature ?? "—"}°</div>
                      <div class="mono fine" style="font-size:9.5px;">${d.templow ?? ""}°</div>
                    </div>`;
                  })}
                </div>
              `}
        </div>
      </ha-card>
    `;
  }
}

registerCard("oblivion-hud-clock", OblivionHudClock, {
  name: "Oblivion HUD Clock",
  description: "Analog HUD clock with weather and daily forecast.",
  getEntitySuggestion: OblivionHudClock.getEntitySuggestion,
});
