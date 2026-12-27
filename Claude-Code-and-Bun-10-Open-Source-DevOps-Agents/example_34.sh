cd crew && repo=$(mktemp -d) && here=$PWD
git -C $repo init -q -b main
mkdir -p $repo/migrations $repo/src
echo 'export const login = (u: string) => find(u);' \
  > $repo/src/login.ts
git -C $repo add -A
git -C $repo -c user.name=t -c user.email=t@t.t commit -qm start
cat > $repo/migrations/007_country.sql <<'END'
-- every order needs a country
ALTER TABLE orders ADD COLUMN country TEXT;
UPDATE orders SET country = 'ES';
ALTER TABLE orders ALTER COLUMN country SET NOT NULL;
END
echo 'export const login = (u: string) => find(u)' \
  > $repo/src/login.ts
git -C $repo add -A
git -C $repo diff --cached > /tmp/change.diff

export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "value": { "problems": [
  { "path": "migrations/007_country.sql", "line": 3,
    "copy": "UPDATE orders SET country = 'ES';", "severity": 5,
    "what": "It locks every order until it ends." },
  { "path": "migrations/007_country.sql", "line": 9,
    "copy": "COMMIT;", "severity": 4,
    "what": "This line does not exist." },
  { "path": "src/login.ts", "line": 1, "severity": 2,
    "copy": "export const login = (u: string) => find(u)",
    "what": "The name u could be clearer." } ] } }]
END
bun agents/reviewer/main.ts /tmp/change.diff || echo "(exit $?)"
