import sys

def main(argv=None) -> int:
    try:
        ...                      # do the work
    except FileNotFoundError as err:
        print(f"error: {err}", file=sys.stderr)
        return 2
    return 0

if __name__ == "__main__":
    sys.exit(main())
