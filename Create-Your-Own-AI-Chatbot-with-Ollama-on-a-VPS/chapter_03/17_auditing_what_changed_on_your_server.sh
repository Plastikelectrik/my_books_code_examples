sudo apt install -y auditd
sudo systemctl enable --now auditd
# Watch a specific sensitive file for changes:
sudo auditctl -w /etc/ssh/sshd_config -p wa -k sshd_changes
sudo ausearch -k sshd_changes
