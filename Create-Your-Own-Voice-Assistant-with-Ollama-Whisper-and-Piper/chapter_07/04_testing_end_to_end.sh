mkdir -p static && mv index.html static/
source venv/bin/activate
pip install fastapi uvicorn python-multipart
uvicorn main:app --host 0.0.0.0 --port 8000
