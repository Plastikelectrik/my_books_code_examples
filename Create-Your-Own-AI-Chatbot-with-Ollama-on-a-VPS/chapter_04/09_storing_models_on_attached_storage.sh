# After attaching a volume through your provider’s dashboard:
lsblk   # confirm the new device appears, e.g. /dev/sda
sudo mkfs.ext4 /dev/sda
sudo mkdir -p /mnt/models
sudo mount /dev/sda /mnt/models
# Point Ollama at it via the OLLAMA_MODELS override from Chapter 4:
sudo systemctl edit ollama
# [Service]
# Environment="OLLAMA_MODELS=/mnt/models"
