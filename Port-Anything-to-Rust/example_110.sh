# Book: Port Anything to Rust — Example 110
rust-anything app record . --http \
  --effects http,smtp \
  --effect-env WAREHOUSE_URL=http-url \
  --effect-env SMTP_HOST=smtp-host \
  --effect-env SMTP_PORT=smtp-port \
  --db-reset "sqlite3 shop.db < schema.sql" \
  --db-dump "sqlite3 shop.db .dump" \
  --inputs orders.jsonl -- python3 server.py
