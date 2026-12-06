python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn requests python-multipart
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pytest test_main.py -v
