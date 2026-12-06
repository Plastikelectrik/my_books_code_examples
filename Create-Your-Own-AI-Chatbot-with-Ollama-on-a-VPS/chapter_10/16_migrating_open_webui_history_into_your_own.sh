# Open WebUI’s database is typically reachable inside the container at:
docker exec open-webui find /app/backend/data -name "*.db"
# Copy it out for inspection:
docker cp open-webui:/app/backend/data/webui.db ./webui_export.db
# Then write a small script using sqlite3 to read its chat/message
# tables (schema varies by Open WebUI version) and insert matching
# rows into your own conversations/messages tables via db.py.
