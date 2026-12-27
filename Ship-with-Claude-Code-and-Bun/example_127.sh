repo=$(mktemp -d) && cd $repo && git init -q -b main
git config user.name me && git config user.email me@example.com
echo "export const LIMIT = 200;" > limits.ts
echo "# Notes" > README.md
echo ".claude/worktrees/" > .gitignore
git add -A && git commit -qm "Start"

for task in pause tags; do
  git worktree add -q .claude/worktrees/$task -b $task
done
(cd .claude/worktrees/pause &&
  echo "export const PAUSED = true;" > pause.ts &&
  git add -A && git commit -qm "Pause monitors")
(cd .claude/worktrees/tags &&
  echo "export const TAGS = 5;" > tags.ts &&
  git add -A && git commit -qm "Tags")

echo "main sees: $(ls | xargs)"
git merge -q --no-edit pause
git merge -q --no-edit tags -m "Merge tags"
echo "after merging: $(ls | xargs)"
git worktree remove .claude/worktrees/pause
git worktree remove .claude/worktrees/tags
git worktree list | wc -l
