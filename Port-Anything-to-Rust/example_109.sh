# Book: Port Anything to Rust — Example 109
rust-anything app record . \
  --effects http,smtp \
  --effect-env WEBHOOK_URL=http-url \
  --db-reset "sh scripts/reset-db.sh" \
  --db-dump "sqlite3 app.db .dump" \
  -- python3 app.py
