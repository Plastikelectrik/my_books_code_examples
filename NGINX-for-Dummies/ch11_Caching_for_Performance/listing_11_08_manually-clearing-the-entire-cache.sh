# NGINX for Dummies: Listing 11.8
# Manually clearing the entire cache

sudo rm -rf /var/cache/nginx/*
sudo systemctl reload nginx
