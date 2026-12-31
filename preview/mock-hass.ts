import type { HassLike } from "../src/shared/types";

function ent(id: string, state: string, attributes: Record<string, unknown> = {}) {
  return { entity_id: id, state, attributes };
}

export function createMockHass(opts: { clear?: boolean } = {}): HassLike {
  const states: HassLike["states"] = {
    "sun.sun": ent("sun.sun", "above_horizon", {
      next_rising: "2026-12-31T15:48:00Z",
      next_setting: "2026-12-31T23:22:00Z",
    }),
    "weather.home": ent("weather.home", "snowy", {
      temperature: -14,
      humidity: 68,
      pressure: 1018,
      wind_speed: 18,
      wind_bearing: "NW",
      friendly_name: "Edmonton",
    }),
    "sensor.indoor_temperature": ent("sensor.indoor_temperature", "21.4", { unit_of_measurement: "°C" }),
    "sensor.outdoor_temperature": ent("sensor.outdoor_temperature", "-14", { unit_of_measurement: "°C" }),
    "sensor.humidity": ent("sensor.humidity", "38", { unit_of_measurement: "%" }),
    "sensor.home_load": ent("sensor.home_load", "3.18", { unit_of_measurement: "kW" }),
    "sensor.solar_power": ent("sensor.solar_power", "1.85", { unit_of_measurement: "kW" }),
    "sensor.battery_power": ent("sensor.battery_power", "0.92", { unit_of_measurement: "kW" }),
    "sensor.battery_soc": ent("sensor.battery_soc", "78", { unit_of_measurement: "%" }),
    "sensor.grid_power": ent("sensor.grid_power", "0.41", { unit_of_measurement: "kW" }),
    "sensor.living_temperature": ent("sensor.living_temperature", "21.6", { unit_of_measurement: "°C" }),
    "sensor.kitchen_temperature": ent("sensor.kitchen_temperature", "21.2", { unit_of_measurement: "°C" }),
    "sensor.bedroom_temperature": ent("sensor.bedroom_temperature", "19.8", { unit_of_measurement: "°C" }),
    "sensor.office_temperature": ent("sensor.office_temperature", "22.1", { unit_of_measurement: "°C" }),
    "sensor.living_humidity": ent("sensor.living_humidity", "38", { unit_of_measurement: "%" }),
    "sensor.kitchen_humidity": ent("sensor.kitchen_humidity", "41", { unit_of_measurement: "%" }),
    "sensor.bedroom_humidity": ent("sensor.bedroom_humidity", "36", { unit_of_measurement: "%" }),
    "sensor.office_humidity": ent("sensor.office_humidity", "35", { unit_of_measurement: "%" }),
    "light.living_1": ent("light.living_1", "on", { brightness: 178, friendly_name: "Living lamp" }),
    "light.living_2": ent("light.living_2", "on", { brightness: 178 }),
    "light.living_3": ent("light.living_3", "off"),
    "light.living_4": ent("light.living_4", "off"),
    "light.kitchen": ent("light.kitchen", "on", { brightness: 255 }),
    "light.bedroom": ent("light.bedroom", "off"),
    "light.office": ent("light.office", "off"),
    "cover.garage": ent("cover.garage", opts.clear ? "closed" : "open", { friendly_name: "Garage door" }),
    "binary_sensor.zimablade": ent("binary_sensor.zimablade", opts.clear ? "on" : "off", { friendly_name: "ZimaBlade" }),
    "binary_sensor.zimaboard": ent("binary_sensor.zimaboard", "on"),
    "sensor.zimaboard_cpu": ent("sensor.zimaboard_cpu", "22"),
    "sensor.zimaboard_mem": ent("sensor.zimaboard_mem", "41"),
    "person.owner": ent("person.owner", "home", { friendly_name: "Owner" }),
    "person.guest": ent("person.guest", "home", { friendly_name: "Guest" }),
    "device_tracker.car": ent("device_tracker.car", "not_home", { friendly_name: "Car" }),
    "climate.home": ent("climate.home", "heat", {
      current_temperature: 21.4,
      temperature: 22.0,
      hvac_action: "heating",
      friendly_name: "Home",
    }),
    "camera.driveway": ent("camera.driveway", "idle", { friendly_name: "Driveway" }),
    "binary_sensor.driveway_motion": ent("binary_sensor.driveway_motion", "on"),
    "media_player.living_room": ent("media_player.living_room", "playing", {
      friendly_name: "Living Room",
      media_title: "StarWaves",
      media_artist: "M83",
      media_duration: 262,
      media_position: 168,
      volume_level: 0.55,
    }),
    "lock.front_door": ent("lock.front_door", "locked", { friendly_name: "Front door" }),
    "lock.patio": ent("lock.patio", "locked", { friendly_name: "Back patio" }),
    "cover.garage_lock": ent("cover.garage", opts.clear ? "closed" : "open"),
    "binary_sensor.office_window": ent("binary_sensor.office_window", "off", { friendly_name: "Office window" }),
    "sensor.download_speed": ent("sensor.download_speed", "184"),
    "sensor.upload_speed": ent("sensor.upload_speed", "62"),
    "sensor.ping": ent("sensor.ping", "11"),
    "sensor.blocked_dns": ent("sensor.blocked_dns", "28.4"),
  };

  return {
    states,
    language: "en",
    config: { time_zone: "America/Edmonton", unit_system: { temperature: "°C" } },
    callService: async () => ({}),
    callWS: async <T>() => ({}) as T,
    connection: {
      subscribeMessage: async (callback) => {
        callback({
          forecast: [
            { datetime: "2026-12-31T12:00:00Z", temperature: -14, templow: -22, condition: "snowy" },
            { datetime: "2027-01-01T12:00:00Z", temperature: -16, templow: -24, condition: "snowy" },
            { datetime: "2027-01-02T12:00:00Z", temperature: -11, templow: -19, condition: "cloudy" },
            { datetime: "2027-01-03T12:00:00Z", temperature: -8, templow: -15, condition: "sunny" },
            { datetime: "2027-01-04T12:00:00Z", temperature: -12, templow: -20, condition: "cloudy" },
          ],
        } as never);
        return () => undefined;
      },
    },
    formatEntityName: (s) => String(s.attributes.friendly_name ?? s.entity_id),
    formatEntityState: (s) => s.state,
  };
}
