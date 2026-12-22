#!/bin/bash
# Puts the style and the scripts of the version online now next to the new ones: for a minute after a deploy Cloudflare may
# still serve an old page, and without its style it came out bare (2026-12-22). Their names carry the SHA-256 of the
# content, checked here. Never stops a deploy.
# Usage: keep_previous.sh <site address> <public folder>
set -uo pipefail
base="${1%/}"
public="$2"

page=$(curl -fsS --max-time 20 "$base/") || { echo "::warning::the page online could not be read: nothing kept"; exit 0; }
grep -oE '/(css|js)/[a-z]+\.[0-9a-f]{64}\.(css|js)' <<< "$page" | sort -u | while read -r path; do
  [ -e "$public$path" ] && continue
  hash=$(grep -oE '[0-9a-f]{64}' <<< "$path")
  file=$(mktemp)
  if curl -fsS --max-time 20 -o "$file" "$base$path" && echo "$hash  $file" | sha256sum -c --status; then
    mkdir -p "$(dirname "$public$path")"
    mv "$file" "$public$path"
    chmod 644 "$public$path"
    echo "kept $path"
  else
    echo "::warning::$path could not be kept"
  fi
done
exit 0
