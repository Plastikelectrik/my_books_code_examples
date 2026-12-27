#!/bin/bash
# NGINX for Dummies: Listing 13.12
# A minimal error-rate alerting script
# /usr/local/bin/check-error-rate.sh
ERROR_COUNT=$(tail -n 1000 /var/log/nginx/access.log | awk '$9 >= 500' | wc -l)
if [ "$ERROR_COUNT" -gt 50 ]; then
    echo "High error rate detected: $ERROR_COUNT/1000 requests" | \
    mail -s "NGINX Alert" ops@example.com
fi
