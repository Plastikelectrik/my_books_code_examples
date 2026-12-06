pip freeze > requirements.txt
# For a fresh deployment or disaster recovery:
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
