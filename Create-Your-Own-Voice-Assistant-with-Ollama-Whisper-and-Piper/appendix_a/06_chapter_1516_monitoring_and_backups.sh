journalctl -u voice-assistant -f
./backup.sh
crontab -e   # 0 3 * * * /home/voiceops/backup.sh
