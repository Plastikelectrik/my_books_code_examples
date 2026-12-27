# NGINX for Dummies: Listing 2.11
# Checking for and applying NGINX updates on Ubuntu/Debian

sudo apt update
apt list --upgradable | grep nginx
sudo apt upgrade nginx -y
