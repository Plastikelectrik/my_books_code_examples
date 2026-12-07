# Book: Port Anything to Rust — Example 88
rustup target add aarch64-linux-android \
  armv7-linux-androideabi x86_64-linux-android
rust-anything build rust/pricing-rs --profile android
rust-anything record rust/pricing-rs --profile android
rust-anything diff rust/pricing-rs --profile android
