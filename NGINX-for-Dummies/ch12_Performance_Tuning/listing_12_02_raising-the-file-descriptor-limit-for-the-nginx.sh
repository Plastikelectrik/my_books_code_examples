# NGINX for Dummies: Listing 12.2
# Raising the file descriptor limit for the NGINX service

sudo systemctl edit nginx

# Add these lines in the editor that opens:
[Service]
LimitNOFILE=65536
