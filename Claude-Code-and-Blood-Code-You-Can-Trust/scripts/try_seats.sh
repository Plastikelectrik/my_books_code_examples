set -u
blood build seats.tool.main -o bin/seats > /dev/null 2>&1
book=$(mktemp -d)/journal
s() { echo "> $*"; ./bin/seats "$book" "$@" 2>&1; }
s 0 hold 1 0
s 5 hold 2 0
echo "--- the bank does not answer"
DEAF_BANK=1 s 9 pay 1
DEAF_BANK=1 s 30 hold 2 0
echo "--- it is asked again, on opening"
printf 'sol' >> "$book"      # and with a line cut in half
s 31 show
s 31 pay 1
echo "--- the journal"; cat "$book"
