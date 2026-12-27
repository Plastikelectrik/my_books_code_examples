cd taskforge
bun run --silent build | sed -E 's/-[a-z0-9]{8}\./-HASH./'
rm -f /tmp/tf.sqlite*
export DATABASE_PATH=/tmp/tf.sqlite PORT=4117
export NODE_ENV=production
cd dist
bun main.js &
server=$!
sleep 1

curl -s localhost:4117/healthz; echo
curl -s localhost:4117/api/projects; echo
curl -s localhost:4117/ | grep -o "<title>.*</title>"

kill -TERM $server
wait $server
echo "exit code: $?"
