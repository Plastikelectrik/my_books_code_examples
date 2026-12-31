"""What a reader should find in app.log, written by us."""

FIRST_ERROR = "2026-12-03 14:01:12"
ERRORS = 7  # ERROR lines in the file (counted, not guessed)
CAUSE_LINE = 6  # the line that explains the outage
CAUSE_WORDS = [
    "DB_POOL=0"
]  # the cause must be quoted from that line
