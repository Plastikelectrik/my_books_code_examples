cd crew && bun tools/fake-kubectl.ts --write samples/kube
export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in
export CREW_KUBECTL=$PWD/samples/kube/kubectl
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "value": { "confidence": "high",
  "cause": "It loads the whole catalog in 256Mi.",
  "action": "Raise the limit to 512Mi.",
  "proof": [
    { "item": "E1", "quote": "limits: {\"memory\":\"256Mi\"}" },
    { "item": "E3", "quote": "loading 48211 products" }] } },
 { "value": { "confidence": "high",
  "cause": "The registry is down.",
  "action": "Wait.",
  "proof": [
    { "item": "E2", "quote": "connection refused" }] } }]
END
bun agents/doctor/main.ts staging shop || true
