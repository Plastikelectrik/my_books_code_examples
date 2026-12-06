#!/bin/bash
# verify_firewall.sh
sudo ufw status verbose | grep -q "22/tcp.*ALLOW" && echo "OK: SSH allowed" || echo "FAIL"
sudo ufw status verbose | grep -q "80/tcp.*ALLOW" && echo "OK: HTTP allowed" || echo "FAIL"
sudo ufw status verbose | grep -q "443/tcp.*ALLOW" && echo "OK: HTTPS allowed" || echo "FAIL"
sudo ufw status verbose | grep -q "11434" && echo "WARN: Ollama port explicitly listed — should stay unlisted" || echo "OK: Ollama port not exposed"
