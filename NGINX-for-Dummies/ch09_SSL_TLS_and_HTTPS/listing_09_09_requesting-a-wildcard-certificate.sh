# NGINX for Dummies: Listing 9.9
# Requesting a wildcard certificate

sudo certbot certonly --manual --preferred-challenges dns \
  -d example.com -d '*.example.com'
