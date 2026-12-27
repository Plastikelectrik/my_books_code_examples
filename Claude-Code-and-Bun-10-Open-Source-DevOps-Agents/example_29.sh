cd crew && bun tools/break-things.ts
export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "value": { "kind": "test",
  "cause": "The tax changed to 20%, and the test expects 21%",
  "next": "Ask whether the new tax is intended",
  "proof": [{ "item": "E1", "quote": "Expected: 121" }] } },
 { "value": { "kind": "infrastructure",
  "cause": "The server ran out of disk",
  "next": "Free some space",
  "proof": [{ "item": "E1", "quote": "no space left" }] } }]
END
detective() { bun agents/detective/main.ts "$@" || true; }

echo "=== 1. a failed test"
detective samples/ci/test.log
echo && echo "=== 2. the same, an hour later"
detective samples/ci/test.log | tail -n 1
echo && echo "=== 3. an invented cause"
detective samples/ci/network.log | head -n 8
