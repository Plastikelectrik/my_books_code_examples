#!/bin/bash
# safe_restart.sh
MAX_WAIT=60
WAITED=0
while [ "$WAITED" -lt "$MAX_WAIT" ]; do
  ACTIVE=$(curl -s http://127.0.0.1:8000/api/stats 2>/dev/null | jq -r .active_connections 2>/dev/null || echo 0)
  if [ "$ACTIVE" = "0" ] || [ -z "$ACTIVE" ]; then
    break
  fi
  echo "Waiting for $ACTIVE active connection(s)..."
  sleep 5
  WAITED=$((WAITED + 5))
done
sudo systemctl restart voice-assistant
echo "Restarted."
