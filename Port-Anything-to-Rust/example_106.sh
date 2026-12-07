# Book: Port Anything to Rust — Example 106
rust-anything analyze . --whole-app -o plan.md
rust-anything app record . --inputs inputs.jsonl \
  -- python3 textkit.py
rust-anything app replay .
rust-anything app front-door .
rust-anything bridge . textkit/core.py \
  --end-state scaffold
rust-anything record rust/core-rs --from-tests -- pytest
rust-anything gate rust/core-rs
rust-anything app wire . core --command upper
rust-anything app wire . core --command count
rust-anything app replay . \
  --build rust/app/target/release/textkit
