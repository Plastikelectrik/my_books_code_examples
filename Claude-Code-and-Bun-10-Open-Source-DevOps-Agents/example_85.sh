cd crew && bun tools/fake-ops.ts /tmp/ops-demo && here=$PWD
export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in CREW_RUNBOOKS=$PWD/runbooks
cat > $CREW_ANSWERS/one.json <<'END'
{ "value": { "runbook": "rotate-logs",
  "values": [{ "name": "service", "value": "catalog" },
             { "name": "days", "value": "7" }],
  "why": "The disk of the logs of catalog is at 96%.",
  "proof": [
    { "item": "E1", "quote": "/var/log is 96% full" }] } }
END
jq -s '[.[0], .[0]]' $CREW_ANSWERS/one.json \
  > $CREW_ANSWERS/answers.json
operator() { bun $here/agents/operator/main.ts "$@" || true; }
alert="catalog on node-3: /var/log is 96% full"
cd /tmp/ops-demo

operator propose "$alert" | sed -E 's/[0-9a-f]{12}/ID/'
id=$(operator waiting) && operator approve $id ada
echo && operator run $id

echo && echo "=== The next day, the collector does not start"
touch broken-collector && echo x > logs/catalog/old-3.log
operator propose "$alert" > /dev/null
id=$(operator waiting) && operator approve $id ada
echo && operator run $id
ls logs/catalog | tr '\n' ' '
