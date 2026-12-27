# NGINX for Dummies: Listing 2.7
# The essential NGINX service commands

sudo systemctl start nginx      # Start the service
sudo systemctl stop nginx       # Stop the service
sudo systemctl restart nginx    # Stop, then start (brief downtime)
sudo systemctl reload nginx     # Apply config changes, zero downtime
sudo systemctl enable nginx     # Start automatically on boot
sudo systemctl disable nginx    # Don't start automatically on boot
