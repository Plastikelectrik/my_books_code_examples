#!/bin/bash
# safe_restart.sh
while [ "$(curl -s http://127.0.0.1:8100/jobs/active-count | jq .active)" != "0" ]; do
  echo "Waiting for active jobs to finish..."
  sleep 5
done
sudo systemctl restart agent
