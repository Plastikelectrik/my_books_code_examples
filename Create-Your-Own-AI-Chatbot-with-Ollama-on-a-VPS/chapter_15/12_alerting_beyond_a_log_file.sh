# Add to healthcheck.sh, inside the failure branch:
WEBHOOK_URL="https://ntfy.sh/your-unique-topic-name"
curl -s -d "Chatbot health check failed: HTTP $RESPONSE" "$WEBHOOK_URL" > /dev/null
