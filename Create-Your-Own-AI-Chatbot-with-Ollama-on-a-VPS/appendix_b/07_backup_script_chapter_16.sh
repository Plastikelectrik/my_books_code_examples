#!/bin/bash
set -e
BACKUP_DIR="/home/chatops/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DEST="$BACKUP_DIR/backup_$TIMESTAMP"
mkdir -p "$DEST"
sqlite3 /home/chatops/chatbot/chatbot.db ".backup '$DEST/chatbot.db'"
sudo cp /etc/nginx/sites-available/chatbot "$DEST/nginx-chatbot.conf"
sudo cp /etc/systemd/system/chatbot.service "$DEST/chatbot.service"
tar -czf "$DEST.tar.gz" -C "$BACKUP_DIR" "backup_$TIMESTAMP"
rm -rf "$DEST"
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +14 -delete
