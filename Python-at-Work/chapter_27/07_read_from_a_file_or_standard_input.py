import argparse
import sys

parser = argparse.ArgumentParser()
parser.add_argument("source", nargs="?", default="-")
args = parser.parse_args([])

stream = (sys.stdin if args.source == "-"
          else open(args.source, encoding="utf-8"))
print("reading from", "stdin" if stream is sys.stdin
      else args.source)
