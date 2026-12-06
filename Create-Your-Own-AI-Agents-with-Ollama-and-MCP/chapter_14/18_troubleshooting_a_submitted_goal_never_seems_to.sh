journalctl -u agent -f
# Watch live logs while the job runs; a stuck agent often shows
# repeated identical tool calls, the exact pattern Chapter 13’s
# detect_repetition is meant to catch.
