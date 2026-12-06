# memory.py — complete
import sqlite3, requests

DB_PATH = "agent_memory.db"
OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "qwen2.5:7b"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("CREATE TABLE IF NOT EXISTS memories (id INTEGER PRIMARY KEY AUTOINCREMENT, "
                 "content TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')))")
    conn.commit(); conn.close()

def remember(fact):
    conn = sqlite3.connect(DB_PATH)
    conn.execute("INSERT INTO memories (content) VALUES (?)", (fact,))
    conn.commit(); conn.close()

def recall_all(limit=10):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute("SELECT content FROM memories ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
    conn.close()
    return [r[0] for r in rows]

def forget(pattern):
    conn = sqlite3.connect(DB_PATH)
    cur = conn.execute("DELETE FROM memories WHERE content LIKE ?", (f"%{pattern}%",))
    conn.commit(); deleted = cur.rowcount; conn.close()
    return deleted
