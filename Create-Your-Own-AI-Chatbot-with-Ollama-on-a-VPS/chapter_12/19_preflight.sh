#!/bin/bash
# preflight.sh
echo "=== DNS ==="
dig +short chat.yourdomain.com

echo "=== HTTPS ==="
curl -sI https://chat.yourdomain.com | head -1

echo "=== Certificate Expiry ==="
echo | openssl s_client -servername chat.yourdomain.com -connect chat.yourdomain.com:443 2>/dev/null | openssl x509 -noout -enddate

echo "=== Nginx Config ==="
sudo nginx -t

echo "=== Backend Health ==="
curl -s https://chat.yourdomain.com/health
