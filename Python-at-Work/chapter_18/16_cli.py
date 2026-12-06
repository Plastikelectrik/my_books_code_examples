# src/brightline/cli.py
import sys

from brightline import format_money

def main() -> None:
    amounts = [float(a) for a in sys.argv[1:]] or [0.0]
    for amount in amounts:
        print(format_money(amount))
