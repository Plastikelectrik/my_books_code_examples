#!/bin/bash
# setup_monitoring.sh
chmod +x ~/healthcheck.sh ~/diskcheck.sh
(crontab -l 2>/dev/null; echo "*/5 * * * * /home/chatops/healthcheck.sh") | crontab -
(crontab -l 2>/dev/null; echo "0 * * * * /home/chatops/diskcheck.sh") | crontab -
echo "Monitoring cron jobs installed. Verify with: crontab -l"
