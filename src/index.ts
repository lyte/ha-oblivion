import { loadOblivionFonts } from "./shared/fonts";
import "./cards/compass-header";
import "./cards/hud-clock";
import "./cards/room-tile";
import "./cards/pitch-ladder";
import "./cards/alert-strip";
import "./cards/telemetry-matrix";
import "./cards/energy-flow";
import "./cards/topographic-history";
import "./cards/prism-overview";
import "./cards/orbital-radar";
import "./cards/vernier-thermostat";
import "./cards/camera-reticle";
import "./cards/orbital-media";
import "./cards/perimeter-bitmask";
import "./cards/throughput-sonar";

loadOblivionFonts();

console.info(
  "%c OBLIVION %c ha-oblivion cards · futuristicvlad ",
  "background:#4FD1E8;color:#05090E;font-weight:700;",
  "background:#0A111A;color:#EAF3FA;",
);
