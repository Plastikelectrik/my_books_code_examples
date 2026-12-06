sudo systemctl daemon-reload && sudo systemctl enable voice-assistant && sudo systemctl start voice-assistant
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d voice.yourdomain.com
sudo certbot renew --dry-run
