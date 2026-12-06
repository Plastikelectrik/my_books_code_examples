sudo systemctl status cron
# Confirm the cron daemon itself is running, then check its own log:
grep CRON /var/log/syslog | tail -20
