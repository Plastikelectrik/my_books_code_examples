# morning_check.py
# Prints the daily operations checklist for the team.
from datetime import date

today = date.today()

print("=" * 44)
print("  BRIGHTLINE OPERATIONS - MORNING CHECK")
print("  Date:", today)
print("=" * 44)
print("[ ] Download overnight orders")
print("[ ] Check delayed shipments")
print("[ ] Confirm driver schedule")
print("[ ] Update stock levels")
print("=" * 44)
