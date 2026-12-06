# export_all.py
import json, db

conversations = db.list_conversations()
export = []
for conv in conversations:
    export.append({
        "conversation": conv,
        "messages": db.get_messages(conv["id"]),
    })

with open("full_export.json", "w") as f:
    json.dump(export, f, indent=2)
print(f"Exported {len(export)} conversations to full_export.json")
