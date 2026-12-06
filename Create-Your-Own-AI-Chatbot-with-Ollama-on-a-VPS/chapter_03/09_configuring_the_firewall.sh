sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
# HTTP, needed later for the Let’s Encrypt certificate challenge in Ch.12
sudo ufw allow 443/tcp
# HTTPS, your chatbot’s eventual public address
sudo ufw enable
# Type y to confirm
