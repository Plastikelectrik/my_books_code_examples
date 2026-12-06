dig +short chat.yourdomain.com
sudo apt install -y nginx
sudo nginx -t
sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d chat.yourdomain.com
sudo certbot renew --dry-run
