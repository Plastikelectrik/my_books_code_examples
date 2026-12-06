ssh-keygen -t ed25519 -C "your_email@example.com"
ssh-copy-id root@YOUR_SERVER_IP
adduser voiceops && usermod -aG sudo voiceops
rsync --archive --chown=voiceops:voiceops ~/.ssh /home/voiceops
sudo ufw allow OpenSSH && sudo ufw allow 80/tcp && sudo ufw allow 443/tcp && sudo ufw enable
curl -fsSL https://ollama.com/install.sh | sh
sudo apt install -y ffmpeg libsndfile1 python3-pip python3-venv
