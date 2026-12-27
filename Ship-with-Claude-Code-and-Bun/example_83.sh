cd pulseboard
bun lint 2>&1 | sed -E 's/ \[.*//'
bun check 2>&1 | sed -E 's/ \[.*//'
bun test 2>&1 | tail -4 | sed -E 's/ \[.*//'
