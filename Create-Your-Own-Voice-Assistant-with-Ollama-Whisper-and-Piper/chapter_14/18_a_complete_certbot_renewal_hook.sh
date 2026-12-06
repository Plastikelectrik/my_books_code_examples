#!/bin/bash
sleep 5
STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://voice.yourdomain.com/health)
if [ "$STATUS" != "200" ]; then
    echo "WARNING: health check failed after cert renewal" | mail -s "Voice Assistant Alert" you@example.com 2>/dev/null || true
fi
