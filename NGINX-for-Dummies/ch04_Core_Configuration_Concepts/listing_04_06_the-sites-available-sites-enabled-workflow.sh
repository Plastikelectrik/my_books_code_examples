# NGINX for Dummies: Listing 4.6
# The sites-available / sites-enabled workflow

# Create a new site configuration
sudo nano /etc/nginx/sites-available/example.com

# Enable it by symlinking into sites-enabled
sudo ln -s /etc/nginx/sites-available/example.com \
  /etc/nginx/sites-enabled/

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
