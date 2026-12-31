# Oblivion Cards

Home Assistant dashboard cards in the GMUNK *Oblivion* movie UI language.

Author: **futuristicvlad**

![Oblivion dark desktop](docs/screenshots/dark-desktop.png)

This repository is the **cards (plugin)** package. The matching themes live in the companion Marketplace theme repo: [lyte/ha-oblivion-theme](https://github.com/lyte/ha-oblivion-theme).

## What you get

- Fifteen custom cards that follow the Oblivion tokens
- Self-hosted Space Grotesk and JetBrains Mono subsets
- Optional `oblivion-fonts.js` font loader for theme-only installs
- Generated theme YAML kept here as the source copied to the theme repo

The theme works without card-mod.

## Install

The Home Assistant Marketplace installs **one content type per repository**.

### Marketplace

1. Install the **theme** from [lyte/ha-oblivion-theme](https://github.com/lyte/ha-oblivion-theme).
2. Install the **cards** from this repository as a Dashboard plugin. Releases ship `ha-oblivion.zip` (Home Assistant 2026.12+) and a single-file `ha-oblivion.js`.

### Manual

1. Install the theme from [lyte/ha-oblivion-theme](https://github.com/lyte/ha-oblivion-theme), or copy `themes/ha-oblivion.yaml` from this repo into `themes/`.
2. Confirm `configuration.yaml` still has:

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

3. Copy `dist/ha-oblivion.js` and the `dist/fonts` folder to `config/www/community/ha-oblivion/`.
4. Add a dashboard resource: `/local/community/ha-oblivion/ha-oblivion.js` as a JavaScript module.
5. Reload themes, pick **Oblivion** or **Oblivion Lite** in your profile, and add cards from the picker.

Theme-only users can load `/local/community/ha-oblivion/oblivion-fonts.js` with `frontend.extra_module_url`. Cards already load the fonts once. Without either, the UI falls back to system fonts.

## Theme selection

Profile → Theme → **Oblivion** or **Oblivion Lite**. Dark/light follows your Home Assistant appearance setting. Day mode uses the approved light tokens.

Lite mode sets `--oblivion-lite: 1`. Cards also accept `lite: true`.

The HUD clock uses `hass.config.time_zone` from Home Assistant, not the browser clock.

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

## Theme sync

`themes/ha-oblivion.yaml` is generated from `tokens/tokens.json`. The companion theme repo pulls that file with a GitHub Action and opens a pull request when it drifts. No extra secret is required: the source repo is public, and the theme repo uses its own `GITHUB_TOKEN` to open the sync PR.

Local copy:

```bash
scripts/sync-theme-repo.sh /path/to/ha-oblivion-theme
```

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

## License

MIT. Fonts are SIL OFL 1.1 (`fonts/OFL-SpaceGrotesk.txt`, `fonts/OFL-JetBrainsMono.txt`).

Credit: futuristicvlad
