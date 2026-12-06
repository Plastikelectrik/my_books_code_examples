# Add to main.py
from auth import verify_password, create_token, verify_token

class LoginRequest(BaseModel):
    username: str
    password: str

@app.post("/login")
def login(req: LoginRequest):
    with db.get_conn() as conn:
        row = conn.execute(
            "SELECT password_hash FROM users WHERE username = ?", (req.username,)
        ).fetchone()
    if not row or not verify_password(req.password, row["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token = create_token(req.username)
    return {"token": token}
