docker logs open-webui --tail 50
# Common cause: OLLAMA_BASE_URL unreachable. Confirm Ollama is
# running:
sudo systemctl status ollama
