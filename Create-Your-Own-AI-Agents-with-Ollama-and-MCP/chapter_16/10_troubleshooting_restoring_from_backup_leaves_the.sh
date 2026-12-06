tar -xzf backup_TIMESTAMP.tar.gz
tar -xzf backup_TIMESTAMP/workspace.tar.gz -C /home/agentops/
# Confirm the extraction path matches agent-workspace’s expected
# location exactly (~/agent-workspace).
