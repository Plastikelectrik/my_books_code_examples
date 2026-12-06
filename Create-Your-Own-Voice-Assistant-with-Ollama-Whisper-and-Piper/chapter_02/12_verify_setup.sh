#!/bin/bash
# verify_setup.sh
echo "=== Ollama ==="
sudo systemctl is-active --quiet ollama && echo "OK: running" || echo "FAIL"
curl -sf http://127.0.0.1:11434/api/version > /dev/null && echo "OK: API reachable" || echo "FAIL"

echo "=== Audio Dependencies ==="
ffmpeg -version > /dev/null 2>&1 && echo "OK: ffmpeg installed" || echo "FAIL"
python3 -c "import soundfile" 2>/dev/null && echo "OK: soundfile importable" || echo "WARN: install via pip if needed"

echo "=== Firewall ==="
sudo ufw status | grep -q "Status: active" && echo "OK: active" || echo "FAIL"
