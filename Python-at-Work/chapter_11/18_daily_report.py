# daily_report.py
from brightline import clean_name, format_money

def main() -> None:
    customer = clean_name("  mARIA   lopez ")
    print(f"{customer} owes {format_money(1834.2)}")

if __name__ == "__main__":
    main()
