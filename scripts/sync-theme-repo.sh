#!/usr/bin/env bash
# Copy the generated theme YAML into a local clone of lyte/ha-oblivion-theme.
# No extra GitHub token is required for this local copy.
# Author: futuristicvlad
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:-}"

if [[ -z "$DEST" ]]; then
  echo "Usage: scripts/sync-theme-repo.sh /path/to/ha-oblivion-theme" >&2
  exit 1
fi

node "$ROOT/scripts/generate-theme.mjs"
mkdir -p "$DEST/themes"
cp "$ROOT/themes/ha-oblivion.yaml" "$DEST/themes/ha-oblivion.yaml"
echo "Copied themes/ha-oblivion.yaml to $DEST"
echo "Commit and open a pull request in the theme repository."
