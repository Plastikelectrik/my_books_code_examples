#!/bin/bash
# check_suspicious_activity.sh
echo "=== Failed login attempts (auth logs) ==="
sudo grep "Failed password" /var/log/auth.log 2>/dev/null | tail -10

echo "=== Unusual WebSocket connection attempts ==="
sudo grep "ws/voice" /var/log/nginx/access.log | grep -v " 101 " | tail -10
