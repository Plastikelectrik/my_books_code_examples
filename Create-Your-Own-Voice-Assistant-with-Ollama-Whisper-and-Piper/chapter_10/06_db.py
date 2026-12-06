# db.py — complete
import sqlite3

DB_PATH = "voice_assistant.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""CREATE TABLE IF NOT EXISTS conversations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conversation_id INTEGER, role TEXT, content TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    conn.commit()
    conn.close()

def create_conversation():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.execute("INSERT INTO conversations DEFAULT VALUES")
    conn.commit()
    cid = cur.lastrowid
    conn.close()
    return cid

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
        (conversation_id, limit)).fetchall()
    conn.close()
    return [{"role": r, "content": c} for r, c in reversed(rows)]
