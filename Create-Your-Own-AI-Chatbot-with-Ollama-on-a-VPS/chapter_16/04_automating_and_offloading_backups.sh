sudo apt install -y rclone
rclone config
# Follow the interactive prompts to add your storage provider
# Then add to the end of backup.sh:
rclone copy "$DEST.tar.gz" remote:chatbot-backups/
