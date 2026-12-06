# Add to backup.sh, replacing the flat 14-day delete:
# Keep all backups from the last 7 days,
# then only the first backup of each week for the last 3 months:
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +7 -mtime -90 | \
  awk -F'_' '{print $2}' | sort -u | tail -n +2 | while read date; do
  find "$BACKUP_DIR" -name "backup_${date}_*.tar.gz" -mtime +7 -delete
done
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +90 -delete
