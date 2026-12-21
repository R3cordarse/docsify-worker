#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

export HOME="$PWD/.home"
export XDG_CONFIG_HOME="$PWD/.config"
export WRANGLER_HOME="$PWD/.wrangler-home"

node scripts/generate-sidebar.mjs
exec ./node_modules/.bin/wrangler dev --port 8787 "$@"
