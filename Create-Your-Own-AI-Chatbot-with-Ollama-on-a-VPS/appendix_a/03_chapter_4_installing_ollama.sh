curl -fsSL https://ollama.com/install.sh | sh
sudo systemctl status ollama
ollama --version
df -h /
journalctl -u ollama -f
sudo systemctl cat ollama
