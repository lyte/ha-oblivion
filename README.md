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
5. Reload themes, pick **Oblivion** or **Oblivion Lite** in your profile, and add cards from the picker. The beginner walkthrough is in [Add a card to a dashboard](#add-a-card-to-a-dashboard).

Theme-only users can load `/local/community/ha-oblivion/oblivion-fonts.js` with `frontend.extra_module_url`. Cards already load the fonts once. Without either, the UI falls back to system fonts.

## Theme selection

Profile → Theme → **Oblivion** or **Oblivion Lite**. Dark/light follows your Home Assistant appearance setting. Day mode uses the approved light tokens.

Lite mode sets `--oblivion-lite: 1`. Cards also accept `lite: true`.

The HUD clock uses `hass.config.time_zone` from Home Assistant, not the browser clock.

## Add a card to a dashboard

This walkthrough adds one **Oblivion Room Tile**. The same steps work for every Oblivion card. A full sections dashboard is in [`examples/dashboard.yaml`](examples/dashboard.yaml).

### 1. Confirm the card resource is loaded

The cards are a JavaScript module. Home Assistant has to load that file before the cards appear in the picker.

**Marketplace install**

1. Go to **Settings > Marketplace**, open this repository, and select **Install**.
2. The Marketplace copies the files to `www/community/ha-oblivion/` and adds the resource `/local/community/ha-oblivion/ha-oblivion.js` as a JavaScript module. A version such as `?v=…` on that URL is normal.
3. If a repair asks you to restart Home Assistant because the `www` folder is new, restart, then continue.
4. Hard-refresh the browser: `Ctrl+Shift+R` on Windows or Linux, `Cmd+Shift+R` on a Mac. On a phone, close and reopen the Home Assistant app.

**Manual install**

1. Copy `dist/ha-oblivion.js` and the `dist/fonts` folder into `<HA config>/www/community/ha-oblivion/`. The card file is then served at `/local/community/ha-oblivion/ha-oblivion.js`.
2. If you just created the `www` folder, restart Home Assistant once so it serves `/local/`.
3. Go to **Settings > Dashboards**. Open the three dots menu (**⋮**) in the top right and select **Resources**.
4. Select **Add resource**. Set the URL to `/local/community/ha-oblivion/ha-oblivion.js` and the type to **JavaScript module**. Save.
5. Hard-refresh the browser the same way as above.

On Home Assistant 2026.6 and later, **Resources** is available to administrators. On earlier versions, turn on **Advanced mode** in your user profile if **Resources** is missing.

If you manage dashboard resources in YAML (`resource_mode: yaml`), add this under `lovelace:`. Then open a dashboard, select the three dots menu, and select **Reload resources**:

```yaml
lovelace:
  resource_mode: yaml
  resources:
    - url: /local/community/ha-oblivion/ha-oblivion.js
      type: module
```

To check that the resource is registered, open **Settings > Dashboards > ⋮ > Resources** and look for `/local/community/ha-oblivion/ha-oblivion.js`.

### 2. Optionally select the Oblivion theme

The cards work with the default Home Assistant theme. For the Oblivion look:

1. Install the theme from [lyte/ha-oblivion-theme](https://github.com/lyte/ha-oblivion-theme), or copy `themes/ha-oblivion.yaml` into your `themes` folder and reload themes.
2. Select your name at the bottom of the sidebar to open **User profile**. Under **Theme**, choose **Oblivion** or **Oblivion Lite**.
3. To theme one view only, select **Edit dashboard**, then **Edit view** next to the view name, and select the theme there.

Dark or day mode follows your Home Assistant appearance setting.

### 3. Add the Room tile with the visual editor

The built-in **Overview** dashboard cannot take custom cards. Use a dashboard you created, or take control of a template dashboard first.

1. Open the dashboard. In the top right, select the pencil (**Edit dashboard**). On a phone, that control may be under **Menu**.
2. If this dashboard was created from a template such as **Overview (Legacy)** or **Map**, take control before you add cards:
   1. In the **Edit dashboard** dialog, open the three dots menu and select **Take control**. Some templates open **Take control of your dashboard** directly.
   2. Read the dialog, then select **Take control**. This cannot be undone. The dashboard then stops updating itself when you add devices.
3. Choose a section. In a sections view, select **Add card** in that section. In masonry, panel, or sidebar views, select **Add card** at the bottom right.
4. Open the **By card** tab. Search for `Oblivion` and pick **Oblivion Room Tile**.
5. Fill in the visual editor. Replace the example entity IDs with IDs from your home (**Settings > Devices & services > Entities**, or the entity’s more-info dialog):
   - **Title**: `Living Room`
   - **Subtitle**: optional short line under the title
   - **Lights**: one or more light entities, for example `light.living_room`
   - **Temperature**: a temperature sensor, for example `sensor.living_room_temperature`
   - **Humidity**: a humidity sensor, for example `sensor.living_room_humidity`
   - **Lite**: turn on only if you want this card to skip glow and animation
6. Select **Save**.
7. In the top right, select **Done**.

The Room tile shows how many of those lights are on, the temperature, and the humidity. Tap toggles the first light. Hold opens more-info for the temperature sensor.

To add the clock instead, pick **Oblivion HUD Clock** and set **Weather** to a weather entity such as `weather.home`. **Sun** is optional and defaults to `sun.sun`. The clock uses Home Assistant’s time zone.

### 4. Add the same Room tile with the code editor

1. Follow steps 1–3 above, then add any card, or open the Room tile you already added.
2. In the card dialog, select **Show code editor**.
3. Replace the YAML with this snippet. Use your own entity IDs:

```yaml
type: custom:oblivion-room-tile
title: Living Room
lights:
  - light.living_room
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
```

4. Select **Save**, then **Done**.

The matching HUD clock snippet is:

```yaml
type: custom:oblivion-hud-clock
title: HUD Clock & Weather
weather: weather.home
sun: sun.sun
```

`weather` is required. Other Room tile keys from the card source are `subtitle`, `lite`, `tap_action`, and `hold_action`. The visual editor covers `title`, `subtitle`, `lights`, `temperature`, `humidity`, and `lite`.

### 5. Troubleshooting

**The card is missing from the picker, or the dashboard says “Custom element doesn't exist”**

- Confirm the resource URL is exactly `/local/community/ha-oblivion/ha-oblivion.js` and the type is **JavaScript module**.
- Confirm the file is at `<HA config>/www/community/ha-oblivion/ha-oblivion.js`.
- Hard-refresh the browser so it loads the current file instead of a cached copy.
- Custom cards do not load in safe mode.
- In YAML, the card type must include the `custom:` prefix, for example `custom:oblivion-room-tile`.

**An entity is not showing**

- Use the entity ID, such as `sensor.living_room_temperature`.
- If the temperature or humidity entity is missing, `unavailable`, or `unknown`, the Room tile shows **SENSOR UNAVAILABLE**.
- If a configured sensor has no numeric state, the tile shows an em dash (`—`) for that value.
- The HUD clock requires a weather entity. If that entity is missing, `unavailable`, or `unknown`, the card shows **WEATHER UNAVAILABLE**.

**The theme is not applied**

- Install the theme from [lyte/ha-oblivion-theme](https://github.com/lyte/ha-oblivion-theme). This cards repository does not install the theme by itself through the Marketplace.
- Confirm `configuration.yaml` still includes `frontend: themes: !include_dir_merge_named themes`.
- Reload themes, then select **Oblivion** or **Oblivion Lite** under **User profile > Theme**.
- A view theme overrides the profile theme for that view only. Check **Edit view** if one view still looks different.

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
