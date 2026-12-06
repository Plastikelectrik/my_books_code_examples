# Manually append the public key instead:
cat ~/.ssh/id_ed25519.pub | ssh root@YOUR_SERVER_IP \
  "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
