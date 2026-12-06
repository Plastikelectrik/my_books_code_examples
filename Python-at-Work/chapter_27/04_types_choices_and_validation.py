import argparse
import re

def iso_week(text: str) -> str:
    if not re.fullmatch(r"\d{4}-W\d{2}", text):
        raise argparse.ArgumentTypeError(
            f"{text!r} is not an ISO week like 2026-W10")
    return text

parser = argparse.ArgumentParser()
parser.add_argument("week", type=iso_week)
print(parser.parse_args(["2026-W10"]).week)
