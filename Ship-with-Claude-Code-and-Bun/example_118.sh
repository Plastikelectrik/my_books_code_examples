repo=$(mktemp -d)
cp -r pulseboard/src pulseboard/.claude $repo
cd $repo && git init -q && git add -A
git -c user.name=me -c user.email=me@example.com \
  commit -qm "Start"
export CLAUDE_PROJECT_DIR=$repo

try() {
  printf '{"cwd":"%s","tool_input":{"file_path":"%s"}}' \
    "$repo" "$1" > input.json
  bun .claude/hooks/protect.ts < input.json > out.txt 2>&1
  echo "[${1#$repo/}] exit code $?"
  fold -sw 56 out.txt | sed 's/^/  /'
}
try src/db/store.ts
try $repo/src/db/sql/001_initial.sql
try src/db/sql/002_new.sql
try .env
echo "not json" | bun .claude/hooks/protect.ts 2> /dev/null
echo "[invalid input] exit code $?"
