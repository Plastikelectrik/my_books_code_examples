# NGINX for Dummies: Unnumbered
# Step 2: Create the Shared Password File Once

sudo htpasswd -c /etc/nginx/.htpasswd-staging teammate1
sudo htpasswd /etc/nginx/.htpasswd-staging teammate2
