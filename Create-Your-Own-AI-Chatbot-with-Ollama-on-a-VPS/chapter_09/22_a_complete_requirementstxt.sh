pip freeze > requirements.txt
# Or, to reconstruct an environment from scratch later:
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
