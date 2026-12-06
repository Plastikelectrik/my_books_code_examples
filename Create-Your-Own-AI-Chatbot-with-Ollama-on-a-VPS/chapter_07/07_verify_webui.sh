#!/bin/bash
# verify_webui.sh
echo "=== Container Status ==="
docker ps --filter "name=open-webui" --filter "status=running" -q | grep -q . && echo "OK: container running" || echo "FAIL: container not running"

echo "=== Reachability ==="
curl -sf http://127.0.0.1:8080 > /dev/null && echo "OK: responding on 8080" || echo "FAIL: not responding"

echo "=== Ollama Connection ==="
docker logs open-webui 2>&1 | grep -qi "error" && echo "WARN: errors found in recent logs" || echo "OK: no obvious errors in logs"
