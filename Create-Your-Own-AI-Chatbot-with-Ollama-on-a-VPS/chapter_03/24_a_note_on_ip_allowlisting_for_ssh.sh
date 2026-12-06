sudo ufw delete allow OpenSSH
sudo ufw allow from YOUR_HOME_IP to any port 22
# Repeat for any other trusted location
