import argparse

def cmd_track(args):
    print(f"tracking {args.reference}")

def cmd_report(args):
    print(f"report for {args.week}")

parser = argparse.ArgumentParser(prog="bl")
sub = parser.add_subparsers(dest="command", required=True)

p_track = sub.add_parser("track", help="track a shipment")
p_track.add_argument("reference")
p_track.set_defaults(func=cmd_track)

p_report = sub.add_parser("report", help="weekly report")
p_report.add_argument("week")
p_report.set_defaults(func=cmd_report)

args = parser.parse_args(["track", "SH-0042"])
args.func(args)
