# prune_old_conversations.py
import sqlite3
from datetime import datetime, timedelta

def prune_older_than(days=180):
    conn = sqlite3.connect("voice_assistant.db")
    cutoff = (datetime.now() - timedelta(days=days)).isoformat()
    old_ids = [r[0] for r in conn.execute(
        "SELECT id FROM conversations WHERE created_at < ?", (cutoff,)
    ).fetchall()]
    for cid in old_ids:
        conn.execute("DELETE FROM messages WHERE conversation_id = ?", (cid,))
        conn.execute("DELETE FROM conversations WHERE id = ?", (cid,))
    conn.commit()
    conn.close()
    print(f"Pruned {len(old_ids)} conversations older than {days} days.")

if __name__ == "__main__":
    prune_older_than()
