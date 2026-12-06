adduser voiceops
usermod -aG sudo voiceops
rsync --archive --chown=voiceops:voiceops ~/.ssh /home/voiceops
