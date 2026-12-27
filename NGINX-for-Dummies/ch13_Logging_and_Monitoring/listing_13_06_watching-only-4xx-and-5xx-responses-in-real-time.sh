# NGINX for Dummies: Listing 13.6
# Watching only 4xx and 5xx responses in real time

sudo tail -f /var/log/nginx/access.log | grep -E '" [45][0-9]{2} '
