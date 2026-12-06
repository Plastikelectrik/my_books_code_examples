ls -lh ~/chatbot/chatbot.db
# For SQLite specifically, VACUUM occasionally reclaims space
# left behind by deleted rows (relevant once soft-deletes from
# earlier in this chapter accumulate):
sqlite3 chatbot.db "VACUUM;"
