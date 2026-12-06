#!/bin/bash
# backup.sh
set -e
BACKUP_DIR="/home/agentops/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DEST="$BACKUP_DIR/backup_$TIMESTAMP"
mkdir -p "$DEST"

# Memory database
sqlite3 /home/agentops/agent-service/agent_memory.db ".backup '$DEST/agent_memory.db'"

# The sandbox workspace — genuine agent output
tar -czf "$DEST/workspace.tar.gz" -C /home/agentops agent-workspace

# Configuration
sudo cp /etc/systemd/system/agent.service "$DEST/agent.service"
sudo cp /etc/nginx/sites-available/agent "$DEST/nginx-agent.conf"

tar -czf "$DEST.tar.gz" -C "$BACKUP_DIR" "backup_$TIMESTAMP"
rm -rf "$DEST"
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +14 -delete
