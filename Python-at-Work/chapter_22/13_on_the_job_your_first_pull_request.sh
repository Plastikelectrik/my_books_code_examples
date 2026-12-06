git switch main
git pull
git switch -c feature/euro-format

# 1. edit src/brightline/money.py and add a test
python -m pytest
ruff check . && ruff format .

# 2. review your own diff, then commit
git diff
git add src/brightline/money.py tests/test_money.py
git commit -m "Add currency symbol option to format_money"

# 3. share the branch and open a pull request
git push -u origin feature/euro-format
