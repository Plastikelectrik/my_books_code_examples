# Book: Port Anything to Rust — Example 82
rust-anything record rust/shelfkit-rs \
  --from-tests -- pytest
rust-anything record rust/shelfkit-rs \
  --inputs inputs.jsonl --messages
rust-anything record rust/report-rs --pin-clock
