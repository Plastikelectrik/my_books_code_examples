pip install fastapi uvicorn python-multipart
uvicorn main:app --host 0.0.0.0 --port 8000
ssh -L 8000:localhost:8000 voiceops@YOUR_SERVER_IP
