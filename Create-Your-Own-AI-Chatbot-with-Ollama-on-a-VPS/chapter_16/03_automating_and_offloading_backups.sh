crontab -e
# Run daily at 3 AM:
0 3 * * * /home/chatops/backup.sh >> /home/chatops/backup.log 2>&1
