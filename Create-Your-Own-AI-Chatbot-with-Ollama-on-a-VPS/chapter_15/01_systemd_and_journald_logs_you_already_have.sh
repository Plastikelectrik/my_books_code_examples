journalctl -u chatbot -f
# Follow live logs from your backend
journalctl -u chatbot --since "1 hour ago"
# Logs from a specific time window
journalctl -u chatbot -p err
# Only error-level and above
journalctl -u ollama -u chatbot -u nginx --since today
# Interleaved logs from multiple services, useful for tracing
# a single request across the whole stack
