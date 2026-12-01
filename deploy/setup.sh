#!/usr/bin/env bash
# One-time, ADDITIVE setup for Ubuntu 22.04/24.04 (Hostinger KVM2). Safe on a shared
# server: only adds the datadams site + service, touches nothing else. Run as root:
#   bash setup.sh yourdomain.com you@email-for-ssl-notices
set -euo pipefail
DOMAIN="${1:?usage: setup.sh <domain> <email>}"
EMAIL="${2:?usage: setup.sh <domain> <email>}"

apt-get update
apt-get install -y nginx certbot python3-certbot-nginx curl ufw
if ! command -v node >/dev/null || [ "$(node -v | cut -d. -f1 | tr -d v)" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

mkdir -p /var/www/datadams/dist /var/www/datadams/server
chown -R www-data:www-data /var/www/datadams

sed "s/__DOMAIN__/${DOMAIN}/g" "$(dirname "$0")/nginx.conf" > /etc/nginx/sites-available/datadams
ln -sf /etc/nginx/sites-available/datadams /etc/nginx/sites-enabled/datadams
# NOTE: shared server — never remove other sites (e.g. 'default').
nginx -t && systemctl reload nginx

cp "$(dirname "$0")/datadams-lead.service" /etc/systemd/system/datadams-lead.service
systemctl daemon-reload
systemctl enable datadams-lead

# NOTE: firewall left unchanged — other apps on this server use their own ports.

# Free HTTPS certificate (needs the domain's DNS already pointing at this server)
certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --redirect --agree-tos -m "$EMAIL" -n || \
  echo "!! certbot failed — check DNS A records for $DOMAIN and www.$DOMAIN, then re-run: certbot --nginx -d $DOMAIN -d www.$DOMAIN --redirect"

echo "Setup done. Now create /var/www/datadams/server/.env (see server/.env.example) and run deploy.sh from your PC."
