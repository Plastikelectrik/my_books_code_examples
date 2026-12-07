# Book: Port Anything to Rust — Example 134
python3 make_inputs.py import.log > inputs/isbn.jsonl
rust-anything record rust/isbn-rs \
  --inputs inputs/isbn.jsonl
