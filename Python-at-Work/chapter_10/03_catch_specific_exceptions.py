# bad: hides every possible problem
try:
    quantity = int(txet)          # typo!
except:
    quantity = 0

# good: only handles the problem you expect
try:
    quantity = int(text)
except ValueError:
    quantity = 0
