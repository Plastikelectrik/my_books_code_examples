# weekly_report.py
import sqlite3
from datetime import datetime, timedelta

conn = sqlite3.connect("/home/chatops/chatbot/chatbot.db")
week_ago = (datetime.utcnow() - timedelta(days=7)).isoformat()

messages = conn.execute(
    "SELECT COUNT(*) FROM messages WHERE created_at > ?", (week_ago,)
).fetchone()[0]
conversations = conn.execute(
    "SELECT COUNT(*) FROM conversations WHERE created_at > ?", (week_ago,)
).fetchone()[0]

print(f"Past 7 days: {conversations} conversations, {messages} messages")
