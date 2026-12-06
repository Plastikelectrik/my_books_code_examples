# diskcheck.sh
#!/bin/bash
USAGE=$(df / --output=pcent | tail -1 | tr -dc '0-9')
if [ "$USAGE" -gt 85 ]; then
    echo "$(date): Disk usage at ${USAGE}%" >> /home/chatops/health.log
fi
