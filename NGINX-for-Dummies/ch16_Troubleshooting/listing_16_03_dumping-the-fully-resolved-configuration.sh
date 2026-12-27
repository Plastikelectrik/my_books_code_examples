# NGINX for Dummies: Listing 16.3
# Dumping the fully resolved configuration for a specific server block

# Confirm exactly what NGINX thinks root resolves to
sudo nginx -T | grep -A 5 'server_name example.com'
