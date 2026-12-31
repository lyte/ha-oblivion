import { describe, expect, it } from "vitest";
import { clamp, formatTemp, polar, iso } from "../src/shared/geometry";
import { isUnavailable, numericState } from "../src/shared/types";
import { formatZonedTime, zonedClock } from "../src/shared/timezone";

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

describe("Home Assistant time zone", () => {
  it("reads clock hands in the configured zone rather than UTC", () => {
    const instant = new Date("2026-12-31T18:26:00Z");
    expect(zonedClock(instant, "UTC")).toEqual({ hour: 18, minute: 26, second: 0 });
    expect(zonedClock(instant, "America/Edmonton")).not.toEqual(zonedClock(instant, "UTC"));
    expect(zonedClock(instant, "America/Denver")).toEqual({ hour: 11, minute: 26, second: 0 });
  });

  it("formats the digital readout in the configured zone", () => {
    const instant = new Date("2026-12-31T18:26:00Z");
    const edmonton = formatZonedTime(instant, "en-US", "America/Edmonton", {
      hour: "numeric",
      minute: "2-digit",
    });
    const utc = formatZonedTime(instant, "en-US", "UTC", {
      hour: "numeric",
      minute: "2-digit",
    });
    expect(edmonton).not.toEqual(utc);
    expect(formatZonedTime(instant, "en-US", "America/Denver", { hour: "numeric", minute: "2-digit" })).toMatch(/11:26/);
  });
});
