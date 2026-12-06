sqlite3 chatbot.db "SELECT username, success, ip_address, created_at FROM login_attempts ORDER BY created_at DESC LIMIT 20;"
