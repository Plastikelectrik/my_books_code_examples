#!/bin/bash
# final_ch2_check.sh
echo "=== System ==="
lsb_release -d
free -h
df -h /

echo "=== Ollama ==="
sudo systemctl is-active ollama
curl -sf http://127.0.0.1:11434/api/version

echo "=== Audio Dependencies ==="
ffmpeg -version | head -1
python3 --version

echo "=== Firewall ==="
sudo ufw status verbose
