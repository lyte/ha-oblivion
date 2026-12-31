# Oblivion

Home Assistant theme pack and dashboard cards in the GMUNK *Oblivion* movie UI language.

Author: **futuristicvlad**

![Oblivion dark desktop](docs/screenshots/dark-desktop.png)

## What you get

- Theme **Oblivion** with dark and day modes
- Theme **Oblivion Lite** with dark and day modes (no glow, no animation, minute clock, outline charts)
- Fifteen custom cards that follow the same tokens
- Self-hosted Space Grotesk and JetBrains Mono subsets

The theme works without card-mod.

## Install

This repository holds both the themes and the cards so they can be developed together. The Home Assistant Marketplace installs **one content type per repository**.

### Manual (themes and cards)

1. Copy `themes/ha-oblivion.yaml` into your Home Assistant `themes` folder.
2. Confirm `configuration.yaml` still has:

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

3. Copy `dist/ha-oblivion.js` and the `dist/fonts` folder to `config/www/community/ha-oblivion/`.
4. Add a dashboard resource: `/local/community/ha-oblivion/ha-oblivion.js` as a JavaScript module.
5. Reload themes, pick **Oblivion** or **Oblivion Lite** in your profile, and add cards from the picker.

Theme-only users can also load `/local/community/ha-oblivion/oblivion-fonts.js` with `frontend.extra_module_url`. Cards already load the fonts once. Without either, the UI falls back to system fonts.

### Marketplace

- To install the **cards**, add this repository as a Dashboard plugin. Releases ship `ha-oblivion.zip` (Home Assistant 2026.12+) and a single-file `ha-oblivion.js`.
- To install the **themes** from the Marketplace, a companion repository that contains only `themes/ha-oblivion.yaml`, `hacs.json`, and a README with screenshots is required. This development repo is not split.

A companion theme repository would need:

- Public GitHub repo with `hacs.json` (`name`, optional `homeassistant`)
- `themes/ha-oblivion.yaml` generated from the same token source
- README with dark and day screenshots
- Marketplace validation with `category: theme`

## Theme selection

Profile → Theme → **Oblivion** or **Oblivion Lite**. Dark/light follows your Home Assistant appearance setting. Day mode uses the approved light tokens.

Lite mode sets `--oblivion-lite: 1`. Cards also accept `lite: true`.

## Cards

Every card is in the picker with a live preview and a visual editor. Unavailable and unknown entities render a clear fallback. Animations pause when the tab is hidden and when `prefers-reduced-motion` is set.

| Card | Type | Role |
| --- | --- | --- |
| Compass header | `custom:oblivion-compass-header` | Compass ruler, date, lights, alerts, indoor/outdoor/solar |
| HUD clock + weather | `custom:oblivion-hud-clock` | Live analog clock, weather entity, daily forecast |
| Room tile | `custom:oblivion-room-tile` | Lights, temperature, humidity, tap/hold |
| Pitch-ladder gauge | `custom:oblivion-pitch-ladder` | 1–3 vertical scales with band, target, alerts |
| Alert strip | `custom:oblivion-alert-strip` | Coral hatch alerts and calm ALL CLEAR |
| Telemetry matrix | `custom:oblivion-telemetry-matrix` | Device LED checks and summary tiles |
| Energy flow | `custom:oblivion-energy-flow` | Ballistic arcs for solar, battery, grid, home |
| Topographic history | `custom:oblivion-topographic-history` | 7×24 history ridgeline and peak callout |
| Prism overview | `custom:oblivion-prism-overview` | 2.5D isometric rooms |
| Orbital radar | `custom:oblivion-orbital-radar` | Presence on geofence rings |
| Vernier thermostat | `custom:oblivion-vernier-thermostat` | 270° climate dial and setpoint |
| Camera reticle | `custom:oblivion-camera-reticle` | Camera feed, reticle, optional motion box |
| Orbital media | `custom:oblivion-orbital-media` | Nested progress/volume rings and transport |
| Perimeter bitmask | `custom:oblivion-perimeter-bitmask` | Doors, windows, locks |
| Throughput sonar | `custom:oblivion-throughput-sonar` | Download above / upload below a horizon |

Example dashboards: `examples/dashboard.yaml` and `examples/kiosk.yaml`.

## Screenshots

| Dark | Day | Lite |
| --- | --- | --- |
| ![Dark](docs/screenshots/dark-desktop.png) | ![Day](docs/screenshots/day-desktop.png) | ![Lite](docs/screenshots/lite-desktop.png) |

Tablet 1280×800 and phone 390×844 captures live in `docs/screenshots/`.

## Kiosk tips

- Use the kiosk example on a 1280×800 tablet.
- Keep the alert strip visible with `hide_when_clear: false` so ALL CLEAR stays on screen.
- Prefer **Oblivion Lite** on always-on panels.

## Develop

```bash
npm install
npm run generate
npm test
npm run build
npm run dev
```

Demo Home Assistant:

```bash
npm run build
docker compose -f demo/docker-compose.yml up
```

Tokens live in `tokens/tokens.json`. `npm run generate` writes the theme YAML and card token module from that file.

## License

MIT. Fonts are SIL OFL 1.1 (`fonts/OFL-SpaceGrotesk.txt`, `fonts/OFL-JetBrainsMono.txt`).

Credit: futuristicvlad
