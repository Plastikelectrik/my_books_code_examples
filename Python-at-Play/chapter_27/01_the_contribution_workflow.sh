# 1. Fork on GitHub (the Fork button), then clone YOUR fork
git clone https://github.com/YOUR-NAME/lantern-run.git
cd lantern-run

# 2. Remember where the original project lives
git remote add upstream \
    https://github.com/lantern-pixel/lantern-run.git

# 3. Create a branch for this change only
git switch -c level-3

# 4. Edit, test, and commit
python -m pytest -q
git add assets/levels/level3.txt
git commit -m "Add level 3: slimes beneath platforms"

# 5. Push the branch to your fork
git push -u origin level-3
