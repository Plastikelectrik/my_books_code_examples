# Ollama: re-run the install script, which detects and updates
# an existing installation safely:
curl -fsSL https://ollama.com/install.sh | sh

# Open WebUI: pull the latest image and recreate the container,
# preserving data thanks to the named volume from Chapter 7:
docker pull ghcr.io/open-webui/open-webui:main
docker stop open-webui && docker rm open-webui
# then re-run the original "docker run" command from Chapter 7
