#!/usr/bin/env python3
# Book: Claude Code for DevOps — Example 33
"""PreToolUse guard for Bash commands."""
import json
import re
import sys

BLOCK = [
    (r"\bterraform\s+(apply|destroy)\b.*-auto-approve",
     "terraform with -auto-approve"),
    (r"\bterraform\s+destroy\b", "terraform destroy"),
    (r"\bkubectl\b.*\bdelete\s+(ns|namespace)\b",
     "deleting a namespace"),
    (r"\bkubectl\b.*--context[= ]\S*pr[o]?d",
     "kubectl against a production context"),
    (r"\bhelm\s+uninstall\b", "helm uninstall"),
    (r"\brm\s+-[a-z]*r[a-z]*f?\s+/(\s|$)",
     "rm -r on the filesystem root"),
    (r"\baws\s+s3\s+rb\b", "deleting an S3 bucket"),
    (r"\bgit\s+push\b.*(--force|-f\b)", "force push"),
]


def main() -> int:
    event = json.load(sys.stdin)
    cmd = event.get("tool_input", {}).get("command", "")
    for pattern, label in BLOCK:
        if re.search(pattern, cmd):
            print(f"Blocked by policy: {label}. "
                  "Propose the change for human review "
                  "instead.", file=sys.stderr)
            return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
