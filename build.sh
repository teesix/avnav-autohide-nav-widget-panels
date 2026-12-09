#!/bin/sh
# builds the AvNav plugin zip for autohide-nav-widget-panels
# usage: build.sh <version> [outdir]   (outdir defaults to dist)
set -e
VERSION=${1:?version}
ROOT=$(cd "$(dirname "$0")" && pwd)
SRC=$ROOT/src
OUT=$(mkdir -p "${2:-$ROOT/dist}" && cd "${2:-$ROOT/dist}" && pwd)
PLUGIN=autohide-nav-widget-panels
TMP=$(mktemp -d)
mkdir -p "$TMP/$PLUGIN"
for f in plugin.mjs plugin.css; do
    sed "s/__VERSION__/$VERSION/g" "$SRC/$f" > "$TMP/$PLUGIN/$f"
done
sed "s/__VERSION__/$VERSION/g" "$SRC/plugin.json.in" > "$TMP/$PLUGIN/plugin.json"
cp "$SRC/icon.svg" "$ROOT/LICENSE" "$TMP/$PLUGIN/"
rm -f "$OUT/avnav-$PLUGIN-$VERSION.zip"
( cd "$TMP" && zip -qr "$OUT/avnav-$PLUGIN-$VERSION.zip" "$PLUGIN" )
rm -rf "$TMP"
echo "$OUT/avnav-$PLUGIN-$VERSION.zip"
