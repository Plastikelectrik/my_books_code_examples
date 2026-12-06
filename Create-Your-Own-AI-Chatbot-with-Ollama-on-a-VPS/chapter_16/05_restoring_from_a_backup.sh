tar -xzf ~/backups/backup_20260615_030000.tar.gz -C /tmp/
sudo systemctl stop chatbot
cp /tmp/backup_20260615_030000/chatbot.db /home/chatops/chatbot/chatbot.db
sudo systemctl start chatbot
curl http://127.0.0.1:8000/health
