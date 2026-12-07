# Book: Port Anything to Rust — Example 107
rust-anything app record . --http -- node server.js
rust-anything app replay .
rust-anything app front-door .
rust-anything app wire . api \
  --route 'GET /users/{id}' --route '*'
rust-anything app lift .
