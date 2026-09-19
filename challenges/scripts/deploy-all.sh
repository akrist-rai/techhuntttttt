#!/usr/bin/env bash
# Deploys every Vercel-hosted site under sites/ to production.
#
# Six sites use @sveltejs/adapter-node instead (committee-portal,
# techcorp, netdiag, config-merge, filedrop, the-vault — see
# DEPLOYMENT.md's "adapter split" section for why) and need a real
# persistent-process host (Render, a VM). This script skips those
# automatically and lists them at the end — it doesn't deploy them.
#
# Prerequisites for the Vercel-hosted sites (one-time, per site, see
# DEPLOYMENT.md):
#   - `vercel link` run inside that site's directory, so it's associated
#     with a Vercel project
#   - `PUBLIC_HUB_ORIGIN` set as an environment variable on that Vercel
#     project (dashboard, or `vercel env add PUBLIC_HUB_ORIGIN production`)
#
# This script only deploys already-linked sites — it doesn't create
# Vercel projects or set env vars for you.
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v vercel >/dev/null 2>&1; then
  echo "vercel CLI not found — install with: npm i -g vercel" >&2
  exit 1
fi

failed=()
skipped_node=()

for dir in sites/*/; do
  name=$(basename "$dir")

  if grep -q "adapter-node" "$dir/vite.config.js" 2>/dev/null; then
    skipped_node+=("$name")
    continue
  fi

  if [ ! -d "$dir/.vercel" ]; then
    echo "skip $name: not linked yet (run 'vercel link' inside $dir first)"
    continue
  fi
  echo "=== deploying $name ==="
  if (cd "$dir" && vercel --prod --yes); then
    echo "=== $name OK ==="
  else
    echo "=== $name FAILED ==="
    failed+=("$name")
  fi
done

if [ "${#skipped_node[@]}" -gt 0 ]; then
  echo ""
  echo "Skipped (need a persistent-process host, not Vercel — see DEPLOYMENT.md): ${skipped_node[*]}"
fi

if [ "${#failed[@]}" -gt 0 ]; then
  echo ""
  echo "Failed: ${failed[*]}"
  exit 1
fi

echo ""
echo "All linked Vercel sites deployed."
