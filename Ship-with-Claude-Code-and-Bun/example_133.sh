repo=$(mktemp -d) && tool=$PWD/pulseboard/tools/frozen.ts
cd $repo && git init -q -b main && mkdir -p src/db/sql
git config user.name me && git config user.email me@example.com
echo "CREATE TABLE a (x);" > src/db/sql/001.sql
git add -A && git commit -qm "First"

git switch -qc change
echo "CREATE TABLE b (x);" > src/db/sql/002.sql
git add -A && git commit -qm "New migration"
bun $tool main
sed -i 's/(x)/(x, y)/' src/db/sql/001.sql
git commit -qam "A small correction"
bun $tool main 2>&1 || true
