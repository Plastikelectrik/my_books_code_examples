# Breaks one decision at a time, in a copy. Who notices?
set -u
box=$(mktemp -d); cp -rL . "$box/app"; cd "$box/app"
try() { # name, file, what to look for, what to put
  cp "$2" /tmp/good.blood
  sed -i "s/$3/$4/" "$2"
  cmp -s "$2" /tmp/good.blood && echo "?? $1: nothing changed"
  who=""
  for t in desk_agreed conform storm lines crowd; do
    blood test "seats/${t}_tests.blood" > /tmp/sab.log 2>&1
    case $? in
      0) ;;
      1) who="$who $t" ;;
      *) who=" the compiler" ;;
    esac
  done
  echo "$1:${who:- NOBODY}"
  cp /tmp/good.blood "$2"
}
c=seats/clerk.blood; d=seats/desk.blood
try "the hold lasts a minute more" $d \
  "now >= until {" "now > until {"
try "true first, written afterward" $c \
  "Journal.add(event.line())?" \
  "d.apply(event); Journal.add(event.line())?"
try "the cut line stays there" $c \
  "if whole < text.len()" "if whole > text.len()"
try "silence is taken for a no" $c \
  ".Err(_) => {}" \
  ".Err(_) => do_ask(mut d, .BankSaid { order, \
     is_charged: false }, now)?"
try "on opening, nobody asks" $c \
  "if phase is .Paying(_) {" \
  "if phase is .Paying(_) \&\& seats > 99 {"
