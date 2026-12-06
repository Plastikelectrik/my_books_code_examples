# Confirm proxy_read_timeout is set generously in the Nginx
# config, and reload after any change:
sudo nginx -t && sudo systemctl reload nginx
