#!/bin/bash
# initial_setup.sh — run once on a fresh VPS as root
set -e
adduser --disabled-password --gecos "" voiceops
usermod -aG sudo voiceops
rsync --archive --chown=voiceops:voiceops ~/.ssh /home/voiceops
sed -i "s/^#PasswordAuthentication yes/PasswordAuthentication no/" /etc/ssh/sshd_config
sed -i "s/^#PermitRootLogin.*/PermitRootLogin no/" /etc/ssh/sshd_config
systemctl restart ssh
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
apt update && apt upgrade -y
apt install -y ffmpeg libsndfile1 python3-pip python3-venv
curl -fsSL https://ollama.com/install.sh | sh
echo "Setup complete. Log in as voiceops from now on."
