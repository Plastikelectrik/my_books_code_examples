chmod +x ~/diskcheck.sh
crontab -e
# Add:
0 * * * * /home/chatops/diskcheck.sh
