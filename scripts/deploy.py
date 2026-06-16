import os
import tarfile
import paramiko
from pathlib import Path

HOST = os.environ.get("VPS_HOST", "89.111.168.166")
USER = os.environ.get("VPS_USER", "root")
PASSWORD = os.environ.get("VPS_PASSWORD", "")
DOMAIN = "v1375.ru"
APP_DIR = "/var/www/v1375"
PROJECT_ROOT = Path(r"c:\Development\zermatterhof")

SKIP_DIRS = {"node_modules", ".next", ".git", "scripts"}
SKIP_FILES = {".env", ".env.local"}


def should_skip(path: Path) -> bool:
    parts = set(path.parts)
    if parts & SKIP_DIRS:
        return True
    return path.name in SKIP_FILES


def create_archive():
    archive_path = PROJECT_ROOT / "deploy.tar.gz"
    with tarfile.open(archive_path, "w:gz") as tar:
        for root, dirs, files in os.walk(PROJECT_ROOT):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
            for file in files:
                full = Path(root) / file
                rel = full.relative_to(PROJECT_ROOT)
                if should_skip(full) or rel.name == "deploy.tar.gz":
                    continue
                tar.add(full, arcname=str(rel).replace("\\", "/"))
    return archive_path


def ssh_run(client, cmd, timeout=600):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode("utf-8", errors="replace")
    err = stderr.read().decode("utf-8", errors="replace")
    code = stdout.channel.recv_exit_status()
    return code, out, err


def main():
    log = []
    def record(msg):
        log.append(msg)
        print(msg)

    record("Creating archive...")
    archive = create_archive()
    record(f"Archive: {archive} ({archive.stat().st_size // 1024} KB)")

    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(HOST, username=USER, password=PASSWORD, timeout=30)

    sftp = client.open_sftp()
    remote_archive = "/tmp/v1375-deploy.tar.gz"
    record("Uploading archive...")
    sftp.put(str(archive), remote_archive)
    sftp.close()

    commands = f"""
set -e
mkdir -p {APP_DIR}
cd {APP_DIR}
tar -xzf {remote_archive}
rm -f {remote_archive}
npm install
npm run build
mkdir -p .next/standalone/.next
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
"""

    record("Installing and building on server...")
    code, out, err = ssh_run(client, commands, timeout=900)
    record(f"Build exit code: {code}")
    if out:
        record(out[-3000:] if len(out) > 3000 else out)
    if err:
        record("STDERR: " + (err[-2000:] if len(err) > 2000 else err))
    if code != 0:
        raise SystemExit(code)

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
    sftp.close()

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

    sftp = client.open_sftp()
    with sftp.file(f"/etc/nginx/sites-available/{DOMAIN}", "w") as f:
        f.write(nginx_conf)
    sftp.close()

    pm2_cmds = f"""
set -e
ln -sf /etc/nginx/sites-available/{DOMAIN} /etc/nginx/sites-enabled/{DOMAIN}
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
cd {APP_DIR}
pm2 delete v1375 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save
"""

    record("Starting PM2 and configuring nginx...")
    code, out, err = ssh_run(client, pm2_cmds, timeout=120)
    record(f"PM2/nginx exit: {code}")
    if out:
        record(out)
    if err:
        record("STDERR: " + err)

    record("Checking SSL...")
    ssl_cmd = f"""
if command -v certbot >/dev/null 2>&1; then
  certbot --nginx -d {DOMAIN} -d www.{DOMAIN} --non-interactive --agree-tos --register-unsafely-without-email --redirect 2>&1 || echo CERTBOT_FAILED
else
  apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot python3-certbot-nginx
  certbot --nginx -d {DOMAIN} -d www.{DOMAIN} --non-interactive --agree-tos --register-unsafely-without-email --redirect 2>&1 || echo CERTBOT_FAILED
fi
curl -sI http://127.0.0.1:3001 | head -5
pm2 list
"""
    code, out, err = ssh_run(client, ssl_cmd, timeout=300)
    record(out)
    if err:
        record("STDERR: " + err)

    client.close()
    archive.unlink(missing_ok=True)

    with open(PROJECT_ROOT / "scripts" / "deploy_log.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(log))

    record("Deployment complete.")


if __name__ == "__main__":
    if not PASSWORD:
        raise SystemExit("Set VPS_PASSWORD environment variable")
    main()
