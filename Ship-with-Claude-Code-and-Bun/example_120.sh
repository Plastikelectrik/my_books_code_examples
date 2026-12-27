cat > bad.ts <<'END'
export function  isReady(state:string){
  if (state = "ready") return true
  return false
}
END
file=$PWD/bad.ts
printf '{"tool_input":{"file_path":"%s"}}' $file > in.json
bun pulseboard/.claude/hooks/edited.ts < in.json 2> out.txt
echo "exit code: $?, $(grep -oE "no-cond-assign" out.txt)"
head -2 bad.ts
