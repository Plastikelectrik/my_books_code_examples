#!/usr/bin/env python3
# Book: Claude Code for DevOps — Example 140
"""Block prompts that look like they contain secrets."""
import json
import re
import sys

PATTERNS = {
    "AWS access key": r"\bAKIA[0-9A-Z]{16}\b",
    "GitHub token": r"\bgh[pousr]_[A-Za-z0-9]{36,}\b",
    "private key": r"-----BEGIN [A-Z ]*PRIVATE KEY",
    "Slack token": r"\bxox[abprs]-[A-Za-z0-9-]{10,}",
    "password in URL": r"://[^/\s:]+:[^@\s]{6,}@",
}

prompt = json.load(sys.stdin).get("prompt", "")
hits = [n for n, p in PATTERNS.items()
        if re.search(p, prompt)]
if hits:
    print(json.dumps({
        "decision": "block",
        "reason": "Prompt looks like it contains: "
                  + ", ".join(hits)
                  + ". Remove the secret and retry."}))
sys.exit(0)
