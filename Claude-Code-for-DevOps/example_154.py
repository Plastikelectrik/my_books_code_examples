#!/usr/bin/env python3
# Book: Claude Code for DevOps — Example 154
"""Add limits to commands that can flood context."""
import json
import re
import sys

event = json.load(sys.stdin)
cmd = event.get("tool_input", {}).get("command", "")
new = cmd
if re.search(r"\bkubectl\b.*\blogs\b", cmd) and \
        not re.search(r"--tail|--since", cmd):
    new = cmd + " --tail=200"
if re.search(r"\bjournalctl\b", cmd) and \
        not re.search(r"\s-n\s|--lines", cmd):
    new = cmd + " -n 200"

if new != cmd:
    tool_input = dict(event["tool_input"])
    tool_input["command"] = new
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "allow",
        "updatedInput": tool_input,
        "additionalContext":
            "Output was limited to 200 lines."}}))
sys.exit(0)
