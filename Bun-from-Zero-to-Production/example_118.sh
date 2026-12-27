bun lint --type-aware cart.ts 2>&1 |
  grep -E "^(error|warn)|problems" |
  sed -E 's/, end with.*|\.  .*//' | fold -s -w 60
