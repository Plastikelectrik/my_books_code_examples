cd pulseboard
bun build --compile --minify src/main.ts \
  --outfile dist/pulseboard > /dev/null 2>&1

empty=$(mktemp -d) && cp dist/pulseboard $empty && cd $empty
export ADMIN_TOKEN=$(openssl rand -hex 24) PORT=4322
export DB_PATH=$empty/pulseboard.sqlite
env -u PATH ./pulseboard > log.txt &
sleep 1.5

curl -s localhost:4322/healthz; echo
curl -s localhost:4322/ | grep -oE "<h1.*</h1>"
curl -s localhost:4322/live.js | head -1
curl -sI localhost:4322/style.css | grep -i "^content-type"
kill -TERM %1 && wait %1
echo "exit code $?, files: $(ls | xargs)"
