# healthcheck.sh
#!/bin/bash
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8000/health)
if [ "$RESPONSE" != "200" ]; then
    echo "$(date): Health check failed with status $RESPONSE" >> /home/chatops/health.log
    # Optional: trigger a restart attempt
    sudo systemctl restart chatbot
fi
