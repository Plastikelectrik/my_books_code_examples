# Confirm chunks were actually embedded with content, not empty
# strings:
sqlite3 chatbot.db "SELECT source, length(content) FROM doc_chunks;"
