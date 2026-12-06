#!/bin/bash
# full_check.sh
echo "=== Services ==="
for svc in ollama chatbot nginx; do
  sudo systemctl is-active --quiet $svc && echo "OK: $svc" || echo "FAIL: $svc"
done

echo "=== Health Endpoint ==="
curl -s https://chat.yourdomain.com/health

echo "=== Latest Backup ==="
ls -lt ~/backups/*.tar.gz 2>/dev/null | head -1

echo "=== Certificate Expiry ==="
echo | openssl s_client -servername chat.yourdomain.com -connect chat.yourdomain.com:443 2>/dev/null | openssl x509 -noout -enddate

echo "=== Disk Space ==="
df -h /
