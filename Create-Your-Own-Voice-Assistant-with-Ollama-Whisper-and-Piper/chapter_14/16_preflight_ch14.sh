#!/bin/bash
# preflight_ch14.sh
echo "=== DNS ==="
dig +short voice.yourdomain.com

echo "=== HTTPS ==="
curl -sI https://voice.yourdomain.com | head -1

echo "=== Certificate Expiry ==="
echo | openssl s_client -servername voice.yourdomain.com -connect voice.yourdomain.com:443 2>/dev/null | openssl x509 -noout -enddate

echo "=== Service Status ==="
sudo systemctl is-active voice-assistant
sudo systemctl is-active ollama
sudo systemctl is-active nginx

echo "=== Health Endpoint ==="
curl -s https://voice.yourdomain.com/health

echo "=== WebSocket Auth ==="
# Manually confirm a request without a token is rejected
echo "(test wss://voice.yourdomain.com/ws/voice manually without a token)"
