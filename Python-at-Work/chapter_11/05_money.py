# money.py (continued)
def main() -> None:
    for value in [0.005, 19.999, 1234.5]:
        print(value, "->", format_money(value))

if __name__ == "__main__":
    main()
