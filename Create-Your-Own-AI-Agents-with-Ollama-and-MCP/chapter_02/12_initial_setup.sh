#!/bin/bash
# initial_setup.sh — run once on a fresh VPS as root
set -e
adduser --disabled-password --gecos "" agentops
usermod -aG sudo agentops
rsync --archive --chown=agentops:agentops ~/.ssh /home/agentops
sed -i "s/^#PasswordAuthentication yes/PasswordAuthentication no/" /etc/ssh/sshd_config
sed -i "s/^#PermitRootLogin.*/PermitRootLogin no/" /etc/ssh/sshd_config
systemctl restart ssh
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
apt update && apt upgrade -y
curl -fsSL https://ollama.com/install.sh | sh
echo "Setup complete. Log in as agentops from now on."
