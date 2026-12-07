# Book: Port Anything to Rust — Example 144
cp -r ../shop /tmp/shop-copy
cd /tmp/shop-copy
env -u API_TOKEN -u DATABASE_URL \
  rust-anything record rust/report-rs --sandbox
