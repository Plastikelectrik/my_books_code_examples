# NGINX for Dummies: Listing 13.13
# Running GoAccess interactively in the terminal

sudo apt install goaccess -y
goaccess /var/log/nginx/access.log --log-format=COMBINED
