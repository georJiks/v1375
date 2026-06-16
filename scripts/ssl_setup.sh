#!/bin/bash
# Run after DNS A-records point to 89.111.168.166
set -e
certbot --nginx -d v1375.ru -d www.v1375.ru \
  --non-interactive --agree-tos --register-unsafely-without-email --redirect
echo "SSL installed for v1375.ru"
