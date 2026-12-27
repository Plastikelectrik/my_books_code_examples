repo=$(mktemp -d)
cp -r pulseboard/{src,test,tools,.claude,.gitignore} $repo
cp pulseboard/*.json pulseboard/*.toml $repo
ln -s $PWD/node_modules $repo/node_modules
cd $repo && git init -q && git add -A
git -c user.name=me -c user.email=me@example.com \
  commit -qm "Start"
export CLAUDE_PROJECT_DIR=$repo CLAUDECODE=1

finish() {
  echo "{\"cwd\":\"$repo\",\"stop_hook_active\":$2}" |
    bun .claude/hooks/finish.ts > out.txt 2>&1
  echo "$1: exit code $?"
}
finish "nothing changed       " false
sed -i 's/FAILURES_TO_OPEN = 2/FAILURES_TO_OPEN = 1/' \
  src/monitor/decide.ts
finish "a rule has been broken" false
grep -E "^\(fail\)" out.txt | sed 's/ \[.*//' | head -3
finish "the second time       " true
