repo=$(mktemp -d) && tool=$PWD/pulseboard/tools/ai-review.ts
cd $repo && git init -q -b main
git config user.name me && git config user.email me@example.com
echo "one" > a.ts && git add -A && git commit -qm "First"
git switch -qc change
echo "two" >> a.ts && git commit -qam "Change"

mkdir fake && export PATH=$repo/fake:$PATH
answer_with() {
  printf '#!/bin/sh\ncat > /dev/null\necho %s\nexit %s\n' \
    "'$1'" "$2" > fake/claude
  chmod +x fake/claude
}
finding='{"file":"a.ts","line":2,"severity":"high",
"scenario":"An empty list stops the engine"}'

echo "== it answers with a finding"
answer_with "{\"total_cost_usd\":0.04,
  \"structured_output\":{\"findings\":[$finding]}}" 0
bun $tool 2>&1; echo "exit code $?"
echo "== the key has expired"
answer_with '{"is_error":true,"result":"Not signed in"}' 1
bun $tool 2>&1; echo "exit code $?"
echo "== it answers with something else"
answer_with 'Everything looks great!' 0
bun $tool 2>&1; echo "exit code $?"
