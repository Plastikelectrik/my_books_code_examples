# Update the /login endpoint in main.py
from fastapi import Request

@app.post("/login")
def login(req: LoginRequest, request: Request):
    client_ip = request.headers.get("x-real-ip", request.client.host)
    with db.get_conn() as conn:
        row = conn.execute(
            "SELECT password_hash FROM users WHERE username = ?", (req.username,)
        ).fetchone()
    success = bool(row and verify_password(req.password, row["password_hash"]))

    with db.get_conn() as conn:
        conn.execute(
            "INSERT INTO login_attempts (username, success, ip_address) VALUES (?, ?, ?)",
            (req.username, int(success), client_ip),
        )

    if not success:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {"token": create_token(req.username)}
