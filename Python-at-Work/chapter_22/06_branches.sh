git switch -c feature/euro-invoices
# edit, add, commit as usual...
git switch main
git merge feature/euro-invoices
git branch -d feature/euro-invoices
