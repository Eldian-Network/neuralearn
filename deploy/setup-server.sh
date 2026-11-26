#!/usr/bin/env bash
# Quick setup script for hosting NeuraLearn AI on Ubuntu/Debian server (141.94.175.194)
# Subdomain: neuralearn.eldian-network.tech
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
BACKEND_DIR="$APP_DIR/backend"

echo "==> [1/5] Checking Node.js and MongoDB..."
if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js is not installed. Install Node.js 20+ first:"
  echo "  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs"
  exit 1
fi

if systemctl list-unit-files | grep -q mongod.service; then
  sudo systemctl enable --now mongod
else
  echo "WARNING: mongod.service not found via systemd. Make sure local MongoDB is running on 127.0.0.1:27017."
fi

echo "==> [2/5] Installing backend dependencies..."
cd "$BACKEND_DIR"
npm install --omit=dev

echo "==> [3/5] Creating .env if missing..."
if [ ! -f "$BACKEND_DIR/.env" ]; then
  cp "$BACKEND_DIR/.env.example" "$BACKEND_DIR/.env"
fi

echo "==> [4/5] Seeding local MongoDB database (neuralearn)..."
npm run seed

echo "==> [5/5] Opening firewall ports (if UFW is active)..."
if command -v ufw >/dev/null 2>&1 && sudo ufw status | grep -q "Status: active"; then
  sudo ufw allow 80/tcp
  sudo ufw allow 443/tcp
  sudo ufw allow 5000/tcp
fi

echo ""
echo "Setup complete! Next steps to go live on https://neuralearn.eldian-network.tech:"
echo "  1. DNS: Add an A record -> Host: neuralearn | Value: 141.94.175.194"
echo "  2. Backend service: sudo cp $APP_DIR/deploy/neuralearn.service /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now neuralearn"
echo "  3. Nginx proxy:     sudo cp $APP_DIR/deploy/nginx-neuralearn.conf /etc/nginx/sites-available/neuralearn && sudo ln -sf /etc/nginx/sites-available/neuralearn /etc/nginx/sites-enabled/neuralearn && sudo nginx -t && sudo systemctl reload nginx"
echo "  4. Free SSL (TLS):  sudo certbot --nginx -d neuralearn.eldian-network.tech"
