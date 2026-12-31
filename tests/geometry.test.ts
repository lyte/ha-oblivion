import { describe, expect, it } from "vitest";
import { clamp, formatTemp, polar, iso } from "../src/shared/geometry";
import { isUnavailable, numericState } from "../src/shared/types";

describe("geometry", () => {
  it("places 12 o'clock above the center", () => {
    const [x, y] = polar(100, 100, 50, 0);
    expect(x).toBeCloseTo(100);
    expect(y).toBeCloseTo(50);
  });

  it("projects isometric origin", () => {
    expect(iso(10, 20, 0, 0, 0)).toEqual([10, 20]);
  });

  it("formats negative temperatures with a minus sign", () => {
    expect(formatTemp(-14, 0)).toBe("−14");
  });

  it("clamps values", () => {
    expect(clamp(12, 0, 10)).toBe(10);
  });
});

describe("entity helpers", () => {
  it("treats unavailable and unknown as missing", () => {
    expect(isUnavailable("unavailable")).toBe(true);
    expect(isUnavailable("unknown")).toBe(true);
    expect(isUnavailable("on")).toBe(false);
  });

  it("parses numeric states", () => {
    expect(numericState({ entity_id: "sensor.x", state: "21.4", attributes: {} })).toBe(21.4);
    expect(numericState({ entity_id: "sensor.x", state: "unavailable", attributes: {} })).toBeNull();
  });
});
