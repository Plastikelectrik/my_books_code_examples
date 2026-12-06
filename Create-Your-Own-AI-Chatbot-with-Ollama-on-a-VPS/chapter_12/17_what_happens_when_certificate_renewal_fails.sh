echo | openssl s_client -servername chat.yourdomain.com -connect chat.yourdomain.com:443 2>/dev/null | openssl x509 -noout -enddate
# Add to a weekly cron check; alert if less than 14 days remain
