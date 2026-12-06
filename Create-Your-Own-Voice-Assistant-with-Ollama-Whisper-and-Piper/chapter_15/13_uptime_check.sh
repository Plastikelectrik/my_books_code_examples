#!/bin/bash
# uptime_check.sh — run via cron every 5 minutes
LOG="/home/voiceops/uptime.log"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://voice.yourdomain.com/health)
echo "$(date -Iseconds) $STATUS" >> "$LOG"

# Weekly uptime percentage:
# awk '{total++; if ($2==200) up++} END {print (up/total)*100"%"}' "$LOG"
