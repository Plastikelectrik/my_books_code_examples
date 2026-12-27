set -e
blood build vein.web.main -o /tmp/vein-web > /dev/null
export VEIN_DB=$(mktemp -d)/v.db PORT=8123
export VEIN_KEY=only-for-this-test
/tmp/vein-web 2> /tmp/vein-web.log &
server=$!
trap "kill $server" EXIT
at=http://localhost:$PORT
curl -s --retry 20 --retry-connrefused --retry-delay 1 \
  -o /dev/null $at/

echo "without a key: $(curl -s -o /dev/null \
  -w '%{http_code}' -d '{}' $at/api/logs)"

python3 -c 'import json
text = open("vein/samples.log").read()
print(json.dumps({"name": "samples", "text": text}))' |
curl -s -H "Authorization: Bearer $VEIN_KEY" \
  -H "Content-Type: application/json" \
  --data-binary @- $at/api/logs
echo
curl -s "$at/api/kinds" | head -c 160
echo
