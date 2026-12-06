sudo systemctl status certbot.timer
# Test the renewal process without actually renewing yet:
sudo certbot renew --dry-run
