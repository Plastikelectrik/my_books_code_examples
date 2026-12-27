# NGINX for Dummies: Listing 16.6
# Finding your slowest recent requests

# Find the slowest requests in the last 1,000 lines
tail -1000 /var/log/nginx/access.log | grep -oP 'rt=\K[0-9.]+' | sort -rn | head
