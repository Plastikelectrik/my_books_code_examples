# Book: Claude Code for DevOps — Example 135
"""Check runbook references against the repo."""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
RULES = ROOT / "observability" / "rules"
known_alerts = set(re.findall(
    r"alert:\s*(\S+)",
    " ".join(p.read_text()
             for p in RULES.glob("*.yaml"))))
skills = {p.parent.name for p in
          (ROOT / ".claude/skills").glob("*/SKILL.md")}

errors = 0
for rb in sorted((ROOT / "docs/runbooks").glob("*.md")):
    text = rb.read_text()
    for alert in re.findall(r"\b([A-Z]\w+Rate|[A-Z]"
                            r"\w+Burn)\b", text):
        if alert not in known_alerts:
            print(f"{rb.name}: unknown alert {alert}")
            errors += 1
    for skill in re.findall(r"/([a-z][a-z0-9-]+)\b",
                            text):
        if "-" in skill and skill not in skills:
            print(f"{rb.name}: missing skill /{skill}")
            errors += 1
    for ref in re.findall(r"see ([\w-]+\.md)", text):
        if not (rb.parent / ref).exists():
            print(f"{rb.name}: missing file {ref}")
            errors += 1
sys.exit(1 if errors else 0)
