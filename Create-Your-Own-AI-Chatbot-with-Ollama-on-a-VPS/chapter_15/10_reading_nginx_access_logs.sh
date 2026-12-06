sudo tail -f /var/log/nginx/access.log
# Count requests by status code over the last 1000 log lines:
sudo tail -1000 /var/log/nginx/access.log | awk '{print $9}' | sort | uniq -c | sort -rn
