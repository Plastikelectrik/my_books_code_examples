#!/bin/bash
# verify_hardening.sh
echo "=== SSH Configuration ==="
grep -q "^PasswordAuthentication no" /etc/ssh/sshd_config && echo "OK: password auth disabled" || echo "FAIL: password auth still enabled"
grep -q "^PermitRootLogin no" /etc/ssh/sshd_config && echo "OK: root login disabled" || echo "FAIL: root login still enabled"

echo "=== Firewall ==="
sudo ufw status | grep -q "22.*ALLOW" && echo "OK: SSH allowed" || echo "FAIL: SSH not explicitly allowed"
sudo ufw status | grep -q "Status: active" && echo "OK: firewall active" || echo "FAIL: firewall inactive"

echo "=== fail2ban ==="
sudo systemctl is-active --quiet fail2ban && echo "OK: fail2ban running" || echo "FAIL: fail2ban not running"

echo "=== Updates ==="
dpkg -l unattended-upgrades &>/dev/null && echo "OK: unattended-upgrades installed" || echo "FAIL: unattended-upgrades missing"
