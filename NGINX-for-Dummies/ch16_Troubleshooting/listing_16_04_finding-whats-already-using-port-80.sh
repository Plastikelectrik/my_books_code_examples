# NGINX for Dummies: Listing 16.4
# Finding what’s already using port 80

sudo ss -tlnp | grep :80
