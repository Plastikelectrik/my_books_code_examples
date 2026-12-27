cd pulseboard
echo "source: $(find src -type f | xargs cat | wc -l) lines"
echo "tests:  $(cat test/*.ts | wc -l) lines"
