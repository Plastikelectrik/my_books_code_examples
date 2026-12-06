sudo systemctl daemon-reload && sudo systemctl enable agent && sudo systemctl start agent
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d agent.yourdomain.com
journalctl -u agent -f
