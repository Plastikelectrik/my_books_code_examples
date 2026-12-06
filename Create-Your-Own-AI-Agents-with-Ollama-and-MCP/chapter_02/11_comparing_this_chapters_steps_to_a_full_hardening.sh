# A quick way to pull in the companion volume's fuller hardening
# script if you have it available:
sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
