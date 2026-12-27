cd crew && export CREW_ANSWERS=$(mktemp -d)
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "value": { "meaning": "Every Monday at nine in the morning.",
              "first": "2027-01-04T09:00" } }]
END
export CREW_DATA=$(mktemp -d)
export CREW_ENGINE=stand-in
bun agents/clock/main.ts "0 9 * * 1"
