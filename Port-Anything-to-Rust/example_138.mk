# Book: Port Anything to Rust — Example 138
CRATE ?= rust/isbn-rs

check:
	rust-anything build $(CRATE)
	rust-anything diff $(CRATE)
	rust-anything gate $(CRATE)

fuzz:
	rust-anything fuzz $(CRATE) --time 120 --keep

report:
	rust-anything bench $(CRATE)
	rust-anything report $(CRATE)
