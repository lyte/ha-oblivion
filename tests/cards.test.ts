import { describe, expect, it, beforeAll } from "vitest";
import "../src/index";
import { createMockHass } from "../preview/mock-hass";

const tags = [
  "oblivion-compass-header",
  "oblivion-hud-clock",
  "oblivion-room-tile",
  "oblivion-pitch-ladder",
  "oblivion-alert-strip",
  "oblivion-telemetry-matrix",
  "oblivion-energy-flow",
  "oblivion-topographic-history",
  "oblivion-prism-overview",
  "oblivion-orbital-radar",
  "oblivion-vernier-thermostat",
  "oblivion-camera-reticle",
  "oblivion-orbital-media",
  "oblivion-perimeter-bitmask",
  "oblivion-throughput-sonar",
];

describe("card registry", () => {
  beforeAll(() => {
    // custom elements registered by importing the bundle
  });

  it("registers every card in the picker with preview", () => {
    const cards = (window as Window & { customCards?: Array<{ type: string; preview?: boolean; name?: string }> }).customCards ?? [];
    for (const tag of tags) {
      expect(customElements.get(tag)).toBeTruthy();
      const entry = cards.find((c) => c.type === tag);
      expect(entry?.preview).toBe(true);
      expect(entry?.name).toBeTruthy();
    }
  });

  it("provides stub config, editor form, and grid options", () => {
    const hass = createMockHass();
    for (const tag of tags) {
      const Ctor = customElements.get(tag) as CustomElementConstructor & {
        getStubConfig: (h: unknown, a: string[], b: string[]) => Record<string, unknown>;
        getConfigForm?: () => { schema: unknown[] };
        getConfigElement?: () => HTMLElement;
      };
      const stub = Ctor.getStubConfig(hass, Object.keys(hass.states), []);
      expect(stub).toBeTruthy();
      expect(Ctor.getConfigForm || Ctor.getConfigElement).toBeTruthy();
      const el = document.createElement(tag) as HTMLElement & {
        setConfig: (c: unknown) => void;
        getGridOptions: () => { columns?: number | string };
        hass?: unknown;
      };
      el.setConfig({ type: `custom:${tag}`, ...stub });
      el.hass = hass;
      expect(el.getGridOptions().columns).toBeTruthy();
    }
  });

  it("shows ALL CLEAR when no triggers match", async () => {
    const el = document.createElement("oblivion-alert-strip") as HTMLElement & {
      setConfig: (c: unknown) => void;
      hass?: unknown;
      updateComplete: Promise<unknown>;
    };
    el.setConfig({
      type: "custom:oblivion-alert-strip",
      triggers: [{ entity: "cover.garage", state: "open" }],
    });
    el.hass = createMockHass({ clear: true });
    document.body.append(el);
    await el.updateComplete;
    expect(el.shadowRoot?.textContent).toContain("ALL CLEAR");
    el.remove();
  });
});
