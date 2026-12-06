# Confirm the tunnel command is still running in its own terminal
# window on your laptop, and that no local process already uses
# port 8080:
lsof -i :8080   # run on your laptop, not the server
