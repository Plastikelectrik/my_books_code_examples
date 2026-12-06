import sqlite3
from datetime import datetime, timedelta

def set_reminder(content, minutes_from_now):
    conn = sqlite3.connect(db.DB_PATH)
    conn.execute("""CREATE TABLE IF NOT EXISTS reminders (
        id INTEGER PRIMARY KEY AUTOINCREMENT, content TEXT,
        remind_at TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    remind_at = (datetime.now() + timedelta(minutes=minutes_from_now)).isoformat()
    conn.execute("INSERT INTO reminders (content, remind_at) VALUES (?, ?)", (content, remind_at))
    conn.commit()
    conn.close()
    return f"Okay, I'll remind you in {minutes_from_now} minutes."

reminder_tool = {
    "type": "function",
    "function": {"name": "set_reminder", "description": "Set a reminder for a number of minutes from now",
        "parameters": {"type": "object",
            "properties": {"content": {"type": "string"}, "minutes_from_now": {"type": "integer"}},
            "required": ["content", "minutes_from_now"]}},
}
