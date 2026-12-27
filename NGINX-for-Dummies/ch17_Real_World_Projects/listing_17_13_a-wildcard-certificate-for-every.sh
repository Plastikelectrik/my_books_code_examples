# NGINX for Dummies: Listing 17.13
# A wildcard certificate for every current and future staging subdomain

sudo certbot certonly --manual --preferred-challenges dns \
  -d '*.staging.example.com'
