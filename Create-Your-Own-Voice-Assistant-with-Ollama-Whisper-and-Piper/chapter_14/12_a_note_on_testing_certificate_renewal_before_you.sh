sudo systemctl status certbot.timer
# Should show active — this is what handles renewal automatically
sudo certbot renew --dry-run
# A clean run confirms renewal will work when it actually matters
