#!/bin/bash
# verify_ollama.sh
echo "=== Service Status ==="
sudo systemctl is-active --quiet ollama && echo "OK: ollama service active" || echo "FAIL: ollama not running"

echo "=== API Reachability ==="
curl -sf http://127.0.0.1:11434/api/version > /dev/null && echo "OK: API responding" || echo "FAIL: API unreachable"

echo "=== Disk Space ==="
AVAIL=$(df / --output=avail | tail -1 | tr -d " ")
if [ "$AVAIL" -gt 10485760 ]; then echo "OK: >10GB free"; else echo "WARN: less than 10GB free, consider a larger disk"; fi

echo "=== Version ==="
ollama --version
