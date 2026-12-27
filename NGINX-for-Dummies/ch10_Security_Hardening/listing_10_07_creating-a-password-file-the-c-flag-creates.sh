# NGINX for Dummies: Listing 10.7
# Creating a password file (the -c flag creates a new file; omit it when adding additional users)

sudo apt install apache2-utils -y
sudo htpasswd -c /etc/nginx/.htpasswd admin
