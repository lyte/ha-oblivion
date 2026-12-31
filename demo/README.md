# Demo Home Assistant

```bash
npm run build
docker compose -f demo/docker-compose.yml up
```

Open http://localhost:8123, finish onboarding, then pick the Oblivion theme.

The demo stack mounts generated themes and the built card bundle. Template sensors match `examples/dashboard.yaml`.
