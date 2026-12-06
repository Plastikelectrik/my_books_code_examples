chmod +x ~/healthcheck.sh
crontab -e
# Add this line to check every 5 minutes:
*/5 * * * * /home/chatops/healthcheck.sh
