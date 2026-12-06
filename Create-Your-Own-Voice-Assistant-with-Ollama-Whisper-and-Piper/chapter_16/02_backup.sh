#!/bin/bash
# backup.sh
set -e
BACKUP_DIR="/home/voiceops/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DEST="$BACKUP_DIR/backup_$TIMESTAMP"
mkdir -p "$DEST"

sqlite3 /home/voiceops/voice-assistant/voice_assistant.db ".backup '$DEST/voice_assistant.db'"
tar -czf "$DEST/voice_notes.tar.gz" -C /home/voiceops/voice-assistant voice_notes 2>/dev/null || true

sudo cp /etc/systemd/system/voice-assistant.service "$DEST/"
sudo cp /etc/nginx/sites-available/voice-assistant "$DEST/nginx.conf"

tar -czf "$DEST.tar.gz" -C "$BACKUP_DIR" "backup_$TIMESTAMP"
rm -rf "$DEST"
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +14 -delete
