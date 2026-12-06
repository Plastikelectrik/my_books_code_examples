def set_preference(key, value):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        "INSERT INTO preferences (key, value) VALUES (?, ?) "
        "ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=datetime('now')",
        (key, value),
    )
    conn.commit()
    conn.close()
