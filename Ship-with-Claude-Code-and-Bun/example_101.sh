repo=$(mktemp -d) && cd $repo && git init -q
git config user.name me && git config user.email me@example.com

echo 'export const vat = (c) => Math.round(c * 1.21);' \
  > vat.js
for i in $(seq 1 40); do
  echo "note $i" >> notes.txt
  if [ $i = 27 ]; then # the mistake, among 40 commits
    sed -i 's/Math.round/Math.floor/' vat.js
  fi
  git add -A && git commit -qm "Change $i"
done

cat > /tmp/check.ts <<'END'
const { vat } = await import(`${process.cwd()}/vat.js`);
process.exit(vat(1050) === 1271 ? 0 : 1);
END

git bisect start HEAD HEAD~39 > /dev/null
git bisect run bun /tmp/check.ts 2>&1 |
  grep -cE "^running" | sed 's/$/ commits tested of 40/'
git log -1 --format="Found: %s" refs/bisect/bad
git show refs/bisect/bad -- vat.js | grep "^[-+]export"
