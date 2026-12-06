sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban
sudo fail2ban-client status
# Lists active protection "jails" — sshd is enabled by default
