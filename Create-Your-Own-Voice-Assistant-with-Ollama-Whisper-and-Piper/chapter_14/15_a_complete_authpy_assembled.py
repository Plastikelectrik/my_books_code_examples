@app.post("/login")
def login_endpoint(username: str, password: str):
    token = login(username, password)
    if not token:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"token": token}
