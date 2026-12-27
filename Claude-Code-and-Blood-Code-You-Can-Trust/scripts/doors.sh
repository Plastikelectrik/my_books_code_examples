#!/usr/bin/env bash
# doors.sh make|check : who touches what
set -euo pipefail
cd "$(dirname "$0")/.."

doors() {
  # "name -> what it needs", for each function with a door
  blood map --sig "${DOORS:-seats.*}" |
    sed -nE 's/^ *(pub )?fn /@/p' |
    sed -nE 's/^@([^(]+)\(.* needs \{ ([^}]*) \}.*/\1 -> \2/p' |
    LC_ALL=C sort
}

case "${1:-check}" in
  make) doors > doors.txt; echo "$(wc -l < doors.txt) doors" ;;
  check)
    if doors | diff doors.txt -
    then echo "no new doors"
    else echo "SOMEBODY TOUCHES SOMETHING NEW" >&2; exit 1
    fi ;;
esac
