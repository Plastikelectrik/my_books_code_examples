# Add to auth.py
from jose import jwt
from datetime import datetime, timedelta
import secrets

SECRET_KEY = secrets.token_hex(32)  # generate once, then move to an env var — see below
ALGORITHM = "HS256"
TOKEN_EXPIRE_HOURS = 24 * 7  # one week

def create_token(username):
    expire = datetime.utcnow() + timedelta(hours=TOKEN_EXPIRE_HOURS)
    return jwt.encode({"sub": username, "exp": expire}, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(token):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["sub"]
    except Exception:
        return None
