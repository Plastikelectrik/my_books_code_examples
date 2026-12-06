journalctl -u ollama -n 50 --no-pager
# Read the most recent 50 log lines for the actual error, then:
sudo systemctl restart ollama
