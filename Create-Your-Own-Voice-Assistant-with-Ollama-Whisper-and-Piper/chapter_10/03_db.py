# db.py
import sqlite3

DB_PATH = "voice_assistant.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    with open("schema.sql") as f:
        conn.executescript(f.read())
    conn.commit()
    conn.close()

def add_message(conversation_id, role, content):
    conn = sqlite3.connect(DB_PATH)
    conn.execute("INSERT INTO messages (conversation_id, role, content) VALUES (?, ?, ?)",
                 (conversation_id, role, content))
    conn.commit()
    conn.close()

def get_messages(conversation_id, limit=20):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        "SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY id DESC LIMIT ?",
        (conversation_id, limit),
    ).fetchall()
    conn.close()
    messages = [{"role": r, "content": c} for r, c in reversed(rows)]
    return [{"role": "system", "content": VOICE_SYSTEM_PROMPT}] + messages
