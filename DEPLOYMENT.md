# Deployment

## Server

- **VPS:** 89.111.168.166 (Ubuntu 22.04)
- **App path:** `/var/www/v1375`
- **Process:** PM2 `v1375` on port 3001
- **Nginx:** `/etc/nginx/sites-available/v1375.ru`

## DNS (required)

At your domain registrar, add:

| Type | Name | Value |
|------|------|-------|
| A | `@` | `89.111.168.166` |
| A | `www` | `89.111.168.166` |

Wait 15–60 minutes for propagation, then run SSL setup on the server:

```bash
ssh root@89.111.168.166
bash /var/www/v1375/scripts/ssl_setup.sh
```

## Redeploy

From the project folder on your machine:

```bash
set VPS_PASSWORD=your_password
python scripts/deploy.py
python scripts/deploy_finish.py
```

Or manually on the server:

```bash
cd /var/www/v1375
git pull   # if using git
npm install && npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
pm2 restart v1375
```

## Database

The current site is static/SSR and does not use MySQL. DB credentials are saved for future booking/CMS integration.

## Security

Rotate VPS and database passwords after setup. Do not commit credentials to git.
