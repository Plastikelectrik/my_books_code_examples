ssh-keygen -t ed25519 -C "your_email@example.com"
ssh-copy-id root@YOUR_SERVER_IP
adduser chatops
usermod -aG sudo chatops
rsync --archive --chown=chatops:chatops ~/.ssh /home/chatops
sudo nano /etc/ssh/sshd_config
sudo systemctl restart ssh
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
sudo apt update && sudo apt upgrade -y
sudo apt install -y unattended-upgrades
sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
