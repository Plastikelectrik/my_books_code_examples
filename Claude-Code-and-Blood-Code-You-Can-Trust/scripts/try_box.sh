set -u
mkdir -p bin
blood build guard.boxtool.main -o bin/box > /dev/null 2>&1
box="$PWD/bin/box"
cd "$(mktemp -d)" && mkdir .claude
note() {
  printf '{"tool_name":"%s","tool_input":{"%s":"%s"}}' \
    "$1" "$2" "$3" | "$box"
}
note Read  file_path "specs/seats.md"
note Edit  file_path "seats/desk.blood"
note Bash  command   "blood test"
note Edit  file_path "seats/desk.blood"
note Edit  file_path "seats/desk.blood"
note Write file_path "seats/new.blood"
"$box" show
