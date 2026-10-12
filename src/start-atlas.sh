#!/bin/sh
set -eu

# A rebuilt image already contains the brand files. The optional variables let
# the Railway connector apply this small visual update to an existing image.
atlas_root="${1:-/srv}"
mkdir -p "$atlas_root/assets"
if [ ! -f "$atlas_root/assets/atlas-icon.svg" ] && [ -n "${ATLAS_ICON_SVG_B64:-}" ]; then
  printf '%s' "$ATLAS_ICON_SVG_B64" | base64 -d > "$atlas_root/assets/atlas-icon.svg"
fi
if [ ! -f "$atlas_root/assets/favicon.ico" ] && [ -n "${ATLAS_ICON_ICO_B64:-}" ]; then
  printf '%s' "$ATLAS_ICON_ICO_B64" | base64 -d > "$atlas_root/assets/favicon.ico"
fi
if [ ! -f "$atlas_root/assets/apple-touch-icon.png" ] && [ -n "${ATLAS_ICON_APPLE_B64:-}" ]; then
  printf '%s' "$ATLAS_ICON_APPLE_B64" | base64 -d > "$atlas_root/assets/apple-touch-icon.png"
fi
cp "$atlas_root/assets/favicon.ico" "$atlas_root/favicon.ico"

atlas_patch_dir=$(mktemp -d)
trap 'rm -rf "$atlas_patch_dir"' EXIT
cat > "$atlas_patch_dir/icons.sed" <<'ATLAS_ICONS'
s|</title>|</title>\
<link rel="icon" href="./assets/favicon.ico?v=1" sizes="16x16 32x32"><link rel="icon" type="image/svg+xml" href="./assets/atlas-icon.svg?v=1" sizes="any"><link rel="apple-touch-icon" href="./assets/apple-touch-icon.png?v=1" sizes="180x180"><meta name="theme-color" content="#172125">|
ATLAS_ICONS
cat > "$atlas_patch_dir/header.sed" <<'ATLAS_HEADER'
s|<header><div><div class="eyebrow">|<header><div class="atlasBrand"><img class="atlasMark" src="./assets/atlas-icon.svg" width="48" height="48" alt=""><div><div class="eyebrow">|
s|</p></div><div class="headerRight">|</p></div></div><div class="headerRight">|
s|\.headerRight{display:flex;|.atlasBrand{display:flex;align-items:center;gap:12px;min-width:0}.atlasBrand>div{min-width:0}.atlasMark{display:block;flex:none;width:48px;height:48px}.atlasBrand h1,.atlasBrand p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.headerRight{flex-shrink:0;display:flex;|
s|@media(max-width:780px){header{height:73px;padding:12px}|@media(max-width:780px){header{height:auto;min-height:73px;padding:12px;flex-wrap:wrap;gap:8px}.atlasBrand{flex:1 1 100%;gap:10px}.atlasMark{width:42px;height:42px}.headerRight{margin-left:52px;max-width:calc(100% - 52px)}|
ATLAS_HEADER
for atlas_page in index.html female.html study.html bone-repair.html; do
  if ! grep -q 'assets/favicon.ico' "$atlas_root/$atlas_page"; then
    sed -i -f "$atlas_patch_dir/icons.sed" "$atlas_root/$atlas_page"
  fi
done
for atlas_page in index.html female.html; do
  if ! grep -q 'class="atlasBrand"' "$atlas_root/$atlas_page"; then
    sed -i -f "$atlas_patch_dir/header.sed" "$atlas_root/$atlas_page"
  fi
done
rm -rf "$atlas_patch_dir"
trap - EXIT

if [ "$atlas_root" = /srv ]; then
  exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
fi
