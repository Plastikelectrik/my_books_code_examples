sudo ln -s /etc/nginx/sites-available/webui /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d webui.yourdomain.com
# Add a second A record for the webui subdomain first, same as
# the original chat.yourdomain.com record earlier in this chapter
