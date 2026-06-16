import os
import paramiko

HOST = os.environ.get("VPS_HOST", "89.111.168.166")
USER = os.environ.get("VPS_USER", "root")
PASSWORD = os.environ.get("VPS_PASSWORD", "")
DOMAIN = "v1375.ru"
APP_DIR = "/var/www/v1375"


def ssh_run(client, cmd, timeout=600):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode("utf-8", errors="replace")
    err = stderr.read().decode("utf-8", errors="replace")
    code = stdout.channel.recv_exit_status()
    return code, out, err


def main():
    log = []
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(HOST, username=USER, password=PASSWORD, timeout=30)

    ecosystem = f"""module.exports = {{
  apps: [{{
    name: 'v1375',
    cwd: '{APP_DIR}/.next/standalone',
    script: 'server.js',
    env: {{
      NODE_ENV: 'production',
      PORT: 3001,
      HOSTNAME: '127.0.0.1'
    }},
    instances: 1,
    autorestart: true,
    max_memory_restart: '512M'
  }}]
}};
"""

    sftp = client.open_sftp()
    with sftp.file(f"{APP_DIR}/ecosystem.config.js", "w") as f:
        f.write(ecosystem)

    nginx_conf = f"""server {{
    listen 80;
    listen [::]:80;
    server_name {DOMAIN} www.{DOMAIN};

    location / {{
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }}
}}
"""
    with sftp.file(f"/etc/nginx/sites-available/{DOMAIN}", "w") as f:
        f.write(nginx_conf)
    sftp.close()

    steps = [
        ("verify build", f"ls -la {APP_DIR}/.next/standalone/server.js"),
        ("pm2 nginx", f"""
set -e
ln -sf /etc/nginx/sites-available/{DOMAIN} /etc/nginx/sites-enabled/{DOMAIN}
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
cd {APP_DIR}
pm2 delete v1375 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root 2>/dev/null || true
"""),
        ("ssl", f"""
if ! command -v certbot >/dev/null 2>&1; then
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot python3-certbot-nginx
fi
certbot --nginx -d {DOMAIN} -d www.{DOMAIN} --non-interactive --agree-tos --register-unsafely-without-email --redirect 2>&1 || echo CERTBOT_SKIPPED
"""),
        ("status", "curl -sI http://127.0.0.1:3001 | head -8; echo '---'; pm2 list; echo '---'; nginx -t 2>&1"),
    ]

    for name, cmd in steps:
        code, out, err = ssh_run(client, cmd, timeout=300)
        log.append(f"=== {name} (exit {code}) ===\n{out}\n{err}")

    client.close()

    with open(r"c:\Development\zermatterhof\scripts\deploy_log.txt", "w", encoding="utf-8") as f:
        f.write("\n\n".join(log))
    print("Finished. See scripts/deploy_log.txt")


if __name__ == "__main__":
    if not PASSWORD:
        raise SystemExit("Set VPS_PASSWORD environment variable")
    main()
