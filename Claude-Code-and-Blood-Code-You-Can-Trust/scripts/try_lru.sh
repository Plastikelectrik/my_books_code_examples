set -u
box=$(mktemp -d); cp -rL . "$box/app"; cd "$box/app"
f=ch11/lru.blood
try() { # name, what to look for, what to put
  cp $f /tmp/lru.good
  sed -i "s/$2/$3/" $f
  blood test ch11/lru_agreed_tests.blood > /tmp/lru.log 2>&1
  case $? in
    0) echo "$1: NOBODY NOTICED" ;;
    1) echo "$1: caught" ;;
    *) echo "$1: it does not compile" ;;
  esac
  cp /tmp/lru.good $f
}
try "reading does not count as using" "used: c.turn, ..e" "..e"
try "rewriting throws somebody out" "!c.items.contains(key) \&\& " ""
try "it throws out the newest" "e.used < o.1" "e.used > o.1"
