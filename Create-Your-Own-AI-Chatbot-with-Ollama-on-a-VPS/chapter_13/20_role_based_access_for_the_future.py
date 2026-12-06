def require_role(required_role):
    def checker(username: str = Depends(require_auth)):
        with db.get_conn() as conn:
            row = conn.execute("SELECT role FROM users WHERE username = ?", (username,)).fetchone()
        if row["role"] != required_role:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return username
    return checker
