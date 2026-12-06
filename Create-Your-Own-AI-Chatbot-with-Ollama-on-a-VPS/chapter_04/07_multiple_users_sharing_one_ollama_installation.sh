# Confirm the dedicated service account exists:
id ollama
# uid=999(ollama) gid=999(ollama) groups=999(ollama)

# Any user in the right group can invoke the CLI directly:
groups chatops
# Add another Linux user to interact with Ollama’s CLI similarly:
sudo adduser another_user
sudo usermod -aG sudo another_user
