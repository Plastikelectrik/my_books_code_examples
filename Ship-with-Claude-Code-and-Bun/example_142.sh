cd pulseboard
export ADMIN_TOKEN=$(openssl rand -hex 24) PORT=4323
export DB_PATH=$(mktemp -d)/pulseboard.sqlite
bun src/main.ts > /dev/null &
sleep 1
bun tools/smoke.ts http://localhost:4323
echo "exit code $?"
kill -TERM %1 && wait %1
