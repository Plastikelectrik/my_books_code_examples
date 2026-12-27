# NGINX for Dummies: Listing 17.2
# Enabling the site and provisioning HTTPS, exactly as in Chapter 9

sudo ln -s /etc/nginx/sites-available/myblog.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d myblog.com -d www.myblog.com
