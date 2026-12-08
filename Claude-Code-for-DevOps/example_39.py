#!/usr/bin/env python3
# Book: Claude Code for DevOps — Example 39
"""Append one JSON line per tool call."""
import datetime
import getpass
import json
import os
import sys

LOG = os.environ.get(
    "CLAUDE_AUDIT_LOG",
    os.path.expanduser("~/.claude/audit.jsonl"))

event = json.load(sys.stdin)
tool_input = event.get("tool_input", {})
record = {
    "ts": datetime.datetime.now(
        datetime.timezone.utc).isoformat(),
    "user": getpass.getuser(),
    "session": event.get("session_id"),
    "cwd": event.get("cwd"),
    "tool": event.get("tool_name"),
    "command": tool_input.get("command"),
    "file": tool_input.get("file_path"),
    "mode": event.get("permission_mode"),
}
with open(LOG, "a", encoding="utf-8") as fh:
    fh.write(json.dumps(record) + "\n")
sys.exit(0)
