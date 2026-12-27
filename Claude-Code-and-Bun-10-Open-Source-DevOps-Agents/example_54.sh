cd crew && here=$PWD && work=$(mktemp -d)
git init -q --bare -b main $work/origin
git clone -q $work/origin $work/shop 2>/dev/null
cd $work/shop && git config user.name ada
git config user.email ada@example.org
commit() { git add -A && git commit -qm "$1"; }
echo '{ "name": "shop" }' > package.json
echo 'import { test } from "bun:test"; test("ok", () => {});' \
  > a.test.ts
commit "chore: start" && git tag v1.4.2
echo 1 > tax && commit "feat(cart): prices with tax included"
echo 2 > tax && commit "fix(cart): round to two decimals"
echo 3 > ci && commit "ci: faster pipeline"
echo 4 > api && commit "feat!: remove the old /v1 address

BREAKING CHANGE: call /v2 instead. The answers are the same."
git push -q origin main

h() { git log --format=%h --grep="$1" -n 1; }
export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in CREW_NOW=2027-03-02T10:00:00Z
cat > $CREW_ANSWERS/answers.json <<END
[{ "value": { "notes": [
  { "kind": "new", "commits": ["$(h included)"],
    "text": "Prices now include the tax." }] } },
 { "value": { "notes": [
  { "kind": "breaking", "commits": ["$(h /v1)"],
    "text": "The address /v1 is gone. Call /v2 instead." },
  { "kind": "new", "commits": ["$(h included)", "$(h round)"],
    "text": "Prices include the tax, to two decimals." }] } }]
END
captain() { bun $here/agents/captain/main.ts "$@"; }
captain prepare \
  | sed -E 's/\b[0-9a-f]{7}\b/#######/g; s/[0-9a-f]{12}/ID/'
id=$(captain waiting)
captain publish $id 2>&1 || true
captain approve $id ada
captain publish $id | sed -E 's/[0-9a-f]{7}$/#######/'
git ls-remote --tags origin | grep -o 'v2.*' | head -n 1
