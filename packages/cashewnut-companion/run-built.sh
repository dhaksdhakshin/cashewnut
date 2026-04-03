#!/bin/sh

set -e

echo "==> Packaging Cashewnut Desktop..."
SKIP_SIGN=1 npx electron-forge package

echo "==> Ad-hoc signing Cashewnut.app..."
codesign --force --deep --sign - out/Cashewnut-darwin-arm64/Cashewnut.app

echo "==> Starting local server..."
node src/server.js &
SERVER_PID=$!

trap "echo '==> Stopping server...'; kill $SERVER_PID 2>/dev/null" EXIT INT TERM

echo "==> Launching Cashewnut.app..."
./out/Cashewnut-darwin-arm64/Cashewnut.app/Contents/MacOS/Cashewnut
