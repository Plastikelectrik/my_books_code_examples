# Pull a tight time window across every relevant source at once:
journalctl -u chatbot -u ollama --since "14:32:00" --until "14:33:00"
sudo sed -n '/14:32:/,/14:33:/p' /var/log/nginx/access.log
