hook=$PWD/pulseboard/.claude/hooks/started.ts
repo=$(mktemp -d) && cd $repo && git init -q -b alerts
echo "| mail | working |" > MIGRATION.md
bun $hook < /dev/null
