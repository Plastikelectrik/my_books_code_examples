# Book: Port Anything to Rust — Example 137
rust-anything fuzz rust/isbn-rs \
  --generator "python3 gen_isbn.py" --time 120 --keep
