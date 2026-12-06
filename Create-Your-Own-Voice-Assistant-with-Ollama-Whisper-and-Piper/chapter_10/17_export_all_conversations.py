# export_all_conversations.py
import sqlite3, json

def export_all(output_path="full_archive.json"):
    conn = sqlite3.connect("voice_assistant.db")
    conn.row_factory = sqlite3.Row
    conversations = [dict(r) for r in conn.execute("SELECT * FROM conversations")]
    for conv in conversations:
        messages = conn.execute(
            "SELECT role, content, created_at FROM messages WHERE conversation_id = ? ORDER BY id",
            (conv["id"],)
        ).fetchall()
        conv["messages"] = [dict(m) for m in messages]
    conn.close()
    with open(output_path, "w") as f:
        json.dump(conversations, f, indent=2)
    print(f"Exported {len(conversations)} conversations to {output_path}")
