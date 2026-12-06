mkdir -p ~/agent-service && cd ~/agent-service
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn mcp requests
