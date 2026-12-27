#!/usr/bin/env bash
set -euo pipefail

HOST="deploy@taskforge.example.com"
ROOT="/srv/taskforge"
VERSION="$(git rev-parse --short HEAD)"

bun ci
bun run verify
bun build --target=bun --production --outdir=dist \
  ./src/server.ts

ssh "$HOST" "mkdir -p $ROOT/releases/$VERSION"
rsync -a --delete dist "$HOST:$ROOT/releases/$VERSION/"

ssh "$HOST" bash -s <<REMOTE
set -euo pipefail
previous=\$(readlink -f $ROOT/current || true)
ln -sfn $ROOT/releases/$VERSION $ROOT/current
sudo systemctl restart taskforge
for i in 1 2 3 4 5 6 7 8 9 10; do
  curl -fs http://localhost:3000/readyz && exit 0
  sleep 1
done
echo "Not ready: going back"
[ -n "\$previous" ] && ln -sfn "\$previous" $ROOT/current
sudo systemctl restart taskforge
exit 1
REMOTE
