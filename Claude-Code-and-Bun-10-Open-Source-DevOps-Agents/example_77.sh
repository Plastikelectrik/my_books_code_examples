cd crew && bun tools/incident.ts
export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "run": "bash $CREW_ANSWERS/ask.sh", "value": {
  "story": "The cache forgot the products too soon.",
  "suspects": [
   { "what": "product_ttl went from 3600 to 36",
     "when": "14:02", "check": "Return it to 3600.",
     "proof": [
      { "item": "Q1", "quote": "product_ttl from 3600 to 36" },
      { "item": "Q2", "quote": "evicted 4100 expired keys" }] },
   { "what": "The version 8.1 of web",
     "when": "14:11", "check": "Go back to 8.0",
     "proof": [
      { "item": "Q1", "quote": "version 8.1 deployed" }] }
  ] } }]
END
# What Claude Code would do by itself: use the tools
cat > $CREW_ANSWERS/ask.sh <<'END'
call() {
  local params='{"name":"'$1'","arguments":'$2'}'
  echo '{"id":1,"method":"tools/call","params":'"$params"'}'
}
file=$(ls -td /tmp/incident-*/ | head -n 1)evidence.jsonl
{ call list_changes '{"from":"13:55","to":"14:30"}'
  call search_logs \
    '{"from":"14:00","to":"14:05","text":"evicted"}'
} | bun agents/investigator/server.ts samples/incident \
  2027-01-12 $file > /dev/null
END
sed -i "s#bash \$CREW_ANSWERS#bash $CREW_ANSWERS#" \
  $CREW_ANSWERS/answers.json
bun agents/investigator/main.ts samples/incident \
  2027-01-12 14:00 14:25 || true
