set -u
mkdir -p bin
blood build guard.tool.main -o bin/guard > /dev/null 2>&1

ask() { # what it is called, and what it wants to do
  printf '{"tool_name":"%s","tool_input":{"%s":"%s"}}' \
    "$1" "$2" "$3" | ./bin/guard 2>&1
  echo "   -> $? : $3"
}
ask Edit file_path "/app/ch05/cancel.blood"
ask Edit file_path "/app/specs/cancel.md"
ask Bash command "blood test"
ask Bash command "git push origin main"
echo "this is not json" | ./bin/guard 2>&1; echo "   -> $?"
