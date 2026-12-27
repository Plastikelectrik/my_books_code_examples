copy=$(mktemp -d)
cp -r caretaker/. "$copy"
cd "$copy" && git init -q && git add -A
git -c user.name=t -c user.email=t@t.t commit -qm "First"
bun tools/ready.ts
