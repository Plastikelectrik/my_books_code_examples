import argparse
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--days", type=int, default=7)
parser.add_argument("--format", choices=["csv", "xlsx"],
                    default="csv")
parser.add_argument("--out", type=Path, default=Path("out"))
parser.add_argument("-v", "--verbose", action="count",
                    default=0)

args = parser.parse_args(["--days", "14", "-vv"])
print(args.days + 1, args.format, args.out, args.verbose)
