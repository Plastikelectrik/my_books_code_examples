cd taskforge
bun lint 2>&1 | sed -E 's/ \[[0-9.]+m?s\]//'
bun check 2>&1 | sed -E 's/, checked.*| in [0-9]+ files.*//'
bun test 2>&1 | sed -E 's/ \[[0-9.]+m?s\]//' | tail -n +4
