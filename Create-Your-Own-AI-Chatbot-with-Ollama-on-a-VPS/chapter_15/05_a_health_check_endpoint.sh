curl http://127.0.0.1:8000/health
# {"status":"ok","checks":{"ollama":"ok","database":"ok"}}
sudo systemctl stop ollama
curl http://127.0.0.1:8000/health
# {"status":"degraded","checks":{"ollama":"unreachable","database":"ok"}}
sudo systemctl start ollama
