# Confirm Ollama itself responds directly first:
curl http://127.0.0.1:11434/api/version
# If that also hangs, restart Ollama:
sudo systemctl restart ollama
