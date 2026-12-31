import { LitElement, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { oblivionStyles } from "./styles";
import type { GridOptions, HassLike, LovelaceCardConfig } from "./types";

export abstract class OblivionCard extends LitElement {
  static styles = [oblivionStyles];

  @property({ attribute: false }) public hass?: HassLike;
  @state() protected config?: LovelaceCardConfig;
  @property({ type: Boolean, reflect: true }) public preview = false;

  public setConfig(config: LovelaceCardConfig): void {
    this.config = { ...config };
  }

  protected get lite(): boolean {
    if (this.config?.lite === true) return true;
    if (this.config?.lite === false) return false;
    const host = this.renderRoot instanceof ShadowRoot ? this : this;
    const value = getComputedStyle(host).getPropertyValue("--oblivion-lite").trim();
    return value === "1" || value === "true";
  }

  protected updated(_changed: PropertyValues): void {
    this.toggleAttribute("lite", this.lite);
    this.dataset.lite = this.lite ? "1" : "0";
  }

  public getCardSize(): number {
    return 3;
  }

  public getGridOptions(): GridOptions {
    return { columns: 6, rows: "auto", min_columns: 3 };
  }

  protected unavailable(label = "UNAVAILABLE") {
    return this.renderUnavailable(label);
  }

  protected renderUnavailable(label: string) {
    return label;
  }
}

export function registerCard(
  tag: string,
  ctor: CustomElementConstructor,
  meta: {
    name: string;
    description: string;
    getEntitySuggestion?: (hass: HassLike, entityId: string) => unknown;
  },
): void {
  if (!customElements.get(tag)) customElements.define(tag, ctor);
  const w = window as Window & {
    customCards?: Array<Record<string, unknown>>;
  };
  w.customCards = w.customCards || [];
  if (!w.customCards.some((c) => c.type === tag)) {
    w.customCards.push({
      type: tag,
      name: meta.name,
      description: meta.description,
      preview: true,
      documentationURL: "https://github.com/lyte/ha-oblivion",
      getEntitySuggestion: meta.getEntitySuggestion,
    });
  }
}
