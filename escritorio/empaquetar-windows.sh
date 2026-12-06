#!/usr/bin/env bash
# Arma "Oreo para Windows": una carpeta con Oreo.exe lista para usar, comprimida en un .zip.
# No necesita Windows: usa el Electron oficial para Windows y le pone la página de Oreo.
set -euo pipefail
cd "$(dirname "$0")"

VERSION_ELECTRON="$(node -p "require('./package.json').devDependencies.electron")"
DESTINO="dist/Oreo"
ZIP="dist/Oreo-escritorio-windows.zip"

node preparar.js
mkdir -p dist
BASE="electron-v${VERSION_ELECTRON}-win32-x64.zip"
[ -f "dist/$BASE" ] || curl -fsSL -o "dist/$BASE" "https://github.com/electron/electron/releases/download/v${VERSION_ELECTRON}/${BASE}"

rm -rf "$DESTINO" "$ZIP"
mkdir -p "$DESTINO"
unzip -q "dist/$BASE" -d "$DESTINO"
mv "$DESTINO/electron.exe" "$DESTINO/Oreo.exe"
rm -f "$DESTINO/resources/default_app.asar"
mkdir -p "$DESTINO/resources/app"
cp -r main.js preload.js package.json icono.png app "$DESTINO/resources/app/"
cp LEEME.txt background-ejemplo.txt "$DESTINO/"
(cd dist && zip -qr "Oreo-escritorio-windows.zip" Oreo)
echo "Listo: escritorio/$ZIP"
