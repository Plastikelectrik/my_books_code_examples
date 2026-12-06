# auth.py — complete
from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta
import os, sqlite3

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.environ.get("VOICE_SECRET_KEY")
ALGORITHM = "HS256"

def hash_password(plain):
    return pwd_context.hash(plain)

def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)

def create_token(username):
    expire = datetime.utcnow() + timedelta(hours=24 * 7)
    return jwt.encode({"sub": username, "exp": expire}, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(token):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["sub"]
    except Exception:
        return None

def login(username, password):
    conn = sqlite3.connect("voice_assistant.db")
    row = conn.execute("SELECT password_hash FROM users WHERE username = ?", (username,)).fetchone()
    conn.close()
    if not row or not verify_password(password, row[0]):
        return None
    return create_token(username)
