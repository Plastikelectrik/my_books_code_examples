# Book: Port Anything to Rust — Example 128
rust-anything bridge . shelfkit/isbn.py \
  --end-state bindings
rust-anything record rust/isbn-rs \
  --from-tests -- pytest tests/test_isbn.py
rust-anything record rust/isbn-rs \
  --inputs inputs/isbn.jsonl --messages
