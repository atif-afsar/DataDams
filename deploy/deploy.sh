#!/usr/bin/env bash
# Build locally and upload to the server. Run from the datadams-web folder (Git Bash):
#   DOMAIN=yourdomain.com SERVER=root@1.2.3.4 bash deploy/deploy.sh
set -euo pipefail
: "${DOMAIN:?set DOMAIN=yourdomain.com}"
: "${SERVER:?set SERVER=root@your-server-ip}"

echo "→ Building for https://${DOMAIN}"
VITE_SITE_URL="https://${DOMAIN}" npm run build

echo "→ Packing"
tar -czf /tmp/datadams-release.tgz dist server/index.js server/package.json server/package-lock.json server/.env.example

echo "→ Uploading"
scp /tmp/datadams-release.tgz "${SERVER}:/tmp/datadams-release.tgz"

ssh "${SERVER}" 'set -e
  cd /var/www/datadams
  rm -rf dist.new && mkdir dist.new
  rm -rf /tmp/dd-rel && mkdir /tmp/dd-rel && tar -xzf /tmp/datadams-release.tgz -C /tmp/dd-rel
  cp -r /tmp/dd-rel/dist/. dist.new/
  rm -rf dist.old && [ -d dist ] && mv dist dist.old; mv dist.new dist
  cp /tmp/dd-rel/server/index.js /tmp/dd-rel/server/package.json /tmp/dd-rel/server/package-lock.json /tmp/dd-rel/server/.env.example server/
  cd server && npm ci --omit=dev --silent
  chown -R www-data:www-data /var/www/datadams
  systemctl restart datadams-lead
  sleep 1 && curl -fs http://127.0.0.1:8787/api/health && echo
  rm -rf /tmp/dd-rel /tmp/datadams-release.tgz'
echo "✓ Live at https://${DOMAIN}"
