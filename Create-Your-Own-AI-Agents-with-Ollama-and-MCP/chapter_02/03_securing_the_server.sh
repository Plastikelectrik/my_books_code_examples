adduser agentops
usermod -aG sudo agentops
rsync --archive --chown=agentops:agentops ~/.ssh /home/agentops
