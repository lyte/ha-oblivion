import { test } from "@playwright/test";
import { mkdirSync } from "node:fs";

const shots = [
  { name: "dark-desktop", theme: "dark", width: 1440, height: 1100 },
  { name: "day-desktop", theme: "day", width: 1440, height: 1100 },
  { name: "lite-desktop", theme: "lite", width: 1440, height: 1100 },
  { name: "dark-tablet", theme: "dark", width: 1280, height: 800, kiosk: true },
  { name: "day-tablet", theme: "day", width: 1280, height: 800, kiosk: true },
  { name: "lite-tablet", theme: "lite", width: 1280, height: 800, kiosk: true },
  { name: "dark-phone", theme: "dark", width: 390, height: 844 },
  { name: "day-phone", theme: "day", width: 390, height: 844 },
  { name: "lite-phone", theme: "lite", width: 390, height: 844 },
];

test("capture example dashboard screenshots", async ({ page }) => {
  mkdirSync("docs/screenshots", { recursive: true });
  mkdirSync("/opt/cursor/artifacts", { recursive: true });
  for (const shot of shots) {
    await page.setViewportSize({ width: shot.width, height: shot.height });
    const q = new URLSearchParams({ theme: shot.theme, ...(shot.kiosk ? { kiosk: "1" } : {}) });
    await page.goto(`/?${q.toString()}`, { waitUntil: "commit" });
    await page.waitForSelector("oblivion-compass-header");
    await page.waitForTimeout(800);
    const path = `docs/screenshots/${shot.name}.png`;
    await page.screenshot({ path, fullPage: true });
    await page.screenshot({ path: `/opt/cursor/artifacts/${shot.name}.png`, fullPage: true });
  }
});
