# Add to healthcheck.sh
FAIL_COUNT_FILE="/home/chatops/.health_fail_count"
COUNT=$(cat "$FAIL_COUNT_FILE" 2>/dev/null || echo 0)
if [ "$RESPONSE" != "200" ]; then
    COUNT=$((COUNT + 1))
    echo "$COUNT" > "$FAIL_COUNT_FILE"
    if [ "$COUNT" -ge 3 ]; then
        curl -s -d "Chatbot down for 3+ consecutive checks" "$WEBHOOK_URL" > /dev/null
    fi
else
    echo 0 > "$FAIL_COUNT_FILE"
fi
