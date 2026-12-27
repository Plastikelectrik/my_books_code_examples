# NGINX for Dummies: Listing 2.9
# Completely removing NGINX and its configuration

sudo systemctl stop nginx
sudo apt remove --purge nginx nginx-common -y
sudo apt autoremove -y
