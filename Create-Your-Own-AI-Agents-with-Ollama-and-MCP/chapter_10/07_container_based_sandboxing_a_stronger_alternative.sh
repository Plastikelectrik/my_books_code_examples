# Run agent-initiated shell commands inside an isolated container:
docker run --rm --network none \
  -v /home/agentops/agent-workspace:/workspace:rw \
  --memory=256m --cpus=0.5 \
  ubuntu:24.04 bash -c "cd /workspace && <command>"
