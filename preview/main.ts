import "../src/index";
import { createMockHass } from "./mock-hass";
import tokens from "../tokens/tokens.json";

const params = new URLSearchParams(location.search);
const theme = params.get("theme") ?? "dark";
const kiosk = params.get("kiosk") === "1";
document.body.className = theme === "day" ? "day" : theme === "lite" ? "dark lite" : "dark";

const mode = theme === "day" ? tokens.modes.day : theme === "lite" ? tokens.modes.liteDark : tokens.modes.dark;
const root = document.documentElement;
const map: Record<string, string> = {
  "--oblivion-bg": mode.bg,
  "--oblivion-panel": mode.panel,
  "--oblivion-panel-2": mode.panel2,
  "--oblivion-ink": mode.ink,
  "--oblivion-ink-2": mode.ink2,
  "--oblivion-ink-3": mode.ink3,
  "--oblivion-cyan": mode.cyan,
  "--oblivion-mint": mode.mint,
  "--oblivion-alert": mode.alert,
  "--oblivion-alert-hi": mode.alertHi,
  "--oblivion-silver": mode.silver,
  "--oblivion-line": mode.line,
  "--oblivion-line-strong": mode.lineStrong,
  "--oblivion-cyan-tint": mode.cyanTint,
  "--oblivion-mint-tint": mode.mintTint,
  "--oblivion-alert-tint": mode.alertTint,
  "--oblivion-silver-tint": mode.silverTint,
  "--oblivion-badge-bg": mode.badgeBg,
  "--oblivion-bracket-color": mode.bracket,
  "--oblivion-bracket-far": mode.bracketFar,
  "--oblivion-lite": mode.lite || theme === "lite" ? "1" : "0",
  "--oblivion-grid-color": mode.gridFine,
};
for (const [k, v] of Object.entries(map)) root.style.setProperty(k, v);

const hass = createMockHass({ clear: kiosk });

function card(tag: string, config: Record<string, unknown>) {
  const el = document.createElement(tag) as HTMLElement & { hass?: unknown; setConfig: (c: unknown) => void };
  el.setConfig({ type: `custom:${tag}`, ...config });
  el.hass = hass;
  return el;
}

const app = document.getElementById("app")!;
app.append(
  card("oblivion-compass-header", {
    title: kiosk ? "HOME COMMAND · KIOSK" : "HOME COMMAND",
    location: "EDMONTON, AB",
    indoor_temp: "sensor.indoor_temperature",
    outdoor_temp: "sensor.outdoor_temperature",
    solar: "sensor.solar_power",
    lights: ["light.living_1", "light.living_2", "light.kitchen", "light.bedroom", "light.office"],
    alerts: kiosk ? [] : ["cover.garage", "binary_sensor.zimablade"],
  }),
  card("oblivion-alert-strip", {
    hide_when_clear: false,
    clear_message: "All systems nominal",
    triggers: kiosk
      ? [{ entity: "cover.garage", state: "open", label: "Garage door open" }]
      : [
          { entity: "cover.garage", state: "open", label: "Garage door open", detail: "18 min · −2.1 °C inside bay" },
          { entity: "binary_sensor.zimablade", state: "off", label: "ZimaBlade offline", detail: "last ping 14m ago" },
        ],
    actions: [{ label: "CLOSE GARAGE", tap_action: { action: "call-service", service: "cover.close_cover", entity: "cover.garage" } }],
  }),
);

const row1 = document.createElement("div");
row1.className = "row three";
const rooms = document.createElement("div");
rooms.className = "rooms";
rooms.append(
  card("oblivion-room-tile", { title: "Living Room", subtitle: "2 of 4 lights · Sonos playing", lights: ["light.living_1", "light.living_2", "light.living_3", "light.living_4"], temperature: "sensor.living_temperature", humidity: "sensor.living_humidity" }),
  card("oblivion-room-tile", { title: "Kitchen", subtitle: "Under-cabinet strip active", lights: ["light.kitchen"], temperature: "sensor.kitchen_temperature", humidity: "sensor.kitchen_humidity" }),
  card("oblivion-room-tile", { title: "Bedroom", subtitle: "Night standby · Blinds 0%", lights: ["light.bedroom"], temperature: "sensor.bedroom_temperature", humidity: "sensor.bedroom_humidity" }),
  card("oblivion-room-tile", { title: "Office", subtitle: "Mac mini Zion · 28 W idle", lights: ["light.office"], temperature: "sensor.office_temperature", humidity: "sensor.office_humidity" }),
);
row1.append(
  card("oblivion-hud-clock", { title: "HUD Clock & Edmonton Weather", weather: "weather.home", sun: "sun.sun" }),
  rooms,
  card("oblivion-pitch-ladder", {
    title: "Pitch-Ladder Gauges",
    gauges: [
      { entity: "sensor.indoor_temperature", name: "Indoor temp", min: 16, max: 26, target: 21.5, normal_min: 19, normal_max: 22.5, unit: "°C" },
      { entity: "sensor.humidity", name: "Humidity", min: 20, max: 65, target: 42, normal_min: 35, normal_max: 50, unit: "%" },
      { entity: "sensor.home_load", name: "Home load", min: 0, max: 6, alert_high: 4.8, normal_min: 0.5, normal_max: 4.2, unit: "kW" },
    ],
  }),
);
app.append(row1);

const row2 = document.createElement("div");
row2.className = "row two";
row2.append(
  card("oblivion-telemetry-matrix", {
    title: "Device Telemetry LED Matrix",
    columns: ["PING", "CPU", "MEM"],
    rows: [
      { name: "Zimaboard", checks: ["binary_sensor.zimaboard", "sensor.zimaboard_cpu", "sensor.zimaboard_mem"] },
      { name: "ZimaBlade", checks: ["binary_sensor.zimablade", "binary_sensor.zimablade", "binary_sensor.zimablade"] },
      { name: "Raspberry Pi 5", checks: ["binary_sensor.zimaboard", "sensor.zimaboard_cpu", "sensor.zimaboard_mem"] },
      { name: "Mac mini M4", checks: ["binary_sensor.zimaboard", "sensor.zimaboard_cpu", "sensor.zimaboard_mem"] },
    ],
  }),
  card("oblivion-energy-flow", {
    solar: "sensor.solar_power",
    battery: "sensor.battery_power",
    battery_soc: "sensor.battery_soc",
    grid: "sensor.grid_power",
    home: "sensor.home_load",
  }),
);
app.append(row2);

const row3 = document.createElement("div");
row3.className = "row two";
row3.append(
  card("oblivion-topographic-history", { title: "Topographic History · 7d × 24h Home Power", entity: "sensor.home_load" }),
  card("oblivion-prism-overview", {
    title: "Prism Room Overview · 2.5D Floorplan",
    rooms: [
      { name: "Living", temperature: "sensor.living_temperature", lights: ["light.living_1", "light.living_2"] },
      { name: "Kitchen", temperature: "sensor.kitchen_temperature", lights: ["light.kitchen"] },
      { name: "Bedroom", temperature: "sensor.bedroom_temperature", lights: ["light.bedroom"] },
      { name: "Office", temperature: "sensor.office_temperature", lights: ["light.office"] },
      { name: "Garage", temperature: "sensor.outdoor_temperature", alert: "cover.garage" },
    ],
  }),
);
app.append(row3);

const row4 = document.createElement("div");
row4.className = "row two";
row4.append(
  card("oblivion-orbital-radar", { entities: ["person.owner", "person.guest", "device_tracker.car"] }),
  card("oblivion-vernier-thermostat", { entity: "climate.home", outdoor: "sensor.outdoor_temperature" }),
);
app.append(row4);

const row5 = document.createElement("div");
row5.className = "row two";
row5.append(
  card("oblivion-camera-reticle", { entity: "camera.driveway", motion: "binary_sensor.driveway_motion" }),
  card("oblivion-orbital-media", { entity: "media_player.living_room" }),
);
app.append(row5);

const row6 = document.createElement("div");
row6.className = "row two";
row6.append(
  card("oblivion-perimeter-bitmask", { entities: ["lock.front_door", "lock.patio", "cover.garage", "binary_sensor.office_window"] }),
  card("oblivion-throughput-sonar", { download: "sensor.download_speed", upload: "sensor.upload_speed", ping: "sensor.ping", blocked: "sensor.blocked_dns" }),
);
app.append(row6);
