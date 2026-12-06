import argparse

parser = argparse.ArgumentParser(
    description="Build the weekly orders report.")
parser.add_argument("week", help="ISO week, e.g. 2026-W10")
parser.add_argument("--depot", default="all",
                    help="limit to one depot (default: all)")
parser.add_argument("--dry-run", action="store_true",
                    help="show what would happen, change nothing")

args = parser.parse_args(["2026-W10", "--dry-run"])
print(args.week, args.depot, args.dry_run)
