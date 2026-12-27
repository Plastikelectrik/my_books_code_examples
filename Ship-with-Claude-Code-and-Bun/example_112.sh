copy=$(mktemp -d)
cp -r pulseboard/src pulseboard/.claude $copy && cd $copy
script=.claude/skills/new-migration/create.ts
bun $script add_date
bun $script add_tags
echo "== open.ts"
grep -E "^import v|name: \"" src/db/open.ts
echo "== a bad name"
bun $script "Add tags!" 2>&1 || true
