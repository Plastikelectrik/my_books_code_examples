repo=$(mktemp -d) && here=$PWD && cd $repo && git init -q
git config user.name me && git config user.email me@example.com
mkdir -p src/page test
echo '{ "name": "demo" }' > package.json
seq 30 | sed 's/^/line /' > src/page/render.ts
seq 20 | sed 's/^/line /' > src/http.ts
seq 10 | sed 's/^/test /' > test/api.test.ts
git add -A && git commit -qm "Before"

echo '{ "name": "demo", "dependencies": { "left": "1" } }' \
  > package.json
seq 31 90 | sed 's/^/line /' >> src/page/render.ts
sed -i '5,7d' src/http.ts
echo "test 11" >> test/api.test.ts
bun $here/pulseboard/tools/risk.ts
