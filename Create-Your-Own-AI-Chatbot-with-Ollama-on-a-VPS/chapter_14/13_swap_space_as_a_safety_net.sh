free -h
# Check whether swap is already configured; many minimal VPS
# images ship with none by default

# Create a 4 GB swap file if none exists:
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# Make it persistent across reboots:
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
