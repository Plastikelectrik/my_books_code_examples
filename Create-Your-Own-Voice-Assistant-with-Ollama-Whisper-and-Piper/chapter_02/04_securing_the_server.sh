ssh voiceops@YOUR_SERVER_IP
# Once confirmed working, on the server:
sudo nano /etc/ssh/sshd_config
# Set: PasswordAuthentication no
#      PermitRootLogin no
sudo systemctl restart ssh
