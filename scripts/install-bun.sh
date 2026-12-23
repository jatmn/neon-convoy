#!/usr/bin/env bash
set -euo pipefail

version=1.5.0
digest=0f8d9d2902aa10918627b102487905f0157633f9d33fa6493ebd69d698772c7a3bf51e163e270b4437b077d3bbc8b467131131366af4df761e6d613c20d1c03e
archive=$(mktemp)
trap 'rm -f "$archive"' EXIT
directory="${RUNNER_TEMP:?}/neon-bun"
mkdir -p "$directory"
curl --fail --silent --show-error --location --connect-timeout 10 --max-time 30 \
  --retry 3 --retry-max-time 60 --output "$archive" \
  "https://registry.npmjs.org/@oven/bun-linux-x64/-/bun-linux-x64-$version.tgz"
printf '%s  %s\n' "$digest" "$archive" | sha512sum --check --status
tar -xzf "$archive" -C "$directory" --strip-components=2 package/bin/bun
"$directory/bun" --revision
printf '%s\n' "$directory" >> "${GITHUB_PATH:?}"
