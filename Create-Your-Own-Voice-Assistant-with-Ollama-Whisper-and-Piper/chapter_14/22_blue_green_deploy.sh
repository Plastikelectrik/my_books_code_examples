#!/bin/bash
# blue_green_deploy.sh
NEW_PORT=8001

# Start new version on a different port
cd /home/voiceops/voice-assistant-new
source venv/bin/activate
nohup uvicorn main:app --host 127.0.0.1 --port $NEW_PORT > /tmp/new_version.log 2>&1 &
NEW_PID=$!

sleep 5
if curl -sf http://127.0.0.1:$NEW_PORT/health > /dev/null; then
  echo "New version healthy, switching Nginx..."
  sudo sed -i "s/127.0.0.1:8000/127.0.0.1:$NEW_PORT/" /etc/nginx/sites-available/voice-assistant
  sudo systemctl reload nginx
  sudo systemctl stop voice-assistant
  echo "Switched. Old service stopped."
else
  echo "New version failed health check, killing it."
  kill $NEW_PID
fi
