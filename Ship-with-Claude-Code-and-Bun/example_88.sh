cd pulseboard
bun test --coverage 2>&1 | grep -E "^ +src|% Funcs" |
  cut -c1-48
