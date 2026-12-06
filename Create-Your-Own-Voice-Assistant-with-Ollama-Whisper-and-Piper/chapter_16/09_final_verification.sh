#!/bin/bash
# final_verification.sh
echo "===================================="
echo "Voice Assistant Deployment Report"
echo "Generated: $(date)"
echo "===================================="

echo ""
echo "--- Infrastructure ---"
sudo systemctl is-active ollama voice-assistant nginx | paste -sd, -

echo ""
echo "--- Health ---"
curl -s https://voice.yourdomain.com/health

echo ""
echo "--- Recent Activity ---"
sqlite3 /home/voiceops/voice-assistant/voice_assistant.db \
  "SELECT COUNT(*) || ' conversations, ' || (SELECT COUNT(*) FROM messages) || ' messages total' FROM conversations;"

echo ""
echo "--- Backups ---"
ls -lt /home/voiceops/backups/*.tar.gz 2>/dev/null | head -3

echo ""
echo "--- Disk Space ---"
df -h / | tail -1
