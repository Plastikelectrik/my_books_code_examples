# src/brightline/cli.py
import argparse
import logging
import sys
from pathlib import Path

logger = logging.getLogger("bl")

def cmd_organize(args) -> int:
    from brightline.organizer import organize
    moved = organize(args.source, args.target,
                     dry_run=not args.apply)
    verb = "moved" if args.apply else "would move"
    print(f"{verb} {moved} file(s)")
    return 0

def cmd_track(args) -> int:
    from brightline.tracking import make_session, track
    session = make_session()
    for ref in args.references:
        print(track(session, ref))
    return 0

def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="bl", description="Brightline team tools.")
    p.add_argument("-v", "--verbose", action="count", default=0)
    sub = p.add_subparsers(dest="command", required=True)

    org = sub.add_parser("organize", help="sort incoming files")
    org.add_argument("source", type=Path)
    org.add_argument("--target", type=Path, default=Path("Sorted"))
    org.add_argument("--apply", action="store_true",
                     help="really move files (default: dry run)")
    org.set_defaults(func=cmd_organize)

    trk = sub.add_parser("track", help="look up shipments")
    trk.add_argument("references", nargs="+")
    trk.set_defaults(func=cmd_track)
    return p

def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if args.verbose > 1
        else logging.INFO if args.verbose else logging.WARNING)
    try:
        return args.func(args)
    except Exception:
        logger.exception("bl %s failed", args.command)
        return 1

if __name__ == "__main__":
    sys.exit(main())
