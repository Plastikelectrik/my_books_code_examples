sudo lsof -i :8080
# If another process holds the port, either stop it or remap
# Open WebUI to a different host port: -p 8081:8080 instead of --network host
