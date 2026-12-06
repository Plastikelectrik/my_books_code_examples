./backup.sh
crontab -e   # 0 3 * * * /home/chatops/backup.sh
rclone config
rclone copy "$DEST.tar.gz" remote:chatbot-backups/
git init && git add . && git commit -m "Initial chatbot backend"
