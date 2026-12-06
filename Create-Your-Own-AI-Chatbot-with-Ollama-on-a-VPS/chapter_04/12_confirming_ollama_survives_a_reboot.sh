sudo reboot
# Wait a minute, then reconnect:
ssh chatops@YOUR_SERVER_IP
sudo systemctl status ollama
# Should show active (running) with no manual intervention needed
